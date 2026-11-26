const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { URL } = require('url');

const DATA_DIR = path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');
const PUBLIC_DIR = path.join(__dirname, 'public');

const REVIEW_RATE = 5; // rupees paid to the reviewer per approved review

const REVIEWERS = [
  { id: 'rev-demo', name: 'Demo Reviewer', role: 'employee' },
  { id: 'rev-asha', name: 'Asha Kulkarni', role: 'employee' },
  { id: 'rev-imran', name: 'Imran Shaikh', role: 'freelance' },
  { id: 'rev-neha', name: 'Neha Patil', role: 'freelance' },
  { id: 'rev-sunil', name: 'Sunil Jadhav', role: 'employee' }
];

function now() { return Date.now(); }
function rid(prefix = 'EVT') { return prefix + '-' + crypto.randomBytes(4).toString('hex').toUpperCase(); }

function ensureDb() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_PATH)) {
    const seed = { submissions: [], reviewers: REVIEWERS, events: [], updatedAt: now() };
    fs.writeFileSync(DB_PATH, JSON.stringify(seed, null, 2));
  }
}

function readDb() {
  ensureDb();
  try {
    const db = JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
    db.submissions = db.submissions || [];
    db.reviewers = db.reviewers || REVIEWERS;
    db.events = db.events || [];
    return db;
  } catch (e) {
    return { submissions: [], reviewers: REVIEWERS, events: [], updatedAt: now() };
  }
}

function writeDb(db) {
  db.updatedAt = now();
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

const sseClients = new Set();
function broadcast(event, payload) {
  const msg = `event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`;
  for (const res of sseClients) {
    try { res.write(msg); } catch (_) {}
  }
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Reviewer-Id',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function sendText(res, status, text, type = 'text/plain; charset=utf-8') {
  res.writeHead(status, { 'Content-Type': type, 'Access-Control-Allow-Origin': '*' });
  res.end(text);
}

function notFound(res) { sendJson(res, 404, { error: 'Not found' }); }

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', chunk => {
      data += chunk;
      if (data.length > 25 * 1024 * 1024) { reject(new Error('Payload too large')); req.destroy(); }
    });
    req.on('end', () => {
      if (!data) return resolve({});
      try { resolve(JSON.parse(data)); } catch (e) { reject(new Error('Invalid JSON')); }
    });
    req.on('error', reject);
  });
}

function normalizeSubmission(input) {
  const s = Object.assign({}, input);
  s.id = String(s.id || rid('JT'));
  s.status = s.status || 'pending';
  s.createdAt = s.createdAt || now();
  s.submittedAt = s.submittedAt || (s.status === 'queued' ? null : now());
  s.reviewedAt = s.reviewedAt || null;
  s.location = s.location || {};
  s.photo = s.photo || {};
  s.gps = s.gps || { lat: null, lng: null, acc: null, source: 'none' };
  s.privacy = s.privacy || { people: false, private: false, sign: false };
  s.audit = s.audit || {};
  s.rejectReason = s.rejectReason || '';
  s.rejectNote = s.rejectNote || '';
  s.flagReason = s.flagReason || '';
  s.assignedTo = Array.isArray(s.assignedTo) ? s.assignedTo : [];
  s.flaggedBy = s.flaggedBy || '';
  s.flagHistory = Array.isArray(s.flagHistory) ? s.flagHistory : [];
  s.decisionLog = Array.isArray(s.decisionLog) ? s.decisionLog : [];
  s.payout = s.payout || { amount: REVIEW_RATE, status: s.status === 'approved' ? 'paid' : 'pending', paidAt: s.status === 'approved' ? now() : null };
  s.contributor = s.contributor || {};
  return s;
}

function walletFor(db, reviewerId) {
  db.wallets = db.wallets || {};
  const wallet = db.wallets[reviewerId] || { withdrawn: 0, transfers: [] };
  let approved = 0;
  for (const sub of db.submissions || []) {
    for (const log of sub.decisionLog || []) {
      if (log.by === reviewerId && log.action === 'approved') approved++;
    }
  }
  const totalEarned = approved * REVIEW_RATE;
  const withdrawn = Math.max(0, Number(wallet.withdrawn) || 0);
  const balance = Math.max(0, totalEarned - withdrawn);
  return {
    reviewerId: reviewerId,
    rate: REVIEW_RATE,
    approved: approved,
    totalEarned: totalEarned,
    withdrawn: withdrawn,
    balance: balance,
    transfers: Array.isArray(wallet.transfers) ? wallet.transfers : []
  };
}

