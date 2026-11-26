const fs = require('node:fs');
const path = require('node:path');

const DAY = 86400000;
const HOUR = 3600000;
const DATASET = 'field-review-demo-v1';
const REVIEWERS = [
  { id: 'rev-demo', name: 'Demo Reviewer', role: 'employee' },
  { id: 'rev-asha', name: 'Asha Kulkarni', role: 'employee' },
  { id: 'rev-imran', name: 'Imran Shaikh', role: 'freelance' },
  { id: 'rev-neha', name: 'Neha Patil', role: 'freelance' },
  { id: 'rev-sunil', name: 'Sunil Jadhav', role: 'employee' }
];

const PLACES = [
  ['Uruli Kanchan', 'Haveli', '412202', '4', 18.4872, 74.1331],
  ['Mulshi', 'Mulshi', '412108', '2', 18.4890, 73.5070],
  ['Baramati', 'Baramati', '413102', '7', 18.1514, 74.5815],
  ['Shirur', 'Shirur', '412208', '1', 18.8276, 74.3760],
  ['Rahu', 'Daund', '412207', '3', 18.3167, 74.4667],
  ['Satenagar', 'Baramati', '413130', '5', 18.1667, 74.5833],
  ['Pimpalgaon', 'Shirur', '412502', '6', 18.8333, 74.3667],
  ['Bhigand', 'Baramati', '413130', '2', 18.1420, 74.6100]
];

const ISSUES = {
  blur: ['Blurry or out of focus', 'Reshoot in daylight from the front so the sign and entrance are readable.'],
  crop: ['Asset not fully visible', 'Step back to capture the roof, side walls and entrance in one frame.'],
  category: ['Wrong category selected', 'The photo shows a shopfront. Resubmit under Market / shop.'],
  gps: ['Location could not be verified', 'Retake the photo at the declared site with location enabled.'],
  privacy: ['Face or personal data visible without consent', 'Retake the photo when the person in the doorway has left the frame.'],
  screenshot: ['Suspected staged or downloaded photo', 'Upload an original photo from the site instead of a photo of a screen.'],
  claim: ['Description does not match the photo', 'Describe the unpaved path as shown. The paving and lighting cannot be verified.'],
  duplicate: ['Duplicate submission', 'The same photo already has an accepted record for this case.']
};

// Existing checklist photos are shared reference images. Location and review details are simulated.
const PHOTOS = [
  ['04_location_bad.jpg', 'Overhead water tank', 'water', 'the raised tank and its support columns'],
  ['01_clarity_good.jpg', 'Public health centre', 'health', 'the consultation building, signage and front entrance'],
  ['02_visibility_good.jpg', 'Anganwadi centre', 'school', 'the centre entrance and complete building frontage'],
  ['03_category_good.jpg', 'Kirana shopfront', 'market', 'the grocery shop entrance and goods on display'],
  ['04_location_good.jpg', 'Panchayat office', 'shelter', 'the office entrance and its public signboard'],
  ['05_privacy_good.jpg', 'Village library', 'school', 'the reading room entrance and empty forecourt'],
  ['06_duplicate_good.jpg', 'Village temple', 'worship', 'the small shrine, steps and courtyard'],
  ['07_authenticity_good.jpg', 'Public handpump', 'water', 'the pump handle and concrete apron'],
  ['08_description_good.jpg', 'Concrete road with side drain', 'road', 'the paved lane and stone-lined drain'],
  ['01_clarity_bad.jpg', 'Health centre after dusk', 'health', 'the clinic frontage at night', 'blur'],
  ['02_visibility_bad.jpg', 'Anganwadi side entrance', 'school', 'a close view of the doorway and partial wall', 'crop'],
  ['03_category_bad.jpg', 'Neighbourhood general store', 'market', 'a general store sign and roadside entrance'],
  ['05_privacy_bad.jpg', 'Roadside premises', 'market', 'the frontage and a person in the doorway', 'privacy'],
  ['07_authenticity_bad.jpg', 'Handpump photo from a screen', 'water', 'a handpump shown on a device screen', 'screenshot'],
  ['08_description_bad.jpg', 'Village access path', 'road', 'an unpaved track beside open fields']
];

const VARIANTS = [
  ['Field observation', (asset, village) => asset + ' near ' + village, (detail) => 'On-site photo showing ' + detail + '. Submitted for the village asset inventory.'],
  ['Ward inventory', (asset, village, ward) => asset + ' / Ward ' + ward, (detail, village) => 'Ward listing for ' + village + '. The frame includes ' + detail + '.'],
  ['Condition survey', (asset) => asset + ' condition check', (detail) => 'Condition survey photo documenting ' + detail + '. Assess only the parts visible from the public side.'],
  ['Access survey', (asset) => 'Public access at ' + asset.toLowerCase(), (detail) => 'Access survey shows ' + detail + '. Please verify the approach and entrance against this view.'],
  ['Registry follow-up', (asset) => asset + ' inventory follow-up', (detail, village) => 'Follow-up record for ' + village + ' showing ' + detail + '. Compare with earlier records where available.']
];