function pickTransferReviewers(db, excludeId) {
  const pool = (db.reviewers || REVIEWERS).map(r => r.id).filter(id => id && id !== excludeId);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 3);
}

function visibleToReviewer(sub, reviewerId) {
  if (!reviewerId) return true;
  if (sub.status === 'approved' || sub.status === 'rejected') return true;
  if (sub.status === 'pending' || sub.status === 'queued') {
    return !(sub.assignedTo || []).length || sub.assignedTo.includes(reviewerId);
  }
  if (sub.status === 'flagged') {
    return Array.isArray(sub.assignedTo) && sub.assignedTo.includes(reviewerId);
  }
  return true;
}

/**
 * Aggregates a reviewer's filtered history into chart-ready series.
 * The payload stays small (no submissions are repeated) while still being
 * scoped to the reviewer and to the active filter range.
 */
function buildHistoryViz(filtered) {
  const pad = n => String(n).padStart(2, '0');
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const weekdayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = new Map();
  const days = new Map();
  const categories = new Map();
  const weekdays = weekdayNames.map((label, i) => ({
    key: i, label: label, approved: 0, rejected: 0, flagged: 0, total: 0
  }));
  let minAt = Infinity;
  let maxAt = -Infinity;

  const bump = (map, key, label, action, sortKey) => {
    let item = map.get(key);
    if (!item) {
      item = { key: key, label: label, sortKey: sortKey, approved: 0, rejected: 0, flagged: 0, total: 0 };
      map.set(key, item);
    }
    item[action] += 1;
    item.total += 1;
  };

  for (const r of filtered) {
    const action = r.log && r.log.action;
    if (action !== 'approved' && action !== 'rejected' && action !== 'flagged') continue;
    const d = new Date(r.at);
    if (isNaN(d.getTime())) continue;

    const y = d.getFullYear();
    const m = d.getMonth();
    const monthKey = y + '-' + pad(m + 1);
    const dayKey = monthKey + '-' + pad(d.getDate());
    if (r.at < minAt) minAt = r.at;
    if (r.at > maxAt) maxAt = r.at;

    bump(months, monthKey, monthNames[m] + ' ' + String(y).slice(2), action, monthKey);
    bump(days, dayKey, d.getDate() + ' ' + monthNames[m], action, dayKey);
    weekdays[d.getDay()][action] += 1;
    weekdays[d.getDay()].total += 1;

    const sub = r.sub || {};
    const cat = sub.primaryCategory || (sub.categories && sub.categories[0]) || 'other';
    bump(categories, cat, cat, action, cat);
  }

  const spanDays = filtered.length ? Math.round((maxAt - minAt) / 86400000) : 0;
  // Short ranges read better as daily bars; longer ranges group by month.
  const mode = days.size > 0 && days.size <= 31 && spanDays <= 45 ? 'day' : 'month';
  const source = mode === 'day' ? days : months;
  const limit = mode === 'day' ? 31 : 12;
  const timeline = Array.from(source.values())
    .sort((a, b) => String(a.sortKey).localeCompare(String(b.sortKey)))
    .slice(-limit);

  const categoryList = Array.from(categories.values())
    .sort((a, b) => b.total - a.total || String(a.label).localeCompare(String(b.label)))
    .slice(0, 8);

  return {
    mode: mode,
    timeline: timeline,
    categories: categoryList,
    weekdays: weekdays,
    range: { from: filtered.length ? minAt : null, to: filtered.length ? maxAt : null }
  };
}

function serveStatic(reqPath, res) {
  let filePath = reqPath === '/' ? '/index.html' : reqPath;
  filePath = path.normalize(filePath).replace(/^([\\/])+/, '');
  const abs = path.join(PUBLIC_DIR, filePath);
  if (!abs.startsWith(PUBLIC_DIR)) return notFound(res);
  fs.readFile(abs, (err, data) => {
    if (err) return notFound(res);
    const ext = path.extname(abs).toLowerCase();
    const types = {
      '.html': 'text/html; charset=utf-8',
      '.js': 'application/javascript; charset=utf-8',
      '.css': 'text/css; charset=utf-8',
      '.json': 'application/json; charset=utf-8',
      '.png': 'image/png',
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.svg': 'image/svg+xml'
    };
    res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream', 'Access-Control-Allow-Origin': '*' });
    res.end(data);
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,PUT,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, X-Reviewer-Id'
    });
    return res.end();
  }

  const u = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = u.pathname;

  try {
    if (req.method === 'GET' && pathname === '/api/health') {
      return sendJson(res, 200, { ok: true, now: now() });
    }

    if (req.method === 'GET' && pathname === '/api/reviewers') {
      const db = readDb();
      return sendJson(res, 200, { reviewers: db.reviewers || REVIEWERS });
    }

    if (req.method === 'GET' && pathname === '/api/stream') {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
        'Access-Control-Allow-Origin': '*'
      });
      res.write(`event: ready\ndata: ${JSON.stringify({ ok: true, now: now() })}\n\n`);
      sseClients.add(res);
      req.on('close', () => sseClients.delete(res));
      return;
    }

    if (req.method === 'GET' && pathname === '/api/submissions') {
      const db = readDb();
      const reviewerId = u.searchParams.get('reviewerId') || '';
      let list = db.submissions.slice().sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      if (reviewerId) list = list.filter(s => visibleToReviewer(s, reviewerId));
      return sendJson(res, 200, { submissions: list, updatedAt: db.updatedAt });
    }

    if (req.method === 'GET' && pathname === '/api/reviews') {
      const db = readDb();
      const reviewerId = u.searchParams.get('reviewerId') || '';
      const year = u.searchParams.get('year') || '';
      const month = u.searchParams.get('month') || '';
      const date = u.searchParams.get('date') || '';
      const from = u.searchParams.get('from') || '';
      const to = u.searchParams.get('to') || '';
      const status = u.searchParams.get('status') || '';
      const q = (u.searchParams.get('q') || '').trim().toLowerCase();
      const pageSize = Math.min(20000, Math.max(1, parseInt(u.searchParams.get('pageSize') || '25', 10) || 25));

      const pad = n => String(n).padStart(2, '0');
      const dateKey = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());

      const rows = [];
      const years = new Set();

      for (const sub of db.submissions) {
        const logs = (sub.decisionLog || []).filter(l =>
          l.by === reviewerId && ['approved', 'rejected', 'flagged'].includes(l.action));
        if (!logs.length) continue;

        const log = logs[logs.length - 1];
        const at = log.at || sub.reviewedAt || sub.createdAt;
        const d = new Date(at);
        if (isNaN(d.getTime())) continue;

        years.add(d.getFullYear());
        rows.push({ sub: sub, log: log, at: at, key: dateKey(d), y: d.getFullYear(), m: d.getMonth() + 1 });
      }

      let filtered = rows;
      if (year) filtered = filtered.filter(r => String(r.y) === String(year));
      if (month) filtered = filtered.filter(r => String(r.m) === String(month));
      if (date) filtered = filtered.filter(r => r.key === date);
      if (from) filtered = filtered.filter(r => r.key >= from);
      if (to) filtered = filtered.filter(r => r.key <= to);
      if (status) filtered = filtered.filter(r => r.log.action === status);
      if (q) {
        filtered = filtered.filter(r => {
          const s = r.sub;
          const hay = [
            s.id, s.title, s.assetName, s.primaryCategory,
            s.location && s.location.village, s.location && s.location.district,
            s.contributor && s.contributor.name
          ].join(' ').toLowerCase();
          return hay.indexOf(q) !== -1;
        });
      }

      filtered.sort((a, b) => b.at - a.at || String(b.sub.id).localeCompare(String(a.sub.id)));

      const stats = { total: filtered.length, approved: 0, rejected: 0, flagged: 0 };
      for (const r of filtered) stats[r.log.action]++;
      stats.payout = stats.approved * REVIEW_RATE;

      const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
      const page = Math.min(Math.max(1, parseInt(u.searchParams.get('page') || '1', 10) || 1), pages);
      const items = filtered.slice((page - 1) * pageSize, page * pageSize).map(r => Object.assign({}, r.sub, {
        review: { at: r.at, action: r.log.action, reason: r.log.reason || '', note: r.log.note || '' }
      }));

      return sendJson(res, 200, {
        items: items,
        total: filtered.length,
        page: page,
        pageSize: pageSize,
        pages: pages,
        stats: stats,
        years: Array.from(years).sort((a, b) => b - a),
        viz: buildHistoryViz(filtered)
      });
    }

    if (req.method === 'POST' && pathname === '/api/submissions') {
      const body = await readBody(req);
      const incoming = Array.isArray(body.submissions) ? body.submissions : [body.submission || body];
      const db = readDb();
      let changed = 0;
      for (const raw of incoming) {
        if (!raw || !raw.id) continue;
        const sub = normalizeSubmission(raw);
        const idx = db.submissions.findIndex(x => x.id === sub.id);
        if (idx === -1) {
          db.submissions.push(sub);
          changed++;
        } else {
          // contributor side upsert: preserve reviewer decisions except allow resubmission from contributor
          const existing = db.submissions[idx];
          const contributorResubmit = sub.replacesId || existing.status === 'rejected';
          if (existing.status === 'approved' || existing.status === 'flagged') {
            // keep server state
          } else if (existing.status === 'rejected' && sub.status === 'pending') {
            db.submissions[idx] = Object.assign({}, existing, sub, {
              status: 'pending', reviewedAt: null, rejectReason: '', rejectNote: '', flagReason: '', assignedTo: [],
              decisionLog: (existing.decisionLog || []).concat([{ at: now(), by: 'contributor', action: 'resubmitted', note: 'Resubmitted after rejection' }])
            });
            changed++;
          } else if (existing.status === 'pending' || existing.status === 'queued') {
            db.submissions[idx] = Object.assign({}, existing, sub);
            changed++;
          }
        }
      }
      if (changed) {
        db.events.push({ id: rid(), at: now(), type: 'submissions.upserted', count: changed });
        writeDb(db);
        broadcast('submissions', { updatedAt: db.updatedAt });
      }
      return sendJson(res, 200, { ok: true, changed, updatedAt: db.updatedAt });
    }

    if (req.method === 'POST' && /^\/api\/submissions\/[^/]+\/decision$/.test(pathname)) {
      const id = decodeURIComponent(pathname.split('/')[3]);
      const body = await readBody(req);
      const action = body.action; // approve | reject | flag
      const reviewerId = body.reviewerId || 'rev-demo';
      const reason = (body.reason || '').trim();
      const note = (body.note || '').trim();
      const db = readDb();
      const sub = db.submissions.find(x => x.id === id);
      if (!sub) return sendJson(res, 404, { error: 'Submission not found' });
      if (sub.status === 'pending' && !visibleToReviewer(sub, reviewerId)) {
        return sendJson(res, 403, { error: 'This submission is assigned to another reviewer' });
      }

      if (action === 'approve') {
        sub.status = 'approved';
        sub.reviewedAt = now();
        sub.rejectReason = ''; sub.rejectNote = ''; sub.flagReason = '';
        sub.assignedTo = [];
        sub.payout = { amount: REVIEW_RATE, status: 'paid', paidAt: now(), paidTo: (sub.contributor && sub.contributor.upi) || '' };
        sub.decisionLog = (sub.decisionLog || []).concat([{ at: now(), by: reviewerId, action: 'approved', note }]);
        db.events.push({ id: rid(), at: now(), type: 'decision.approved', submissionId: id, reviewerId });
      } else if (action === 'reject') {
        if (!reason) return sendJson(res, 400, { error: 'Rejection reason is required' });
        sub.status = 'rejected';
        sub.reviewedAt = now();
        sub.rejectReason = reason;
        sub.rejectNote = note;
        sub.flagReason = '';
        sub.assignedTo = [];
        sub.payout = { amount: REVIEW_RATE, status: 'not_paid', paidAt: null };
        sub.decisionLog = (sub.decisionLog || []).concat([{ at: now(), by: reviewerId, action: 'rejected', reason, note }]);
        db.events.push({ id: rid(), at: now(), type: 'decision.rejected', submissionId: id, reviewerId });
      } else if (action === 'flag') {
        if (!reason) return sendJson(res, 400, { error: 'Flag reason is required' });
        const assignedTo = pickTransferReviewers(db, reviewerId);
        sub.status = 'flagged';
        sub.reviewedAt = now();
        sub.flagReason = reason;
        sub.flaggedBy = reviewerId;
        sub.assignedTo = assignedTo;
        sub.flagHistory = (sub.flagHistory || []).concat([{ at: now(), by: reviewerId, reason, note, assignedTo }]);
        sub.decisionLog = (sub.decisionLog || []).concat([{ at: now(), by: reviewerId, action: 'flagged', reason, note, assignedTo }]);
        db.events.push({ id: rid(), at: now(), type: 'decision.flagged', submissionId: id, reviewerId, assignedTo });
      } else {
        return sendJson(res, 400, { error: 'Unknown action' });
      }

      writeDb(db);
      broadcast('submissions', { updatedAt: db.updatedAt, submissionId: id });
      return sendJson(res, 200, { ok: true, submission: sub, updatedAt: db.updatedAt });
    }

    if (req.method === 'GET' && pathname === '/api/wallet') {
      const db = readDb();
      const reviewerId = u.searchParams.get('reviewerId') || 'rev-demo';
      return sendJson(res, 200, walletFor(db, reviewerId));
    }

    if (req.method === 'POST' && pathname === '/api/wallet/transfer') {
      const body = await readBody(req);
      const reviewerId = body.reviewerId || 'rev-demo';
      const db = readDb();
      const wallet = walletFor(db, reviewerId);
      if (wallet.balance <= 0) {
        return sendJson(res, 400, { error: 'There is no balance to transfer yet.' });
      }
      const pending = (wallet.transfers || []).find(t =>
        t.status === 'processing' && Number(t.eta) > now());
      if (pending) {
        return sendJson(res, 400, { error: 'A transfer is already processing and will reach your bank within 24 hours.' });
      }
      db.wallets = db.wallets || {};
      const stored = db.wallets[reviewerId] || { withdrawn: 0, transfers: [] };
      stored.transfers = Array.isArray(stored.transfers) ? stored.transfers : [];
      const at = now();
      const transfer = {
        id: rid('TRF'),
        at: at,
        amount: wallet.balance,
        status: 'processing',
        eta: at + 24 * 60 * 60 * 1000
      };
      stored.withdrawn = (Number(stored.withdrawn) || 0) + wallet.balance;
      stored.transfers.unshift(transfer);
      db.wallets[reviewerId] = stored;
      db.events.push({ id: rid(), at: at, type: 'wallet.transfer', reviewerId, amount: transfer.amount });
      writeDb(db);
      broadcast('wallet', { reviewerId: reviewerId, updatedAt: db.updatedAt });
      return sendJson(res, 200, { ok: true, transfer: transfer, wallet: walletFor(db, reviewerId) });
    }

    if (req.method === 'GET' && pathname === '/api/events') {
      const db = readDb();
      return sendJson(res, 200, { events: db.events.slice(-100), updatedAt: db.updatedAt });
    }

    if (pathname.startsWith('/api/')) return notFound(res);
    return serveStatic(pathname, res);
  } catch (e) {
    return sendJson(res, 500, { error: e.message || 'Server error' });
  }
});

ensureDb();

const requestedPort = Number(process.env.PORT) || 8787;
let listenPort = requestedPort;
let portRetries = 0;

function startListening() {
  server.listen(listenPort, () => {
    console.log(`RuralPulse Reviewer running on http://localhost:${listenPort}`);
    if (listenPort !== requestedPort) {
      console.log(`Port ${requestedPort} was busy, so the server moved to ${listenPort}.`);
    }
  });
}

server.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE' && portRetries < 10) {
    console.warn(`Port ${listenPort} is already in use — trying ${listenPort + 1}…`);
    listenPort += 1;
    portRetries += 1;
    setTimeout(startListening, 120);
    return;
  }
  console.error('Could not start the RuralPulse server:', err && err.message ? err.message : err);
  process.exit(1);
});

startListening();