function makeCase(index) {
  const photo = PHOTOS[index % PHOTOS.length];
  const place = PLACES[Math.floor(index / PHOTOS.length) % PLACES.length];
  return { index, id: 'CASE-' + String(index + 1).padStart(3, '0'), photo, place };
}

function makeSubmission(base, variant, reviewer, now, pending = false) {
  const { index, id: caseId, photo, place } = base;
  const [file, asset, category, detail, imageIssue] = photo;
  const [village, taluka, pin, ward, lat, lng] = place;
  const [style, makeTitle, makeDescription] = VARIANTS[variant];
  const idPrefix = 'RP-' + caseId.slice(5) + '-' + reviewer.id.slice(4).toUpperCase();
  const id = idPrefix + '-' + (pending ? 'Q' : variant + 1);
  const age = pending ? [0.2, 0.6, 1.1, 1.7, 2.1, 2.6, 3.3, 4.2, 5.6, 7.4][Math.floor(index / 5)]
    : 2 + Math.floor((index / 99) ** 1.3 * 445) + (4 - variant) * 2;
  const createdAt = now - Math.round(age * DAY) - (index % 3) * HOUR;
  const submittedAt = createdAt + (4 + index % 16) * 60000;
  const reviewedAt = pending ? null : submittedAt + (3 + (index + variant) % 23) * HOUR;

  let issue = imageIssue;
  if (!issue && variant === 1 && category === 'market' && index % 2 === 1) issue = 'category';
  if (!issue && variant === 2 && index % 3 === 0) issue = 'gps';
  if (!issue && variant === 3 && file === '08_description_bad.jpg') issue = 'claim';
  if (!issue && variant === 4 && index % 2 === 0) issue = 'duplicate';
  // The duplicate comparison points to the original, approved version owned by the same reviewer.
  const duplicateOf = issue === 'duplicate' ? idPrefix + '-1' : null;
  const selectedCategory = issue === 'category' ? 'school' : category;
  const flag = issue && ['gps', 'duplicate', 'crop'].includes(issue) && (index + variant) % 3 === 0;
  const status = pending ? 'pending' : !issue ? 'approved' : flag ? 'flagged' : 'rejected';
  const [reason, correction] = ISSUES[issue] || [];
  const note = issue ? correction : 'The photo shows ' + detail + '. The category and location evidence are consistent.';
  const peers = REVIEWERS.filter(person => person.id !== reviewer.id).slice(0, 3).map(person => person.id);
  const assignment = pending ? [reviewer.id] : status === 'flagged' ? peers : [];
  const locationCheck = issue === 'gps'
    ? { lat: lat + 0.075, lng: lng - 0.075, acc: 16, source: 'device' }
    : { lat: Number((lat + 0.0004 * (index % 7)).toFixed(5)), lng: Number((lng - 0.0003 * (index % 9)).toFixed(5)), acc: 5 + index % 12, source: 'exif' };

  const title = makeTitle(asset, village, ward);
  const decision = { at: reviewedAt, by: reviewer.id, action: status, note };
  if (issue) decision.reason = flag && issue === 'duplicate' ? 'Possible duplicate submission' : reason;
  if (status === 'flagged') decision.assignedTo = peers;

  return {
    id, createdAt, submittedAt, reviewedAt, status, title, assetName: title,
    archived: !pending,
    demo: { dataset: DATASET, caseId, variant: variant + 1, style, reviewerId: reviewer.id },
    categories: [selectedCategory], primaryCategory: selectedCategory,
    description: issue === 'claim' ? 'Paved village connector with a finished surface and working solar street lights.' : makeDescription(detail, village),
    photo: { src: '/checklist/' + file },
    gps: locationCheck,
    location: { village, ward, state: 'Maharashtra', district: 'Pune', taluka, pin, verified: issue !== 'gps' },
    audit: {
      brightness: imageIssue === 'blur' ? 21 : 54 + index % 26,
      contrast: imageIssue === 'blur' ? 29 : 48 + index % 29,
      sharpness: imageIssue === 'blur' ? 18 : 57 + index % 31,
      duplicateOf,
      ...(duplicateOf ? {} : { duplicateStatus: 'clear' })
    },
    privacy: { people: imageIssue === 'privacy', private: false, sign: false },
    contributor: { name: 'Demo contributor ' + String(1 + index % 24).padStart(2, '0'), agentId: 'DEMO-FIELD-' + (1 + index % 24), village, ward },
    rejectReason: status === 'rejected' ? reason : '',
    rejectNote: status === 'rejected' ? note : '',
    flagReason: status === 'flagged' ? decision.reason : '',
    assignedTo: assignment,
    flaggedBy: status === 'flagged' ? reviewer.id : '',
    flagHistory: status === 'flagged' ? [{ at: reviewedAt, by: reviewer.id, reason: decision.reason, note, assignedTo: peers }] : [],
    decisionLog: pending ? [] : [decision],
    payout: { amount: 5, status: status === 'approved' ? 'paid' : status === 'rejected' ? 'not_paid' : 'pending', paidAt: status === 'approved' ? reviewedAt : null }
  };
}

function buildDemo(now) {
  return Array.from({ length: 100 }, (_, index) => makeCase(index)).flatMap(base => {
    const owner = (base.index + Math.floor(base.index / REVIEWERS.length)) % REVIEWERS.length;
    const partner = (owner + 2) % REVIEWERS.length;
    const history = [REVIEWERS[owner], REVIEWERS[partner]].flatMap(reviewer =>
      VARIANTS.map((_, variant) => makeSubmission(base, variant, reviewer, now)));
    if (base.index >= 50) return history;
    const queueVariant = Math.floor(base.index / REVIEWERS.length) % VARIANTS.length;
    return history.concat(makeSubmission(base, queueVariant, REVIEWERS[owner], now, true));
  });
}

function writeMapping(db, directory) {
  const toCsv = value => '"' + String(value ?? '').replace(/"/g, '""') + '"';
  const date = timestamp => timestamp ? new Date(timestamp).toISOString() : '';
  const rows = [['Submission ID', 'Case ID', 'Variant', 'Reporting style', 'Title', 'Photo path', 'Village', 'Ward',
    'Category', 'Original reviewer ID', 'Status', 'Submitted UTC', 'Reviewed UTC', 'Related submission', 'Decision reason', 'Description',
    'Current assignments', 'Latest decision reviewer']];
  for (const sub of db.submissions.filter(row => row.demo?.dataset === DATASET)) {
    rows.push([sub.id, sub.demo.caseId, sub.demo.variant, sub.demo.style, sub.title, sub.photo.src, sub.location.village, sub.location.ward,
      sub.primaryCategory, sub.demo.reviewerId, sub.status, date(sub.submittedAt), date(sub.reviewedAt), sub.audit.duplicateOf,
      sub.decisionLog.at(-1)?.reason, sub.description, sub.assignedTo.join(', '), sub.decisionLog.at(-1)?.by]);
  }
  const file = path.join(directory, 'demo-submission-mapping.csv');
  fs.writeFileSync(file, '\uFEFF' + rows.map(row => row.map(toCsv).join(',')).join('\r\n') + '\r\n');
  console.log('Exported ' + (rows.length - 1) + ' rows to ' + file);
}

function seed() {
  const directory = path.join(__dirname, 'data');
  const file = path.join(directory, 'db.json');
  const refresh = process.argv.includes('--force');
  const now = Date.now();
  fs.mkdirSync(directory, { recursive: true });
  const db = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  db.submissions ??= [];
  db.reviewers ??= [];
  db.events ??= [];

  if (process.argv.includes('--mapping')) {
    writeMapping(db, directory);
    return;
  }

  const existing = db.submissions.filter(sub => sub.demo?.dataset === DATASET);
  if (existing.length && !refresh) {
    console.log('The field review dataset is already loaded. Existing decisions were preserved.');
    return;
  }

  const rows = buildDemo(now);
  const conflictingIds = new Set(db.submissions.filter(sub => sub.demo?.dataset !== DATASET).map(sub => sub.id));
  if (rows.some(sub => conflictingIds.has(sub.id))) throw new Error('A demo ID is already used by an existing submission.');
  db.reviewers.push(...REVIEWERS.filter(person => !db.reviewers.some(reviewer => reviewer.id === person.id)));
  db.submissions = db.submissions.filter(sub => sub.demo?.dataset !== DATASET).concat(rows);
  db.updatedAt = now;
  db.events.push({ id: 'EVT-FIELD-DEMO-' + now, at: now, type: 'demo.seeded', dataset: DATASET, count: rows.length });

  const temp = file + '.seed.tmp';
  fs.writeFileSync(temp, JSON.stringify(db, null, 2));
  fs.renameSync(temp, file);
  for (const reviewer of REVIEWERS) {
    const workload = rows.filter(sub => sub.demo.reviewerId === reviewer.id);
    const pending = workload.filter(sub => sub.status === 'pending').length;
    console.log(reviewer.name + ': ' + (workload.length - pending) + ' decided, ' + pending + ' pending');
  }
  console.log('Loaded ' + rows.length + ' new demo rows without replacing the earlier dataset.');
}

if (require.main === module) seed();
module.exports = { buildDemo, DATASET };

