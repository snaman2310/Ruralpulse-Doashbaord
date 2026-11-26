(function () {
  'use strict';

  /* ==================================================================
     ICONS
     ================================================================== */
  const ICONS = {
    dashboard: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
    checkSquare: 'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11',
    settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z',
    person: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
    moon: 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z',
    sun: 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42',
    search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35',
    refresh: 'M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15',
    sync: 'M21 12a9 9 0 0 1-15.36 6.36L3 16M3 12a9 9 0 0 1 15.36-6.36L21 8M21 3v5h-5M3 21v-5h5',
    check: 'M20 6L9 17l-5-5',
    close: 'M18 6L6 18M6 6l12 12',
    checkCircle: 'M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4L12 14.01l-3-3',
    info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-4M12 8h.01',
    alert: 'M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01',
    clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2',
    history: 'M3 3v5h5M3.05 13A9 9 0 1 0 6 5.3L3 8M12 7v5l4 2',
    download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
    trendUp: 'M23 6l-9.5 9.5-5-5L1 18M17 6h6v6',
    arrowRight: 'M5 12h14M12 5l7 7-7 7',
    inbox: 'M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z',
    filter: 'M22 3H2l8 9.46V19l4 2v-8.54z',
    camera: 'M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
    menu: 'M3 6h18M3 12h18M3 18h18',
    mapPin: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    chevronRight: 'M9 18l6-6-6-6',
    chevronLeft: 'M15 18l-6-6 6-6',
    image: 'M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 15l-5-5L5 21',
    bookOpen: 'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z',
    send: 'M22 2L11 13M22 2l-7 20-4-9-9-4z',
    chart: 'M3 3v18h18M8 17V9M13 17V5M18 17v-6',
    rows: 'M3 6h18M3 12h18M3 18h18'
  };

  function svgIcon(name) {
    const d = ICONS[name] || ICONS.info;
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="' + d + '"/></svg>';
  }

  function hydrateIcons(root) {
    (root || document).querySelectorAll('[data-icon]').forEach(function (el) {
      if (el.dataset.iconDone === '1') return;
      el.innerHTML = svgIcon(el.dataset.icon);
      el.dataset.iconDone = '1';
    });
  }

  /* ==================================================================
     CONSTANTS
     ================================================================== */
  const FALLBACK_REVIEWERS = [
    { id: 'rev-demo', name: 'Demo Reviewer', role: 'employee' },
    { id: 'rev-asha', name: 'Asha Kulkarni', role: 'employee' },
    { id: 'rev-imran', name: 'Imran Shaikh', role: 'freelance' },
    { id: 'rev-neha', name: 'Neha Patil', role: 'freelance' },
    { id: 'rev-sunil', name: 'Sunil Jadhav', role: 'employee' }
  ];

  const REJECT_REASONS = [
    'Blurry or out of focus',
    'Too dark / poor lighting',
    'Asset is cut off or not fully visible',
    'Wrong category selected',
    'Duplicate of another photo in this ward',
    'Face or personal data visible without consent',
    'Not a public or mappable asset',
    'GPS/location cannot be verified'
  ];

  const CHECKLIST_DATA = [
    {
      id: 'clarity',
      title: 'Photo clarity',
      desc: 'Sharp, well lit and free of motion blur.',
      detail: 'If you cannot identify the asset at a glance, the photo is not usable. Most clarity failures are easy for the contributor to fix by reshooting in daylight, so reject with a clear note instead of flagging.',
      kind: 'water',
      seed: 'chk-clarity',
      lookFor: [
        'Edges of the asset and any signage are crisp at 100% zoom.',
        'Shadows still show detail and highlights are not blown out.',
        'Shot in daylight or with flash — not a night photo with digital zoom.',
        'Lens is clean: no smudge, rain droplets or heavy compression artefacts.'
      ],
      rejectIf: [
        'Motion blur or a focus miss makes the asset unrecognisable.',
        'The scene is too dark to judge materials or condition.',
        'Digital zoom has pixelated the main subject.'
      ],
      examples: [
        { label: 'Acceptable', tone: 'good', img: 'checklist/01_clarity_good.jpg', caption: 'Sharp, evenly lit health centre — the signboard is readable at 100%.' },
        { label: 'Reject', tone: 'bad', img: 'checklist/01_clarity_bad.jpg', caption: 'Motion blur and low light hide the building and make the signboard unreadable.' }
      ]
    },
    {
      id: 'visibility',
      title: 'Asset visibility',
      desc: 'The whole asset is inside the frame.',
      detail: 'A reviewer must be able to see the asset well enough to map and describe it. If key parts are outside the frame, the record cannot be verified and the contributor should reshoot.',
      kind: 'school',
      seed: 'chk-visibility',
      lookFor: [
        'The full asset is inside the frame, including roofline and base.',
        'No people, vehicles or trees hide the main feature.',
        'The entrance and surrounding ground are visible so the asset can be mapped.',
        'No finger, phone case or sticker covers a corner.'
      ],
      rejectIf: [
        'More than about a tenth of the asset is cropped out.',
        'The asset sits at the frame edge and is partly cut off.',
        'A crowd or parked vehicle blocks the entrance.'
      ],
      examples: [
        { label: 'Acceptable', tone: 'good', img: 'checklist/02_visibility_good.jpg', caption: 'The whole Anganwadi centre — roof, corners, entrance and ground — is inside the frame.' },
        { label: 'Reject', tone: 'bad', img: 'checklist/02_visibility_bad.jpg', caption: 'Cropped too tightly — the roof and one wall are missing, so the asset cannot be mapped.' }
      ]
    },
    {
      id: 'category',
      title: 'Category accuracy',
      desc: 'The selected category matches the photo.',
      detail: 'Category drives how the asset is used in the dataset. A good photo filed under the wrong category is still wrong. Check the title, the selected category and the photo together.',
      kind: 'market',
      seed: 'chk-category',
      lookFor: [
        'The asset matches the definition of the chosen category.',
        'One primary category is selected; extra tags are supporting only.',
        'The sub-type is right — handpump vs overhead tank, kirana vs haat bazaar.',
        'Title and description use the same category language as the selection.'
      ],
      rejectIf: [
        'A shop is submitted as a community hall or school.',
        'A private home is submitted as a public toilet.',
        '"Something else" is used for an asset that clearly has a category.'
      ],
      examples: [
        { label: 'Correct', tone: 'good', img: 'checklist/03_category_good.jpg', tag: 'Category: Kirana Shop', tagTone: 'good', caption: 'A village Kirana store filed under Market / shop — the photo matches the selected category.' },
        { label: 'Mismatch', tone: 'bad', img: 'checklist/03_category_bad.jpg', tag: 'Labelled as: School', tagTone: 'bad', caption: 'The same kind of Kirana shop submitted as School / education would be rejected.' }
      ]
    },
    {
      id: 'location',
      title: 'Location accuracy',
      desc: 'GPS agrees with the declared village.',
      detail: 'Every submission carries a base station — the village or ward it claims to belong to. Compare the photo GPS against that base station before approving. A photo taken outside the base station may still be genuine, but it needs a reason on record.',
      kind: 'road',
      seed: 'chk-location',
      baseStation: true,
      lookFor: [
        'GPS falls inside the declared village or ward boundary.',
        'Visible landmarks and signage match the village named in the submission.',
        'GPS accuracy is better than about 50 m.',
        'The photo is a live capture, not a gallery or screenshot upload.'
      ],
      rejectIf: [
        'GPS is more than 5 km from the declared base station.',
        'There is no GPS and no recognisable landmark to fall back on.',
        'Coordinates land in a different district or state.'
      ],
      examples: [
        { label: 'Inside base station', tone: 'good', img: 'checklist/04_location_good.jpg', tag: 'GPS: Ward 4, Rampur', tagTone: 'good', caption: 'The signboard and GPS pin both place the Panchayat Bhawan inside the declared base station.' },
        { label: 'Outside base station', tone: 'bad', img: 'checklist/04_location_bad.jpg', tag: 'GPS: Devgarh', tagTone: 'bad', caption: 'Photo taken in Devgarh but submitted under Ward 4, Rampur — verify before deciding.' }
      ]
    },
    {
      id: 'privacy',
      title: 'Privacy & consent',
      desc: 'No faces, nameplates or private interiors.',
      detail: 'RuralPulse publishes photos in an open dataset. Any identifiable person or private address is a serious issue, even when the asset itself is valid. When in doubt, reject and ask for a reshoot rather than blurring.',
      kind: 'shelter',
      seed: 'chk-privacy',
      lookFor: [
        'No identifiable faces. Blurring is a last resort, not the default.',
        'No nameplates, house numbers or vehicle plates.',
        'No private interior visible through doors or windows.',
        'No children in the frame.'
      ],
      rejectIf: [
        'A person is recognisable and consent is not recorded.',
        'A nameplate or address is legible in the photo.',
        'The photo looks into a private home.'
      ],
      examples: [
        { label: 'Acceptable', tone: 'good', img: 'checklist/05_privacy_good.jpg', tag: 'No people in frame', tagTone: 'good', caption: 'Public library with an empty courtyard — no faces, nameplates or private interiors.' },
        { label: 'Reject', tone: 'bad', img: 'checklist/05_privacy_bad.jpg', tag: 'Identifiable person', tagTone: 'bad', caption: 'A recognisable face and a legible nameplate — reject unless consent is recorded.' }
      ]
    },
    {
      id: 'duplicate',
      title: 'Duplicate check',
      desc: 'Same asset has not already been approved.',
      detail: 'Duplicates inflate coverage and pay the same contributor twice. Search by asset name and village before approving anything that looks familiar, including a different angle of an existing asset.',
      kind: 'worship',
      seed: 'chk-duplicate',
      lookFor: [
        'Search the asset name and village in recent submissions.',
        'Compare roofline, colour, signage and neighbouring structures.',
        'Check earlier submissions from the same contributor.',
        'A different angle of an existing asset is still the same record.'
      ],
      rejectIf: [
        'The asset was already approved in this ward.',
        'The frame is identical or copied from another contributor.',
        'The image hash or composition is near-identical.'
      ],
      examples: [
        { label: 'Original submission', tone: 'good', img: 'checklist/06_duplicate_good.jpg', tag: 'Asset ID: #TMP-804', tagTone: 'good', caption: 'This village temple was already approved last week under #TMP-804.' },
        { label: 'Submitted again', tone: 'bad', img: 'checklist/06_duplicate_bad.jpg', tag: 'Duplicate detected', tagTone: 'bad', caption: 'Same asset, same frame — reject as a duplicate of #TMP-804.' }
      ]
    },
    {
      id: 'authenticity',
      title: 'Authenticity',
      desc: 'A real field photo, not a stock image.',
      detail: 'The dataset is only useful if the photo was actually taken in the village. Watch for stock photography, screenshots of maps or social posts, and images whose weather or scenery contradicts the claimed location.',
      kind: 'road',
      seed: 'chk-authenticity',
      lookFor: [
        'Looks captured on a phone in the field, not a stock photo.',
        'Weather, shadows and season fit the submission date.',
        'No watermark, timestamp bar or screenshot chrome.',
        'EXIF or GPS is present when the phone allows it.'
      ],
      rejectIf: [
        'A stock watermark or reverse-image match is found.',
        'It is a screenshot of a map, social post or another app.',
        'Lighting or scenery contradicts the declared location.'
      ],
      examples: [
        { label: 'Authentic', tone: 'good', img: 'checklist/07_authenticity_good.jpg', caption: 'Genuine field photo — natural shadows, lens dust and uneven ground a stock image would not have.' },
        { label: 'Reject', tone: 'bad', img: 'checklist/07_authenticity_bad.jpg', tag: 'Screenshot / stock', tagTone: 'bad', caption: 'A map screenshot with a stock-photo watermark is not evidence of the asset.' }
      ]
    },
    {
      id: 'description',
      title: 'Description accuracy',
      desc: 'The text matches what is visible.',
      detail: 'Descriptions feed search and reporting, so false claims matter even when the photo is real. Compare the title, condition and any year or facility claims against the image.',
      kind: 'health',
      seed: 'chk-description',
      lookFor: [
        'Description matches what is actually visible.',
        'Condition (working, damaged, abandoned) is stated honestly.',
        'Year or era claims are plausible for the structure.',
        'No copied boilerplate unrelated to this asset.'
      ],
      rejectIf: [
        'The described facility is not visible in the photo.',
        'Condition contradicts the image.',
        'The description is generic marketing text.'
      ],
      examples: [
        { label: 'Matches claim', tone: 'good', img: 'checklist/08_description_good.jpg', tag: 'Claim: road with side drainage', tagTone: 'good', caption: 'The concrete road and the stone-lined drainage channel are both clearly visible.' },
        { label: 'Claim not visible', tone: 'bad', img: 'checklist/08_description_bad.jpg', tag: 'Claim: paved road + solar lights', tagTone: 'bad', caption: 'A dirt path with no paving, streetlights or drainage — the description is false.' }
      ]
    }
  ];

  const PROFILE_DETAILS = {
    'rev-demo': { city: 'Pune, Maharashtra', languages: 'English, Hindi, Marathi', expertise: 'Water, Sanitation, Roads', pan: 'ABCDE1234F', bank: 'HDFC •••• 4821', since: 'Jan 2026', upi: 'demo.reviewer@upi' },
    'rev-asha': { city: 'Mumbai, Maharashtra', languages: 'English, Hindi, Marathi', expertise: 'Schools, Health', pan: 'PQRSX5678K', bank: 'ICICI •••• 7733', since: 'Nov 2025', upi: 'asha.kulkarni@upi' },
    'rev-imran': { city: 'Pune, Maharashtra', languages: 'English, Hindi, Urdu', expertise: 'Markets, Housing', pan: 'LMNOP9012J', bank: 'SBI •••• 1102', since: 'Feb 2026', upi: 'imran.shaikh@upi' },
    'rev-neha': { city: 'Nashik, Maharashtra', languages: 'English, Marathi, Hindi', expertise: 'Farms, Power', pan: 'RSTUV3456L', bank: 'Axis •••• 9087', since: 'Dec 2025', upi: 'neha.patil@upi' },
    'rev-sunil': { city: 'Kolhapur, Maharashtra', languages: 'English, Marathi', expertise: 'Waste, Worship', pan: 'WXYZQ7890M', bank: 'Bank of Maharashtra •••• 2210', since: 'Jan 2026', upi: 'sunil.jadhav@upi' }
  };

  /* Base stations: the village/ward a submission claims to belong to.
     A photo more than this radius away is called out for manual verification. */
  const BASE_RADIUS_KM = 5;
  const REVIEW_FEE = 5;
  const VILLAGE_BASE = {
    'Uruli Kanchan': { lat: 18.4872, lng: 74.1331 },
    'Mulshi':        { lat: 18.4890, lng: 73.5070 },
    'Baramati':      { lat: 18.1514, lng: 74.5815 },
    'Shirur':        { lat: 18.8276, lng: 74.3760 },
    'Rahu':          { lat: 18.3167, lng: 74.4667 },
    'Satenagar':     { lat: 18.1667, lng: 74.5833 },
    'Pimpalgaon':    { lat: 18.8333, lng: 74.3667 },
    'Bhigand':       { lat: 18.1420, lng: 74.6100 }
  };

  const apiBaseSaved = localStorage.getItem('rp.apiBase') || '';
  const API_BASE = apiBaseSaved || (location.origin.indexOf('localhost') !== -1 || location.origin.indexOf('127.0.0.1') !== -1 ? location.origin : 'http://localhost:8787');

  /* ==================================================================
     STATE
     ================================================================== */
  function savedQueueFilter() {
    const filter = localStorage.getItem('rp.defaultFilter');
    return ['pending', 'flagged', 'all'].includes(filter) ? filter : 'mine';
  }

  const state = {
    page: 'dashboard',
    reviewers: [],
    me: localStorage.getItem('rp.reviewerId') || 'rev-demo',
    loggedIn: localStorage.getItem('rp.loggedIn') === 'true',
    submissions: [],
    filter: savedQueueFilter(),
    search: '',
    overdueDays: Number(localStorage.getItem('rp.overdueDays') || 3),
    compact: localStorage.getItem('rp.compact') === 'true',
    selectedId: null,
    savingDecision: false,
    es: null,
    wallet: null,
    history: {
      items: [],
      total: 0,
      page: 1,
      pages: 1,
      pageSize: Number(localStorage.getItem('rp.histPageSize') || 25),
      stats: null,
      viz: null,
      view: localStorage.getItem('rp.histView') === 'viz' ? 'viz' : 'rows',
      years: [],
      year: '',
      month: '',
      date: '',
      status: '',
      q: '',
      from: '',
      to: '',
      range: '',
      loaded: false,
      loading: false,
      reqId: 0
    }
  };

  /* ==================================================================
     HELPERS
     ================================================================== */
  const $ = function (s, r) { return (r || document).querySelector(s); };
  const $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  const esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };
  const inr = function (n) { return '\u20B9' + Number(n || 0).toLocaleString('en-IN'); };
  const DAY = 86400000;

  function fmtDate(ts) {
    if (!ts) return '\u2014';
    return new Date(ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  }
  function fmtDateTime(ts) {
    if (!ts) return '\u2014';
    return new Date(ts).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
  }
  function daysSince(ts) {
    if (!ts) return 0;
    return Math.floor((Date.now() - ts) / DAY);
  }
  function haversineKm(a, b) {
    const R = 6371;
    const toRad = function (d) { return d * Math.PI / 180; };
    const dLat = toRad(b.lat - a.lat);
    const dLng = toRad(b.lng - a.lng);
    const s = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(s)));
  }
  function baseCheck(sub) {
    const village = (sub.location && sub.location.village) || '';
    const g = sub.gps || {};
    const base = VILLAGE_BASE[village];
    if (g.lat == null || g.lng == null) {
      return {
        status: 'unknown', village: village,
        title: 'No GPS on this photo',
        text: 'This submission has no location data, so it cannot be checked against the ' +
          (village || 'declared') + ' base station. Ask the contributor to resubmit with location enabled.'
      };
    }
    if (!base) {
      return {
        status: 'unknown', village: village,
        title: 'Base station not mapped',
        text: 'We do not have coordinates for ' + (village || 'this village') +
          '. Verify the location against visible landmarks before deciding.'
      };
    }
    const km = haversineKm({ lat: Number(g.lat), lng: Number(g.lng) }, base);
    if (km > BASE_RADIUS_KM) {
      return {
        status: 'outside', km: km, village: village,
        title: 'Outside base station',
        text: 'Photo GPS is ' + km.toFixed(1) + ' km from the ' + village +
          ' base station (allowed ' + BASE_RADIUS_KM + ' km). Confirm the location before approving.'
      };
    }
    return { status: 'ok', km: km, village: village, title: 'Inside base station' };
  }
  function ageLabel(ts) {
    const d = daysSince(ts);
    if (d <= 0) return 'Today';
    if (d === 1) return '1 day';
    return d + ' days';
  }
  const CATEGORY_LABELS = {
    water: 'Water source', sanitation: 'Toilet / sanitation', school: 'School / education',
    health: 'Health facility', road: 'Road & transport', shelter: 'Shelter / housing',
    worship: 'Place of worship', market: 'Market / shop', farm: 'Farm & irrigation',
    power: 'Power & telecom', waste: 'Waste management', other: 'Something else'
  };
  function catLabel(sub) {
    const id = sub.primaryCategory || (sub.categories && sub.categories[0]);
    return CATEGORY_LABELS[id] || id || '\u2014';
  }
  function fmtCompact(n) {
    const num = Number(n) || 0;
    if (num >= 100000) return (num / 100000).toFixed(1).replace(/\.0$/, '') + 'L';
    if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
    return String(num);
  }
  function statusMeta(s) {
    const m = {
      queued: { label: 'Waiting to send', badge: 'info' },
      pending: { label: 'Pending', badge: 'warn' },
      flagged: { label: 'Flagged', badge: 'info' },
      approved: { label: 'Approved', badge: 'success' },
      rejected: { label: 'Rejected', badge: 'danger' }
    };
    return m[s] || { label: s || '\u2014', badge: 'muted' };
  }
  function isAssignedToMe(sub) {
    return (sub.assignedTo || []).includes(state.me);
  }
  function isPending(sub) { return sub.status === 'pending' || sub.status === 'queued'; }
  function pendingInMyQueue(sub) {
    return isPending(sub) && (!(sub.assignedTo || []).length || isAssignedToMe(sub));
  }
  function isMine(sub) {
    return pendingInMyQueue(sub) || (sub.status === 'flagged' && isAssignedToMe(sub));
  }
  function canReview(sub) { return !sub.archived && sub.status !== 'queued' && isMine(sub); }
  function dueAt(sub) { return Number(sub.submittedAt || sub.createdAt) + state.overdueDays * DAY; }
  function isOverdue(sub) { return canReview(sub) && dueAt(sub) <= Date.now(); }
  function isDueSoon(sub) { return canReview(sub) && !isOverdue(sub) && dueAt(sub) <= Date.now() + DAY; }
  function reviewerName(id) {
    const r = state.reviewers.find(function (x) { return x.id === id; });
    return r ? r.name : id;
  }
  function initials(name) {
    if (!name) return '?';
    return name.trim().split(/\s+/).map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase();
  }

  /* ==================================================================
     THEME
     ================================================================== */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
    $('meta[name="theme-color"]').content = cssVar('--canvas', '#F4F7FB');
    const toggle = $('#themeBtn');
    toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    const icon = $('[data-icon]', toggle);
    if (icon) {
      icon.dataset.icon = theme === 'dark' ? 'sun' : 'moon';
      icon.dataset.iconDone = '0';
      hydrateIcons(toggle);
    }
    // Canvases hold painted colours, so repaint them when the palette changes.
    if (state.page === 'history' && state.history.loaded && state.history.view === 'viz') {
      window.requestAnimationFrame(function () { renderHistoryViz(); });
    }
  }
  function selectTheme(theme) {
    localStorage.setItem('rp.theme', theme);
    localStorage.setItem('rp.themePicked', 'true');
    applyTheme(theme);
  }
  function currentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  /* ==================================================================
     TOAST / MODAL
     ================================================================== */
  let toastTimer = null;
  function toast(msg) {
    const t = $('#toast');
    $('#toastMsg').textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('is-on'); }, 3600);
  }

  let modalTrigger = null;
  function openModal(title, bodyHtml, footHtml, wide) {
    const modal = $('#modal');
    if (!modal.classList.contains('is-open')) modalTrigger = document.activeElement;
    modal.classList.toggle('modal--wide', !!wide);
    $('#modalTitle').textContent = title;
    $('#modalBody').innerHTML = bodyHtml;
    $('#modalFoot').innerHTML = footHtml;
    modal.classList.add('is-open');
    $('#modalBody').scrollTop = 0;
    hydrateIcons($('#modalBody'));
    $('#modalClose').focus();
  }
  function closeModal() {
    if (state.savingDecision || !$('#modal').classList.contains('is-open')) return;
    $('#modal').classList.remove('is-open');
    if (modalTrigger && modalTrigger.isConnected) modalTrigger.focus({ preventScroll: true });
    modalTrigger = null;
  }

  /* ==================================================================
     API
     ================================================================== */
  function api(path, opts) {
    opts = opts || {};
    return fetch(API_BASE + path, Object.assign({
      headers: Object.assign({ 'Content-Type': 'application/json' }, opts.headers || {})
    }, opts)).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok) throw new Error(data.error || ('Request failed: ' + res.status));
        return data;
      });
    });
  }

  /* ==================================================================
     NAVIGATION
     ================================================================== */
  const PAGE_META = {
    dashboard: { title: 'Dashboard', sub: 'Review queue' },
    history: { title: 'History', sub: 'Everything you have reviewed' },
    checklist: { title: 'Help checklist', sub: 'Quality standards' },
    settings: { title: 'Settings', sub: 'Preferences' },
    profile: { title: 'Profile', sub: 'Account & earnings' }
  };

  function go(page) {
    state.page = page;
    $$('.page').forEach(function (p) {
      p.classList.toggle('is-active', p.id === 'page-' + page);
    });
    $$('[data-page]').forEach(function (b) {
      if (b.classList.contains('nav-item')) b.classList.toggle('is-active', b.dataset.page === page);
      if (b.classList.contains('navbtn')) {
        if (b.dataset.page === page) b.setAttribute('aria-current', 'page');
        else b.removeAttribute('aria-current');
      }
    });
    const meta = PAGE_META[page] || PAGE_META.dashboard;
    $('#pageTitle').textContent = meta.title;
    $('#pageSub').textContent = meta.sub;
    if (page === 'history') {
      if (!state.history.loaded) loadHistory();
      else renderHistory();
      if (!state.wallet) loadWallet();
    }
    if (page === 'checklist') renderChecklist();
    if (page === 'settings') renderSettings();
    if (page === 'profile') renderProfile();
    $('#pageContent').scrollTop = 0;
  }

  /* ==================================================================
     AUTH / IDENTITY
     ================================================================== */
  const LOCAL_REVIEWERS_KEY = 'rp.localReviewers';
  function localReviewers() {
    try {
      const profiles = JSON.parse(localStorage.getItem(LOCAL_REVIEWERS_KEY) || '[]');
      return Array.isArray(profiles) ? profiles : [];
    } catch (_) { return []; }
  }

  function roleLabel(role) {
    return role === 'freelance' ? 'Freelancer' : 'Josh Talk employee';
  }

  function renderLoginReviewers() {
    const select = $('#loginReviewer');
    select.innerHTML = state.reviewers.map(function (r) {
      return '<option value="' + esc(r.id) + '">' + esc(r.name) + ' &middot; ' + roleLabel(r.role) + '</option>';
    }).join('');
    select.value = state.me;
  }

  function signIn(reviewerId) {
    state.me = reviewerId;
    state.loggedIn = true;
    localStorage.setItem('rp.reviewerId', reviewerId);
    localStorage.setItem('rp.loggedIn', 'true');
    state.history.reqId += 1;
    state.history.loaded = false;
    Object.assign(state.history, { years: [], page: 1, items: [], total: 0, stats: null, viz: null,
      year: '', month: '', date: '', status: '', q: '', from: '', to: '', range: '' });
    state.wallet = null;
    state.filter = savedQueueFilter();
    state.search = '';
    $('#searchInput').value = '';
    hideLogin();
    syncIdentity();
    go('dashboard');
    renderDashboard();
    loadSubmissions(true).then(function () { if (state.loggedIn && state.me === reviewerId) connectSSE(); });
    loadWallet();
  }

  function signOut() {
    state.loggedIn = false;
    localStorage.setItem('rp.loggedIn', 'false');
    if (state.es) { state.es.close(); state.es = null; }
    showLogin();
  }

  function wireOnboarding() {
    const form = $('#setupForm');
    const error = $('#setupError');
    const card = $('#loginCard');
    const identity = $('#setupIdentity');
    const preferences = $('#setupPreferences');
    let step = 1;
    $('#setupRole').addEventListener('change', function (event) {
      $('label[for="setupEmail"]').textContent = event.target.value === 'employee' ? 'Work email' : 'Email';
    });
    $('#setupBase').innerHTML = '<option value="">Choose a base station</option>' + Object.keys(VILLAGE_BASE).map(function (village) {
      return '<option>' + esc(village) + '</option>';
    }).join('');

    function setStep(next) {
      step = next;
      error.hidden = true;
      identity.hidden = identity.disabled = step !== 1;
      preferences.hidden = preferences.disabled = step !== 2;
      $('#setupProgress').textContent = 'Step ' + step + ' of 2';
      $('#setupTitle').textContent = step === 1 ? 'Create your profile' : 'Set up your review workspace';
      $('#setupIntro').textContent = step === 1
        ? 'Choose how you review and enter your demo contact details.'
        : 'Choose your review area, languages and asset preferences.';
      $('#setupBack').textContent = step === 1 ? 'Back to sign in' : 'Back';
      $('#setupNext').textContent = step === 1 ? 'Continue' : 'Create profile and open queue';
      $('#setupTitle').focus();
    }

    function showError(message) {
      error.textContent = message;
      error.hidden = false;
    }

    $('#beginSetup').addEventListener('click', function () {
      form.reset();
      $('label[for="setupEmail"]').textContent = 'Email';
      $('#signInView').hidden = true;
      form.hidden = false;
      card.setAttribute('aria-labelledby', 'setupTitle');
      setStep(1);
    });
    $('#setupBack').addEventListener('click', function () {
      if (step === 2) { setStep(1); return; }
      form.hidden = true;
      $('#signInView').hidden = false;
      card.setAttribute('aria-labelledby', 'loginTitle');
      $('#beginSetup').focus();
    });
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const read = function (id) { return $(id).value.trim(); };
      const email = read('#setupEmail').toLowerCase();
      const existing = localReviewers();
      if (step === 1) {
        if (!read('#setupName')) { showError('Enter a reviewer name.'); $('#setupName').focus(); return; }
        if (existing.some(function (profile) { return profile.email === email; })) {
          showError('A profile already uses this email. Go back to sign in with it.');
          return;
        }
        setStep(2);
        return;
      }

      const city = read('#setupCity');
      const languages = read('#setupLanguages');
      if (!city || !languages) { showError('Enter a city and at least one review language.'); return; }
      const reviewer = {
        id: 'local-' + crypto.randomUUID(),
        name: read('#setupName'), email: email, role: read('#setupRole'),
        city: city, base: read('#setupBase'), languages: languages, expertise: read('#setupExpertise'),
        createdAt: Date.now(), local: true
      };
      try { localStorage.setItem(LOCAL_REVIEWERS_KEY, JSON.stringify(existing.concat(reviewer))); }
      catch (_) { showError('This browser could not save your profile.'); return; }
      state.reviewers.push(reviewer);
      signIn(reviewer.id);
      renderLoginReviewers();
      toast('Profile created. Your review queue is ready.');
    });
  }

  function me() {
    return state.reviewers.find(function (x) { return x.id === state.me; }) || { id: state.me, name: state.me, role: 'reviewer' };
  }
  function syncIdentity() {
    const r = me();
    const ini = initials(r.name);
    $('#sideAvatar').textContent = ini;
    $('#sideName').textContent = r.name;
    $('#sideRole').textContent = r.role || 'reviewer';
    $('#topAvatar').textContent = ini;
  }
  function showLogin() {
    $('#setupForm').hidden = true;
    $('#signInView').hidden = false;
    $('#loginCard').setAttribute('aria-labelledby', 'loginTitle');
    $('#loginOverlay').classList.add('is-open');
    $('#appShell').style.display = 'none';
    $('.bottomnav').hidden = true;
  }
  function hideLogin() {
    $('#loginOverlay').classList.remove('is-open');
    $('#appShell').style.display = '';
    $('.bottomnav').hidden = false;
  }

  /* ==================================================================
     FILTER + STATS
     ================================================================== */
  const FILTERS = [
    { id: 'mine', label: 'My queue' },
    { id: 'overdue', label: 'Overdue' },
    { id: 'soon', label: 'Due within 24 h' },
    { id: 'pending', label: 'Pending' },
    { id: 'flagged', label: 'Second reviews' },
    { id: 'all', label: 'All' }
  ];

  function countFor(id) {
    return state.submissions.filter(function (s) {
      if (s.archived || (isPending(s) && !pendingInMyQueue(s))) return false;
      if (id === 'mine') return isMine(s) && canReview(s);
      if (id === 'pending') return isPending(s);
      if (id === 'flagged') return s.status === 'flagged';
      if (id === 'overdue') return isMine(s) && isOverdue(s);
      if (id === 'soon') return isMine(s) && isDueSoon(s);
      return true;
    }).length;
  }

  function renderStats() {
    const pending = state.submissions.filter(function (sub) { return !sub.archived && isMine(sub) && canReview(sub); }).length;
    const nav = $('#navPending');
    if (nav) { nav.textContent = pending; nav.style.display = pending ? '' : 'none'; }
  }

  function renderFilters() {
    const el = $('#filterChips');
    el.innerHTML = FILTERS.map(function (f) {
      const active = state.filter === f.id;
      return '<button class="chip' + (active ? ' is-on' : '') + '" type="button" aria-pressed="' + active +
        '" data-filter="' + f.id + '">' + esc(f.label) + ' <span class="chip__n">' + countFor(f.id) + '</span></button>';
    }).join('');
    $$('[data-filter]', el).forEach(function (button) {
      button.addEventListener('click', function () {
        state.filter = button.dataset.filter;
        renderDashboard();
        $('[data-filter="' + state.filter + '"]').focus();
      });
    });
  }

  /* ==================================================================
     QUEUE
     ================================================================== */
  function matchesFilter(sub) {
    if (sub.archived || (isPending(sub) && !pendingInMyQueue(sub))) return false;
    if (state.filter === 'overdue') return isMine(sub) && isOverdue(sub);
    if (state.filter === 'soon') return isMine(sub) && isDueSoon(sub);
    if (state.filter === 'mine') return isMine(sub) && canReview(sub);
    if (state.filter === 'pending') return isPending(sub);
    if (state.filter === 'flagged') return sub.status === 'flagged';
    if (state.filter === 'approved') return sub.status === 'approved';
    if (state.filter === 'rejected') return sub.status === 'rejected';
    return true;
  }
  function matchesSearch(sub) {
    if (!state.search) return true;
    const q = state.search.toLowerCase();
    const hay = [
      sub.id, sub.assetName, sub.title,
      sub.location && sub.location.village,
      sub.location && sub.location.district,
      catLabel(sub)
    ].join(' ').toLowerCase();
    return hay.indexOf(q) !== -1;
  }
  function visibleRows() {
    return state.submissions.filter(function (s) {
      return matchesFilter(s) && matchesSearch(s);
    }).sort(function (a, b) {
      const priority = Number(canReview(b)) - Number(canReview(a));
      if (priority) return priority;
      if (canReview(a)) return dueAt(a) - dueAt(b);
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
  }

  function renderQueue() {
    const rows = visibleRows();
    $('#dashSub').textContent = rows.length + ' showing';
    const list = $('#queueList');
    const card = $('.queue-card');
    if (card) card.classList.toggle('is-compact', !!state.compact);

    if (!rows.length) {
      list.innerHTML = '<div class="qempty">' + svgIcon('inbox') +
        '<strong>Nothing here right now</strong>' +
        '<span>No submissions match this filter or search. Try another view.</span></div>';
      return;
    }

    list.innerHTML = rows.map(function (sub) {
      const m = statusMeta(sub.status);
      const over = isOverdue(sub);
      const timing = over ? 'Overdue' : isDueSoon(sub) ? 'Due soon' : ageLabel(sub.createdAt);
      const place = [
        sub.location && sub.location.village,
        sub.location && sub.location.district
      ].filter(Boolean).join(', ') || '\u2014';
      const bc = baseCheck(sub);
      const geoFlag = bc.status === 'ok' ? ''
        : '<span class="geoflag" title="' + esc(bc.title) + '">' + svgIcon('mapPin') + '</span>';
      const thumb = photoSrc(sub, 200, 150);
      return '<button class="qrow' + (over ? ' is-urgent' : '') + '" type="button" data-id="' + esc(sub.id) + '">' +
        (thumb
          ? '<img class="qthumb" src="' + thumb + '" alt=""/>'
          : '<span class="qthumb" style="display:grid;place-items:center">' + svgIcon('camera') + '</span>') +
        '<span class="qasset">' +
          '<strong>' + esc(sub.assetName || sub.title || 'Untitled asset') + '</strong>' +
          '<span>#' + esc(sub.id) + ' \u00B7 ' + esc(catLabel(sub)) + '</span>' +
        '</span>' +
        '<span class="qloc' + (bc.status === 'ok' ? '' : ' is-outside') + '">' + esc(place) + geoFlag +
          '<span class="m-age' + (over ? ' is-overdue' : '') + '"> \u00B7 ' + esc(timing) + '</span></span>' +
        '<span class="qdate">' + esc(fmtDate(sub.createdAt)) + '</span>' +
        '<span class="qage' + (over ? ' is-overdue' : '') + '">' + esc(timing) +
          (over ? '<span class="urgent-dot"></span>' : '') + '</span>' +
        '<span class="qstatus"><span class="badge badge--' + m.badge + '">' + esc(m.label) + '</span></span>' +
        '<span class="qgo">' + svgIcon('arrowRight') + '</span>' +
      '</button>';
    }).join('');

    $$('[data-id]', list).forEach(function (row) {
      row.addEventListener('click', function () { openDrawer(row.dataset.id); });
    });
  }

  function renderDashboard() {
    renderStats();
    renderFilters();
    renderQueue();
  }

  /* ==================================================================
     DATA LOADING
     ================================================================== */
  function loadReviewers() {
    return api('/api/reviewers').then(function (data) {
      state.reviewers = (data && data.reviewers && data.reviewers.length) ? data.reviewers : FALLBACK_REVIEWERS.slice();
    }).catch(function () {
      state.reviewers = FALLBACK_REVIEWERS.slice();
    }).then(function () {
      state.reviewers = state.reviewers.concat(localReviewers());
      if (!state.reviewers.some(function (r) { return r.id === state.me; })) {
        state.loggedIn = false;
        state.me = state.reviewers[0].id;
      }
      renderLoginReviewers();
      syncIdentity();
    });
  }

  function loadSubmissions(silent) {
    return api('/api/submissions').then(function (data) {
      state.submissions = (data && data.submissions) || [];
      if (state.selectedId && !state.submissions.some(function (s) { return s.id === state.selectedId; })) {
        closeDrawer();
      }
      if (state.page === 'dashboard') renderDashboard();
      if (state.page === 'profile') renderProfile();
      if (state.page === 'history' && state.history.view === 'viz') renderMonthlyChart();
      if (state.selectedId) renderDrawer();
      return true;
    }).catch(function (err) {
      if (!silent) {
        $('#queueList').innerHTML = '<div class="qempty">' + svgIcon('alert') +
          '<strong>Cannot reach the review server</strong>' +
          '<span>' + esc(err.message) + '. Check that <code>npm start</code> is running in RuralPulse-Reviewer, then hit Refresh.</span></div>';
        $('#liveText').textContent = 'Offline';
        $('#liveDot').classList.add('off');
      }
      return false;
    });
  }

  function connectSSE() {
    if (localStorage.getItem('rp.realtime') === 'false') return;
    try {
      if (state.es) state.es.close();
      const es = new EventSource(API_BASE + '/api/stream');
      state.es = es;
      es.onopen = function () {
        $('#liveText').textContent = 'Live';
        $('#liveDot').classList.remove('off');
      };
      es.onerror = function () {
        $('#liveText').textContent = 'Reconnecting\u2026';
        $('#liveDot').classList.add('off');
      };
      es.addEventListener('submissions', function () { loadSubmissions(true); });
      es.addEventListener('ready', function () { loadSubmissions(true); });
    } catch (e) {
      $('#liveText').textContent = 'Offline';
      $('#liveDot').classList.add('off');
    }
  }

  /* ==================================================================
     SUBMISSION PHOTOS
     ================================================================== */
  const PHOTO_CACHE = new Map();
  const PHOTO_KINDS = ['water', 'road', 'farm', 'power', 'shelter', 'school', 'health', 'worship', 'market', 'sanitation', 'waste'];

  function photoKind(sub) {
    const k = sub.primaryCategory || (sub.categories && sub.categories[0]) || 'shelter';
    return PHOTO_KINDS.indexOf(k) !== -1 ? k : 'shelter';
  }
  function photoSrc(sub, w, h) {
    if (sub.photo && sub.photo.src) return sub.photo.src;
    const key = sub.id + '|' + w + 'x' + h;
    if (PHOTO_CACHE.has(key)) return PHOTO_CACHE.get(key);
    let src = '';
    try {
      if (window.VillagePhoto && window.VillagePhoto.render) {
        src = window.VillagePhoto.render(photoKind(sub), sub.id, {
          w: w, h: h, q: 0.8,
          dark: !!(sub.audit && sub.audit.brightness && sub.audit.brightness < 25)
        });
      }
    } catch (e) { src = ''; }
    PHOTO_CACHE.set(key, src);
    return src;
  }

  /* ==================================================================
     DRAWER
     ================================================================== */
  const FLAG_REASONS = [
    'I am not sure this asset is real',
    'Possible duplicate submission',
    'Category does not match the photo',
    'Location could not be verified',
    'Privacy concern needs a second opinion',
    'Suspected staged or downloaded photo',
    'Other — explain in the note'
  ];

  function kv(k, v) {
    return '<div class="kv"><span class="kv__k">' + esc(k) + '</span><span class="kv__v">' + v + '</span></div>';
  }
  function auditRow(label, value) {
    if (value == null || value === '' || !Number.isFinite(Number(value))) return kv(label, 'Check unavailable');
    const n = Math.max(0, Math.min(100, Number(value)));
    return '<div class="audit-row">' +
      '<div class="audit-row__top"><span>' + esc(label) + '</span><strong class="num">' + n + '</strong></div>' +
      '<div class="meter"><div class="meter__fill" style="width:' + n + '%"></div></div>' +
      '</div>';
  }
  function privacyLine(privacy) {
    const issues = [];
    if (privacy.people) issues.push('people visible');
    if (privacy.private) issues.push('private interior');
    if (privacy.sign) issues.push('nameplate / sign');
    return issues.length ? issues.join(', ') : 'No concerns recorded. Verify the photo.';
  }
  function gpsLine(sub) {
    const g = sub.gps || {};
    if (g.lat == null || g.lng == null) return 'not recorded';
    const source = g.source === 'exif' ? 'from the photo' : g.source === 'device' ? 'from the phone' : 'unverified';
    return Number(g.lat).toFixed(5) + ', ' + Number(g.lng).toFixed(5) +
      ' &plusmn;' + esc(g.acc == null ? '?' : g.acc) + 'm &middot; ' + esc(source);
  }
  function assignedLine(sub) {
    const names = (sub.assignedTo || []).map(function (id) {
      return reviewerName(id) + (id === state.me ? ' (you)' : '');
    });
    return names.length ? names.join(', ') : 'no reviewers assigned';
  }

  function statusNotice(sub) {
    if (sub.status === 'flagged') {
      return '<div class="notice notice--info">' + svgIcon('shield') +
        '<span><span class="notice__title">Flagged for a second opinion</span>' +
        esc(sub.flagReason || 'No reason recorded') + ' &middot; flagged by ' + esc(reviewerName(sub.flaggedBy)) +
        '<br/><span class="meta">Assigned to ' + esc(assignedLine(sub)) + '</span></span></div>';
    }
    if (sub.status === 'rejected') {
      return '<div class="notice notice--danger">' + svgIcon('close') +
        '<span><span class="notice__title">Rejected</span>' + esc(sub.rejectReason || 'No reason recorded') +
        (sub.rejectNote ? '<br/><span class="meta">' + esc(sub.rejectNote) + '</span>' : '') + '</span></div>';
    }
    if (sub.status === 'approved') {
      return '<div class="notice notice--brand">' + svgIcon('checkCircle') +
        '<span><span class="notice__title">Approved</span>' +
        'Added to the public asset dataset &middot; ' + esc(fmtDateTime(sub.reviewedAt)) + '</span></div>';
    }
    if (sub.status === 'queued') {
      return '<div class="notice notice--info">' + svgIcon('clock') +
        '<span><span class="notice__title">Not submitted yet</span>' +
        'This photo is still waiting to sync from the contributor\u2019s phone. It cannot be reviewed until it is submitted.</span></div>';
    }
    if (isOverdue(sub)) {
      return '<div class="notice notice--warn">' + svgIcon('alert') +
        '<span><span class="notice__title">Review overdue</span>' +
        'This submission has been waiting longer than the ' + state.overdueDays + '-day target. Please review it today.</span></div>';
    }
    return '<div class="notice notice--info">' + svgIcon('info') +
      (isAssignedToMe(sub)
        ? '<span><span class="notice__title">Assigned to you</span>This submission is in your review queue.</span>'
        : '<span><span class="notice__title">Waiting in the general pool</span>Any reviewer can pick this up.</span>') + '</div>';
  }

  function baseBadgeHtml(sub) {
    const bc = baseCheck(sub);
    if (bc.status === 'ok') return '<span class="badge badge--success">Matched &middot; ' + bc.km.toFixed(1) + ' km</span>';
    if (bc.status === 'outside') return '<span class="badge badge--warn">Outside &middot; ' + bc.km.toFixed(1) + ' km</span>';
    return '<span class="badge badge--warn">' + ((sub.gps && sub.gps.lat != null) ? 'Not mapped' : 'No GPS') + '</span>';
  }
  function baseNotice(sub) {
    const bc = baseCheck(sub);
    if (bc.status === 'ok') return '';
    return '<div class="notice notice--warn">' + svgIcon('mapPin') +
      '<span><span class="notice__title">' + esc(bc.title) + '</span>' + esc(bc.text) + '</span></div>';
  }

  function evidenceGuide(id, label) {
    return '<br><button class="btn btn--quiet btn--sm" type="button" data-evidence-guide="' + id + '">' + label + '</button>';
  }

  function duplicateEvidence(sub) {
    const audit = sub.audit || {};
    if (!audit.duplicateOf) return audit.duplicateStatus === 'clear' ? 'No match found' : 'Check unavailable';
    const match = state.submissions.find(function (candidate) { return candidate.id === audit.duplicateOf && candidate.id !== sub.id; });
    return '<span><strong>Possible match &middot; #' + esc(audit.duplicateOf) + '</strong>' +
      (match ? '<br><button class="btn btn--ghost btn--sm" id="compareDuplicate" type="button">Compare photos</button>'
        : '<br>Earlier submission unavailable') + '</span>';
  }

  function openDuplicateComparison(sub) {
    const match = state.submissions.find(function (candidate) { return candidate.id === sub.audit.duplicateOf; });
    if (!match) return;
    const photos = [sub, match].map(function (item, index) {
      return '<figure><figcaption><strong>' + (index ? 'Possible match' : 'Current submission') +
        '</strong><span class="mono">#' + esc(item.id) + '</span></figcaption><img src="' + esc(photoSrc(item, 1000, 750)) + '" alt="' +
        esc(item.assetName || item.title || 'Submission photo') + '"></figure>';
    }).join('');
    openModal('Compare possible duplicate', '<div class="duplicate-photos">' + photos + '</div>',
      '<button class="btn btn--ghost" id="comparisonDone" type="button">Back to review</button>', true);
    $('#comparisonDone').addEventListener('click', closeModal);
    $('#comparisonDone').focus();
  }

  function renderDrawer() {
    const sub = state.submissions.find(function (s) { return s.id === state.selectedId; });
    if (!sub) { closeDrawer(); return; }

    $('#drawerTitle').textContent = sub.assetName || sub.title || 'Untitled asset';
    $('#drawerSub').textContent = '#' + sub.id + ' \u00B7 ' + catLabel(sub);

    const place = [
      sub.location && sub.location.village,
      sub.location && sub.location.taluka,
      sub.location && sub.location.district
    ].filter(Boolean).join(', ') || '\u2014';

    const history = (sub.decisionLog || []).slice().reverse().map(function (log) {
      const action = log.action === 'approved' ? 'Approved'
        : log.action === 'rejected' ? 'Rejected'
        : log.action === 'flagged' ? 'Flagged'
        : log.action === 'resubmitted' ? 'Resubmitted' : (log.action || 'Action');
      const who = log.by === 'contributor' ? 'Contributor' : reviewerName(log.by);
      return '<div class="history__item"><span class="history__dot history__dot--' + esc(log.action) + '"></span>' +
        '<div><strong>' + esc(action) + '</strong><span class="meta"> ' + esc(who) + ' &middot; ' + esc(fmtDateTime(log.at)) + '</span>' +
        (log.reason ? '<div class="meta">' + esc(log.reason) + '</div>' : '') +
        (log.note ? '<div class="meta">' + esc(log.note) + '</div>' : '') + '</div></div>';
    }).join('');

    const bc = baseCheck(sub);
    const outside = bc.status !== 'ok';

    const body = '' +
      '<div class="review-grid">' +

        '<div class="review-photo">' +
          '<figure class="photo-frame' + (outside ? ' is-outside' : '') + '">' +
            '<button type="button" class="photo-frame__mat" id="drawerPhoto" aria-label="Enlarge submission photo">' +
              '<img class="photo-frame__img" src="' + esc(photoSrc(sub, 1100, 825)) + '" alt="Submission photo" />' +
            '</button>' +
            '<figcaption class="photo-frame__foot">' +
              '<span class="photo-frame__gps">' + svgIcon('mapPin') + '<span>' + gpsLine(sub) + '</span></span>' +
              baseBadgeHtml(sub) +
            '</figcaption>' +
          '</figure>' +
          baseNotice(sub) +
          statusNotice(sub) +
        '</div>' +

        '<aside class="review-side">' +
          '<div class="review-main">' +
          '<section class="evidence" aria-label="Decision evidence">' +
            '<h3 class="section-title">Decision evidence</h3>' +
            kv('Declared location', esc(place)) +
            kv('Photo GPS', gpsLine(sub)) +
            kv('Location check', baseBadgeHtml(sub) + (outside ? evidenceGuide('location', 'Location criteria') : '')) +
            kv('Duplicate check', duplicateEvidence(sub) + (sub.audit && sub.audit.duplicateOf ? evidenceGuide('duplicate', 'Duplicate criteria') : '')) +
            kv('Privacy', (sub.privacy ? esc(privacyLine(sub.privacy)) : 'Check unavailable. Verify the photo.') + evidenceGuide('privacy', 'Privacy criteria')) +
            '<button class="btn btn--ghost btn--sm" id="drawerHelpChecklist" type="button">' +
              svgIcon('checkSquare') + 'View checklist and examples</button>' +
          '</section>' +
          '<div class="dsec">' +
            '<div class="dsec__title">Submission</div>' +
            kv('Submission ID', '<span class="mono">' + esc(sub.id) + '</span>') +
            kv('Category', esc(catLabel(sub))) +
            kv('Submitted', esc(fmtDateTime(sub.createdAt))) +
            kv(isPending(sub) ? 'Waiting' : 'Age', esc(ageLabel(sub.createdAt)) + (isOverdue(sub) ? ' <span class="badge badge--warn">Overdue</span>' : '')) +
            kv('Condition', esc(sub.condition || sub.year || 'not stated')) +
            kv('Description', esc(sub.description || 'No description provided')) +
          '</div>' +

          '<div class="dsec">' +
            '<div class="dsec__title">Photo quality measurements</div>' +
            auditRow('Brightness', sub.audit && sub.audit.brightness) +
            auditRow('Contrast', sub.audit && sub.audit.contrast) +
            auditRow('Sharpness', sub.audit && sub.audit.sharpness) +
          '</div>' +
          '</div>' +
          (history ? '<div class="dsec"><div class="dsec__title">Decision history</div><div class="history">' + history + '</div></div>' : '') +
        '</aside>' +

      '</div>';

    $('#drawerBody').innerHTML = body;

    if (canReview(sub)) {
      $('#drawerFoot').innerHTML = '<div class="dec-actions">' +
        '<button class="btn btn--ghost" data-dec="approve" type="button">' + svgIcon('check') + 'Approve</button>' +
        '<button class="btn btn--ghost" data-dec="reject" type="button">' + svgIcon('close') + 'Reject</button>' +
        '<button class="btn btn--quiet" data-dec="flag" type="button">' + svgIcon('shield') + 'Request second review</button>' +
        '</div>';
    } else {
      $('#drawerFoot').innerHTML = '<button class="btn btn--ghost btn--block" id="drawerDone" type="button">Close</button>';
    }

    $$('[data-dec]', $('#drawerFoot')).forEach(function (b) {
      b.addEventListener('click', function () { openDecision(b.dataset.dec); });
    });
    const done = $('#drawerDone');
    if (done) done.addEventListener('click', closeDrawer);
    const help = $('#drawerHelpChecklist');
    if (help) help.addEventListener('click', openHelpChecklist);
    $$('[data-evidence-guide]', $('#drawerBody')).forEach(function (button) {
      button.addEventListener('click', function () { openChecklistDetail(button.dataset.evidenceGuide); });
    });
    const compare = $('#compareDuplicate');
    if (compare) compare.addEventListener('click', function () { openDuplicateComparison(sub); });
    const drawerPhoto = $('#drawerPhoto');
    if (drawerPhoto) {
      drawerPhoto.addEventListener('click', function () { openPhotoModal(sub); });
    }
  }

  function openPhotoModal(sub) {
    const bc = baseCheck(sub);
    const outside = bc.status !== 'ok';
    const body = '<div class="photo-modal">' +
      '<div class="photo-modal__frame">' +
        '<img src="' + photoSrc(sub, 1400, 1050) + '" alt="Submission photo, full size" />' +
      '</div>' +
      '<div class="photo-modal__meta' + (outside ? ' is-outside' : '') + '">' +
        '<span>' + svgIcon('mapPin') + ' ' +
          esc((sub.location && sub.location.village) || 'Unknown village') + ' &middot; ' + gpsLine(sub) + '</span>' +
        baseBadgeHtml(sub) +
      '</div>' +
      (outside ? '<div class="notice notice--warn">' + svgIcon('mapPin') +
        '<span><span class="notice__title">' + esc(bc.title) + '</span>' + esc(bc.text) + '</span></div>' : '') +
      '</div>';
    openModal(sub.assetName || sub.title || 'Submission photo', body,
      '<button class="btn btn--ghost" type="button" id="photoClose">Close</button>');
    $('#photoClose').addEventListener('click', closeModal);
  }

  function openDrawer(id) {
    state.selectedId = id;
    renderDrawer();
    $('#drawerBody').scrollTop = 0;
    $('#drawer').classList.add('is-open');
    $('#drawerBackdrop').classList.add('is-open');
    $('#drawer').setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    $('#drawerClose').focus();
  }
  function closeDrawer() {
    state.selectedId = null;
    $('#drawer').classList.remove('is-open');
    $('#drawerBackdrop').classList.remove('is-open');
    $('#drawer').setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  /* ==================================================================
     DECISIONS
     ================================================================== */
  function openDecision(action) {
    const sub = state.submissions.find(function (s) { return s.id === state.selectedId; });
    if (!sub) return;

    if (action === 'approve') {
      const bc = baseCheck(sub);
      const outside = bc.status !== 'ok';
      openModal('Approve submission',
        (outside ? '<div class="notice notice--warn">' + svgIcon('mapPin') +
          '<span><span class="notice__title">' + esc(bc.title) + '</span>' + esc(bc.text) +
          ' Record why you are approving it anyway.</span></div>' : '') +
        '<div class="notice notice--brand">' + svgIcon('checkCircle') +
          '<span><span class="notice__title">This approves the photo</span>' +
          'It becomes part of the public asset dataset and is removed from every review queue.</span></div>' +
        '<div class="field"><label class="label" for="decNote">Reviewer note ' +
          (outside ? '<span class="label__req">required</span>' : '<span class="meta">(optional)</span>') + '</label>' +
          '<textarea class="textarea" id="decNote" placeholder="' +
          (outside ? 'Why is this photo still valid despite the location mismatch?' : 'Anything the contributor should know?') +
          '"></textarea></div>',
        '<button class="btn btn--ghost" type="button" id="decCancel">Cancel</button>' +
        '<button class="btn" type="button" id="decConfirm" data-action="approve">' + svgIcon('check') + 'Approve submission</button>');
      state.pendingOutside = outside;
    }

    if (action === 'reject') {
      openModal('Reject submission',
        '<div class="notice notice--danger">' + svgIcon('alert') +
          '<span><span class="notice__title">A reason is required</span>' +
          'The contributor sees this reason and can resubmit a corrected photo.</span></div>' +
        '<div class="field"><label class="label" for="decReason">Reason <span class="label__req">required</span></label>' +
          '<select class="select" id="decReason"><option value="">Choose a reason…</option>' +
          REJECT_REASONS.map(function (r) { return '<option value="' + esc(r) + '">' + esc(r) + '</option>'; }).join('') +
          '</select></div>' +
        '<div class="field"><label class="label" for="decNote">Note to contributor <span class="meta">(optional)</span></label>' +
          '<textarea class="textarea" id="decNote" placeholder="What should they fix before resubmitting?"></textarea></div>',
        '<button class="btn btn--ghost" type="button" id="decCancel">Cancel</button>' +
        '<button class="btn btn--danger" type="button" id="decConfirm" data-action="reject">Reject submission</button>');
    }

    if (action === 'flag') {
      openModal('Request second review',
        '<div class="notice notice--info">' + svgIcon('shield') +
          '<span><span class="notice__title">A reason is required</span>' +
          'This leaves your queue and is assigned to <strong>3 other reviewers</strong> chosen automatically.</span></div>' +
        '<div class="field"><label class="label" for="decReason">Reason <span class="label__req">required</span></label>' +
          '<select class="select" id="decReason"><option value="">Choose a reason…</option>' +
          FLAG_REASONS.map(function (r) { return '<option value="' + esc(r) + '">' + esc(r) + '</option>'; }).join('') +
          '</select></div>' +
        '<div class="field"><label class="label" for="decNote">Context for the reviewers <span class="meta">(optional)</span></label>' +
          '<textarea class="textarea" id="decNote" placeholder="What makes this unclear?"></textarea></div>' +
        '<div class="field"><label class="label">Assigned after flagging</label>' +
          '<div class="hint">' + svgIcon('info') + '<span>The next 3 reviewers other than you are selected at random, and this submission disappears from your queue.</span></div></div>',
        '<button class="btn btn--ghost" type="button" id="decCancel">Cancel</button>' +
        '<button class="btn btn--warn" type="button" id="decConfirm" data-action="flag">Flag &amp; reassign</button>');
    }

    const cancel = $('#decCancel');
    if (cancel) cancel.addEventListener('click', closeModal);
    const confirm = $('#decConfirm');
    if (confirm) {
      const canContinue = state.page === 'dashboard';
      $('#decReason, #decNote').focus();
      confirm.textContent = canContinue ? 'Save and return to queue' : 'Save decision';
      const next = confirm.cloneNode(false);
      next.id = 'decNext';
      next.textContent = 'Save and open next';
      if (canContinue) confirm.after(next);
      function submit(openNext) {
        const reasonEl = $('#decReason');
        const noteEl = $('#decNote');
        const reason = reasonEl ? reasonEl.value : '';
        const note = noteEl ? noteEl.value.trim() : '';
        if (action !== 'approve' && !reason) {
          toast('Choose a reason first');
          if (reasonEl) reasonEl.focus();
          return;
        }
        if (action === 'approve' && state.pendingOutside && !note) {
          toast('Add a note explaining the location mismatch');
          if (noteEl) noteEl.focus();
          return;
        }
        sendDecision(action, reason, note, openNext);
      }
      confirm.addEventListener('click', function () { submit(false); });
      next.addEventListener('click', function () { submit(true); });
    }
  }

  function sendDecision(action, reason, note, openNext) {
    const id = state.selectedId;
    if (!id || state.savingDecision) return;
    state.savingDecision = true;
    const ordered = openNext ? visibleRows().filter(canReview).map(function (sub) { return sub.id; }) : [];
    const later = ordered.slice(ordered.indexOf(id) + 1).filter(function (candidate) { return candidate !== id; });
    const buttons = $$('#modal button');
    buttons.forEach(function (button) { button.disabled = true; });

    return api('/api/submissions/' + encodeURIComponent(id) + '/decision', {
      method: 'POST',
      body: JSON.stringify({ action: action, reviewerId: state.me, reason: reason || '', note: note || '' })
    }).then(function () {
      state.savingDecision = false;
      closeModal();
      closeDrawer();
      const message = action === 'approve' ? 'Approved and added to the public dataset'
        : action === 'reject' ? 'Rejected. Contributor notified.' : 'Assigned to 3 other reviewers';
      toast(message);
      state.history.loaded = false;
      if (state.page === 'history') loadHistory();
      if (action === 'approve') loadWallet();
      return loadSubmissions(false).then(function (loaded) {
        if (!loaded || state.page !== 'dashboard' || state.selectedId) return;
        const rows = visibleRows().filter(canReview);
        const next = later.find(function (candidate) { return rows.some(function (sub) { return sub.id === candidate; }); });
        if (openNext && next) openDrawer(next);
        else {
          $('#searchInput').focus();
          if (openNext) toast(message + '. No more submissions after this one in the current view.');
        }
      });
    }, function (err) {
      toast(err.message);
      state.savingDecision = false;
      buttons.forEach(function (button) { button.disabled = false; });
    });
  }

  /* ==================================================================
     HELP CHECKLIST (reference)
     ================================================================== */
  function renderChecklist() {
    const grid = $('#checklistGrid');
    if (!grid) return;
    grid.innerHTML = CHECKLIST_DATA.map(function (c, i) {
      const points = (c.lookFor || []).slice(0, 2).map(function (p) {
        return '<li>' + esc(p) + '</li>';
      }).join('');
      return '<div class="chk-card">' +
        '<div class="chk-label">' +
          '<span class="chk-box chk-box--num">' + String(i + 1).padStart(2, '0') + '</span>' +
          '<div class="chk-body">' +
            '<span class="chk-title"><strong>' + esc(c.title) + '</strong></span>' +
            '<span>' + esc(c.desc) + '</span>' +
            '<ul class="chk-points">' + points + '</ul>' +
          '</div>' +
        '</div>' +
        '<button class="chk-more" type="button" data-detail="' + esc(c.id) + '">' +
          svgIcon('bookOpen') + 'Examples &amp; criteria</button>' +
      '</div>';
    }).join('');

    $$('[data-detail]', grid).forEach(function (b) {
      b.addEventListener('click', function () { openChecklistDetail(b.dataset.detail); });
    });
  }

  function openHelpChecklist() {
    const body = '<p class="ex-lead">Everything you need to judge a submission. This is a reference — nothing needs ticking. Open any item for example photos and rejection criteria.</p>' +
      '<div class="help-list">' + CHECKLIST_DATA.map(function (c, i) {
        return '<button class="help-row" type="button" data-help-detail="' + esc(c.id) + '">' +
          '<span class="help-row__num">' + String(i + 1).padStart(2, '0') + '</span>' +
          '<span class="help-row__body"><strong>' + esc(c.title) + '</strong><span>' + esc(c.desc) + '</span></span>' +
          svgIcon('chevronRight') +
        '</button>';
      }).join('') + '</div>';

    openModal('Help checklist',
      body,
      '<button class="btn btn--ghost" type="button" id="helpClose">Close</button>' +
      '<button class="btn" type="button" id="helpFull">' + svgIcon('checkSquare') + 'Open full checklist</button>');

    $('#helpClose').addEventListener('click', closeModal);
    $('#helpFull').addEventListener('click', function () { closeModal(); closeDrawer(); go('checklist'); });
    $$('[data-help-detail]').forEach(function (b) {
      b.addEventListener('click', function () { openChecklistDetail(b.dataset.helpDetail); });
    });
  }

  /* ==================================================================
     CHECKLIST DETAIL + EXAMPLES
     ================================================================== */
  const EXAMPLE_CACHE = new Map();

  function exampleImage(check, ex, index) {
    if (ex.img) return ex.img;
    const kind = ex.kind || check.kind || 'shelter';
    const seed = ex.seed || ((check.seed || check.id) + '-' + index);
    const key = kind + '|' + seed + '|' + JSON.stringify(ex.opts || {});
    if (EXAMPLE_CACHE.has(key)) return EXAMPLE_CACHE.get(key);
    let src = '';
    try {
      if (window.VillagePhoto && window.VillagePhoto.render) {
        src = window.VillagePhoto.render(kind, seed, Object.assign({ w: 520, h: 390, q: 0.82 }, ex.opts || {}));
      }
    } catch (e) { src = ''; }
    EXAMPLE_CACHE.set(key, src);
    return src;
  }

  function baseMapSvg(which) {
    const outside = which === 'outside';
    const px = outside ? 258 : 196;
    const py = outside ? 48 : 112;
    return '<svg viewBox="0 0 320 200" role="img" aria-label="' + (outside ? 'Outside' : 'Inside') + ' base station">' +
      '<rect width="320" height="200" fill="var(--surface-3)"/>' +
      '<path d="M0 58h320M0 142h320M70 0v200M250 0v200" stroke="var(--line)" stroke-width="1"/>' +
      '<circle cx="160" cy="100" r="64" fill="rgba(35,100,160,.12)" stroke="var(--brand)" stroke-width="1.5" stroke-dasharray="5 4"/>' +
      '<circle cx="160" cy="100" r="4" fill="var(--brand)"/>' +
      '<text x="160" y="121" text-anchor="middle" font-size="9" font-weight="700" fill="var(--text-3)">' + BASE_RADIUS_KM + ' km base</text>' +
      (outside ? '<line x1="160" y1="100" x2="' + px + '" y2="' + py + '" stroke="var(--danger)" stroke-width="1.5" stroke-dasharray="4 3"/>' : '') +
      '<circle cx="' + px + '" cy="' + py + '" r="7" fill="' + (outside ? 'var(--danger)' : 'var(--brand)') + '" stroke="#fff" stroke-width="2"/>' +
      '<text x="' + (outside ? px - 10 : px) + '" y="' + (outside ? py - 12 : py - 13) + '" text-anchor="middle" font-size="9" font-weight="700" fill="var(--text-2)">photo</text>' +
      '</svg>';
  }

  function openChecklistDetail(id) {
    const check = CHECKLIST_DATA.find(function (c) { return c.id === id; });
    if (!check) return;

    const examples = check.examples || [];
    const exHtml = examples.length ? '<div class="ex-grid">' + examples.map(function (ex, i) {
      const visual = ex.map
        ? '<div class="ex-map">' + baseMapSvg(ex.map) + '</div>'
        : '<img src="' + exampleImage(check, ex, i) + '" alt="' + esc(ex.label) + ' example" loading="lazy"/>';
      const tag = ex.tag
        ? '<span class="ex-tagimg ex-tagimg--' + esc(ex.tagTone || 'good') + '">' + esc(ex.tag) + '</span>'
        : '';
      return '<figure class="ex-fig' + (ex.tone === 'bad' ? ' is-bad' : '') + '">' + tag + visual +
        '<figcaption><span class="ex-tag ex-tag--' + (ex.tone === 'bad' ? 'bad' : 'good') + '">' +
        esc(ex.label) + '</span>' + esc(ex.caption) + '</figcaption></figure>';
    }).join('') + '</div>' : '';

    const body = '<p class="ex-lead">' + esc(check.detail) + '</p>' +
      exHtml +
      '<div class="chk-cols">' +
        '<div><h4>Look for</h4><ul class="bullet bullet--good">' +
          check.lookFor.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></div>' +
        '<div><h4>Reject or flag if</h4><ul class="bullet bullet--bad">' +
          check.rejectIf.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></div>' +
      '</div>' +
      '<div class="notice notice--info">' + svgIcon('info') +
        '<span>Use this as a reference while you judge a photo. It is also available inside every submission via <strong>View checklist and examples</strong>.</span></div>';

    openModal(check.title, body,
      '<button class="btn btn--ghost" type="button" id="chkClose">Close</button>', true);

    $('#chkClose').addEventListener('click', closeModal);
  }

  /* ==================================================================
     SETTINGS
     ================================================================== */
  function renderSettings() {
    $('#apiBase').value = localStorage.getItem('rp.apiBase') || API_BASE;
    $('#realtimeToggle').checked = localStorage.getItem('rp.realtime') !== 'false';
    $('#themeToggle').checked = currentTheme() === 'dark';
    $('#compactToggle').checked = !!state.compact;
    $('#defaultFilter').value = savedQueueFilter();
    $('#overdueDays').value = String(state.overdueDays);
  }

  function saveSettings() {
    const newBase = $('#apiBase').value.trim().replace(/\/+$/, '');
    const oldBase = localStorage.getItem('rp.apiBase') || API_BASE;
    localStorage.setItem('rp.apiBase', newBase);
    localStorage.setItem('rp.realtime', $('#realtimeToggle').checked ? 'true' : 'false');
    localStorage.setItem('rp.compact', $('#compactToggle').checked ? 'true' : 'false');
    localStorage.setItem('rp.defaultFilter', $('#defaultFilter').value);
    localStorage.setItem('rp.overdueDays', $('#overdueDays').value);

    state.overdueDays = Number($('#overdueDays').value) || 3;
    state.compact = $('#compactToggle').checked;

    if ($('#realtimeToggle').checked) connectSSE();
    else if (state.es) { state.es.close(); state.es = null; $('#liveText').textContent = 'Paused'; $('#liveDot').classList.add('off'); }

    renderDashboard();
    toast('Settings saved');
    if (newBase && newBase !== oldBase) {
      toast('API base changed — reloading…');
      setTimeout(function () { location.reload(); }, 1200);
    }
  }

  /* ==================================================================
     PROFILE + EARNINGS
     ================================================================== */
  function loadWallet() {
    const reviewerId = state.me;
    return api('/api/wallet?reviewerId=' + encodeURIComponent(reviewerId))
      .then(function (data) {
        if (!state.loggedIn || state.me !== reviewerId) return;
        state.wallet = data;
        renderWallet();
        if (state.page === 'profile') renderProfile();
      })
      .catch(function () { /* the profile falls back to local counts */ });
  }

  function pendingTransfer() {
    const list = (state.wallet && state.wallet.transfers) || [];
    return list.find(function (t) {
      return t.status === 'processing' && Number(t.eta) > Date.now();
    }) || null;
  }

  function renderWallet() {
    const card = $('#earningsCard');
    if (!card) return;
    const w = state.wallet;
    if (!w) {
      card.innerHTML = '<div class="earnings-card__intro"><span class="eyebrow">Reviewer earnings</span><strong>' + inr(REVIEW_FEE) + ' per approved review</strong></div>' +
        '<div class="earnings-stats"><div class="earn"><span>Loading…</span><strong class="num">—</strong></div></div>';
      return;
    }
    const pending = pendingTransfer();
    const payoutReady = !me().local;
    card.innerHTML =
      '<div class="earnings-card__intro">' +
        '<span class="eyebrow">Reviewer earnings</span>' +
        '<strong>' + inr(w.rate) + ' per approved review</strong>' +
        '<span class="meta">' + w.approved.toLocaleString('en-IN') + ' approved reviews on record</span>' +
      '</div>' +
      '<div class="earnings-stats">' +
        '<div class="earn"><span>Total earned</span><strong class="num">' + inr(w.totalEarned) + '</strong><span class="meta">lifetime</span></div>' +
        '<div class="earn"><span>Withdrawn amount</span><strong class="num">' + inr(w.withdrawn) + '</strong><span class="meta">sent to bank</span></div>' +
        '<div class="earn earn--balance"><span>Balance</span><strong class="num">' + inr(w.balance) + '</strong><span class="meta">' + (payoutReady ? 'Ready to transfer' : 'Demo profile') + '</span></div>' +
      '</div>' +
      (payoutReady ? '<div class="earnings-action">' +
        '<button class="btn" type="button" id="transferBtn"' + (w.balance <= 0 || pending ? ' disabled' : '') + '>' +
          svgIcon('send') + (pending ? 'Transfer processing' : 'Transfer to bank') + '</button>' +
        '<span class="meta">' + (pending
          ? inr(pending.amount) + ' reaches your bank by ' + esc(fmtDay(pending.eta)) + '.'
          : 'Balance reaches your bank within 24 hours.') + '</span>' +
      '</div>' : '') +
      '<div class="earnings-note">' + (!payoutReady ? 'Bank transfers are unavailable for browser-local demo profiles.' : pending
        ? '<strong>Transfer in progress.</strong> You can keep reviewing while it clears.'
        : '<strong>No transfer fee.</strong> Withdrawals go to your registered bank account.') + '</div>';
    const btn = $('#transferBtn');
    if (btn) btn.addEventListener('click', requestTransfer);
  }

  /* ==================================================================
     TOAST / MODAL
     ================================================================== */
  function requestTransfer() {
    if (me().local) { toast('Bank transfers are unavailable for this demo profile.'); return; }
    const w = state.wallet;
    if (!w || w.balance <= 0) { toast('There is no balance to transfer yet'); return; }
    if (pendingTransfer()) { toast('A transfer is already processing'); return; }
    openModal('Transfer balance to bank',
      '<div class="notice notice--info">' + svgIcon('send') +
        '<span><span class="notice__title">' + inr(w.balance) + ' will be transferred</span>' +
        'The money reaches your registered bank account within 24 hours. You can keep reviewing while it processes.</span></div>' +
      '<div class="dsec">' +
        kv('Amount', '<strong>' + inr(w.balance) + '</strong>') +
        kv('Transfer to', esc((PROFILE_DETAILS[state.me] || {}).bank || 'Registered bank account')) +
        kv('Expected', 'Within 24 hours of confirming') +
      '</div>',
      '<button class="btn btn--ghost" type="button" id="transferCancel">Cancel</button>' +
      '<button class="btn" type="button" id="transferConfirm">' + svgIcon('check') + 'Confirm transfer</button>');
    $('#transferCancel').addEventListener('click', closeModal);
    $('#transferConfirm').addEventListener('click', function () {
      const btn = $('#transferConfirm');
      btn.disabled = true;
      btn.textContent = 'Requesting…';
      api('/api/wallet/transfer', {
        method: 'POST',
        body: JSON.stringify({ reviewerId: state.me })
      }).then(function (res) {
        closeModal();
        state.wallet = res.wallet;
        renderWallet();
        renderProfile();
        toast(inr(res.transfer.amount) + ' transfer requested — reaches your bank within 24 hours');
      }).catch(function (err) {
        toast(err.message);
        btn.disabled = false;
        btn.textContent = 'Try again';
      });
    });
  }

  function decisionsBy(reviewerId) {
    const out = { approved: 0, rejected: 0, flagged: 0 };
    state.submissions.forEach(function (s) {
      (s.decisionLog || []).forEach(function (log) {
        if (log.by !== reviewerId) return;
        if (out[log.action] != null) out[log.action] += 1;
      });
    });
    return out;
  }
  function renderProfile() {
    const r = me();
    const d = r.local ? r : PROFILE_DETAILS[r.id] || {
      city: 'Pune, Maharashtra', languages: 'English, Hindi, Marathi',
      expertise: 'General assets', pan: '—', bank: '—', since: '2026', upi: '—'
    };
    const perf = decisionsBy(r.id);
    const monthNow = new Date();
    let monthEarned = 0;
    let totalEarned = 0;
    state.submissions.forEach(function (s) {
      if (s.status !== 'approved') return;
      const mineLog = (s.decisionLog || []).filter(function (l) { return l.by === r.id && l.action === 'approved'; })[0];
      if (!mineLog) return;
      const amount = Number((s.payout && s.payout.amount) || REVIEW_FEE);
      totalEarned += amount;
      const at = new Date(mineLog.at || s.reviewedAt || 0);
      if (at.getMonth() === monthNow.getMonth() && at.getFullYear() === monthNow.getFullYear()) {
        monthEarned += amount;
      }
    });

    $('#profAvatar').textContent = initials(r.name);
    $('#profName').textContent = r.name;
    $('#profRole').textContent = roleLabel(r.role);
    $('#profStatus').textContent = r.local ? 'Demo profile' : 'Active reviewer';
    $('#profSince').textContent = 'Member since ' + (r.local ? new Date(r.createdAt).getFullYear() : d.since);
    $('#profFullName').textContent = r.name;
    $('#profEmail').textContent = r.local ? r.email : r.id.replace(/^rev-/, '') + '@joshtalk.ai';
    $('#profPhone').textContent = r.local ? 'Not provided' : '+91 98200 11223';
    $('#profCity').textContent = d.city;
    $('#profBase').textContent = d.base || 'Pune Rural \u00B7 ' + BASE_RADIUS_KM + ' km radius';
    $('#profLanguages').textContent = d.languages;
    $('#profExpertise').textContent = d.expertise;
    $('#profEarned').textContent = inr(totalEarned);
    $('#profMonthEarned').textContent = inr(monthEarned);
    const w = state.wallet || { totalEarned: totalEarned, withdrawn: 0, balance: totalEarned };
    $('#profWithdrawn').textContent = inr(w.withdrawn);
    $('#profBalance').textContent = inr(w.balance);
    $('#profUpi').textContent = d.upi || '—';
    $('#profBank').textContent = d.bank || '—';
    $('#profPan').textContent = d.pan || '—';
    $('#profPayout').innerHTML = r.local ? '<span class="badge badge--muted">Demo payouts only</span>' : pendingTransfer()
      ? '<span class="badge badge--warn">Transfer processing</span>'
      : '<span class="badge badge--brand">Verified · ' + inr(REVIEW_FEE) + ' per approval</span>';
    const profBtn = $('#profTransfer');
    if (profBtn) {
      $('#profilePayoutHint').textContent = r.local ? 'Bank transfers are unavailable for browser-local demo profiles.' : 'Balance reaches your registered bank account within 24 hours.';
      profBtn.hidden = !!r.local;
      profBtn.disabled = !w.balance || !!pendingTransfer();
      profBtn.innerHTML = svgIcon('send') + (pendingTransfer() ? 'Transfer processing' : 'Transfer to bank');
    }

    $('#perfApproved').textContent = perf.approved;
    $('#perfRejected').textContent = perf.rejected;
    $('#perfFlagged').textContent = perf.flagged;
  }

  /* ==================================================================
     REVIEW HISTORY
     ================================================================== */
  const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];
  const HISTORY_RANGES = [
    { id: '7d', label: 'Last 7 days', days: 7 },
    { id: '30d', label: 'Last 30 days', days: 30 },
    { id: '90d', label: 'Last 90 days', days: 90 },
    { id: 'month', label: 'This month' },
    { id: 'year', label: 'This year' },
    { id: 'all', label: 'All time' }
  ];

  function pad2(n) { return String(n).padStart(2, '0'); }
  function isoDate(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function fmtDay(ts) {
    if (!ts) return '\u2014';
    return new Date(ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  function fmtTime(ts) {
    if (!ts) return '';
    return new Date(ts).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
  }

  function histParams() {
    const h = state.history;
    const p = new URLSearchParams();
    p.set('reviewerId', state.me);
    if (h.year) p.set('year', h.year);
    if (h.month) p.set('month', h.month);
    if (h.date) p.set('date', h.date);
    if (h.from) p.set('from', h.from);
    if (h.to) p.set('to', h.to);
    if (h.status) p.set('status', h.status);
    if (h.q) p.set('q', h.q);
    p.set('page', String(h.page));
    p.set('pageSize', String(h.pageSize));
    return p;
  }

  function loadHistory() {
    const h = state.history;
    const req = ++h.reqId;
    h.loading = true;
    const list = $('#historyList');
    if (list) list.innerHTML = '<div class="qempty"><strong>Loading your reviews…</strong><span>Searching every decision you have made.</span></div>';

    api('/api/reviews?' + histParams().toString()).then(function (data) {
      if (req !== h.reqId) return;
      h.loading = false;
      h.loaded = true;
      h.items = data.items || [];
      h.total = data.total || 0;
      h.page = data.page || 1;
      h.pages = data.pages || 1;
      h.stats = data.stats || null;
      h.viz = data.viz || null;
      h.years = data.years || [];
      renderHistoryFilters();
      renderHistory();
    }).catch(function (err) {
      if (req !== h.reqId) return;
      h.loading = false;
      if (list) {
        list.innerHTML = '<div class="qempty">' + svgIcon('alert') +
          '<strong>Could not load your history</strong><span>' + esc(err.message) + '</span></div>';
      }
      $('#historyCount').textContent = '\u2014';
    });
  }

  function renderHistoryFilters() {
    const h = state.history;
    const ySel = $('#histYear');
    const years = h.years.slice();
    if (h.year && years.indexOf(Number(h.year)) === -1) years.push(Number(h.year));
    years.sort(function (a, b) { return b - a; });
    ySel.innerHTML = '<option value="">All years</option>' + years.map(function (y) {
      return '<option value="' + y + '"' + (String(y) === String(h.year) ? ' selected' : '') + '>' + y + '</option>';
    }).join('');

    $('#histMonth').innerHTML = '<option value="">All months</option>' + MONTH_NAMES.map(function (m, i) {
      return '<option value="' + (i + 1) + '"' + (String(i + 1) === String(h.month) ? ' selected' : '') + '>' + m + '</option>';
    }).join('');

    $('#histDate').value = h.date || '';
    $('#histStatus').value = h.status || '';
    $('#histPageSize').value = String(h.pageSize);
    if ($('#histSearch').value !== h.q) $('#histSearch').value = h.q;

    $('#histRanges').innerHTML = HISTORY_RANGES.map(function (r) {
      return '<button class="chip ' + (h.range === r.id ? 'is-on' : '') + '" type="button" data-range="' + r.id + '">' +
        esc(r.label) + '</button>';
    }).join('');
    $$('[data-range]', $('#histRanges')).forEach(function (b) {
      b.addEventListener('click', function () { applyHistoryRange(b.dataset.range); });
    });
  }

  function applyHistoryRange(id) {
    const h = state.history;
    const today = new Date();
    h.range = id;
    h.date = '';
    h.year = '';
    h.month = '';
    h.from = '';
    h.to = '';
    h.page = 1;

    if (id === 'month') {
      h.from = isoDate(new Date(today.getFullYear(), today.getMonth(), 1));
      h.to = isoDate(new Date(today.getFullYear(), today.getMonth() + 1, 0));
    } else if (id === 'year') {
      h.from = today.getFullYear() + '-01-01';
      h.to = today.getFullYear() + '-12-31';
    } else if (id !== 'all') {
      const spec = HISTORY_RANGES.find(function (r) { return r.id === id; });
      const days = (spec && spec.days) || 30;
      const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (days - 1));
      h.from = isoDate(start);
      h.to = isoDate(today);
    }

    renderHistoryFilters();
    loadHistory();
  }

  function historyRow(sub) {
    const log = sub.review || {};
    const action = log.action || 'approved';
    const meta = statusMeta(action);
    const village = [(sub.location && sub.location.village), (sub.location && sub.location.district)]
      .filter(Boolean).join(', ');
    return '<button class="hrow" data-id="' + esc(sub.id) + '" type="button">' +
      '<span class="hrow__sub"><strong>' + esc(sub.assetName || sub.title || 'Untitled asset') + '</strong>' +
        '<span class="mono">#' + esc(sub.id) + ' &middot; ' + esc(village || '\u2014') + '</span></span>' +
      '<span class="hrow__cat">' + esc(catLabel(sub)) + '</span>' +
      '<span class="hrow__date">' + esc(fmtDay(log.at)) + '<span class="meta">' + esc(fmtTime(log.at)) + '</span></span>' +
      '<span class="hrow__dec"><span class="badge badge--' + meta.badge + '">' + esc(meta.label) + '</span>' +
        (log.reason ? '<span class="hrow__reason" title="' + esc(log.reason) + '">' + esc(log.reason) + '</span>' : '') +
      '</span>' +
      '<span class="qgo">' + svgIcon('chevronRight') + '</span>' +
    '</button>';
  }

  function renderHistory() {
    const h = state.history;
    const stats = h.stats || { total: 0, approved: 0, rejected: 0, flagged: 0, payout: 0 };

    $('#historySummary').innerHTML =
      '<div class="hsum"><span class="hsum__label">Reviews</span><strong class="num">' + stats.total.toLocaleString('en-IN') + '</strong><span class="hsum__note">in this range</span></div>' +
      '<div class="hsum hsum--approved"><span class="hsum__label">Approved</span><strong class="num">' + stats.approved.toLocaleString('en-IN') + '</strong><span class="hsum__note">approved assets</span></div>' +
      '<div class="hsum hsum--rejected"><span class="hsum__label">Rejected</span><strong class="num">' + stats.rejected.toLocaleString('en-IN') + '</strong><span class="hsum__note">returned to contributor</span></div>' +
      '<div class="hsum hsum--flagged"><span class="hsum__label">Flagged</span><strong class="num">' + stats.flagged.toLocaleString('en-IN') + '</strong><span class="hsum__note">sent for second opinion</span></div>' +
      '<div class="hsum hsum--payout"><span class="hsum__label">Earned</span><strong class="num">' + inr(stats.payout) + '</strong><span class="hsum__note">' + inr(REVIEW_FEE) + ' per approved review</span></div>';

    renderWallet();
    renderHistoryViewState();

    if (h.view === 'viz') {
      renderHistoryViz();
      return;
    }

    const list = $('#historyList');
    if (!h.items.length) {
      list.innerHTML = '<div class="qempty">' + svgIcon('history') +
        '<strong>No reviews in this range</strong><span>Try a wider date range, another month, or clear the filters.</span></div>';
    } else {
      list.innerHTML = h.items.map(historyRow).join('');
      $$('.hrow', list).forEach(function (btn) {
        btn.addEventListener('click', function () { openDrawer(btn.dataset.id); });
      });
    }

    const start = h.total ? (h.page - 1) * h.pageSize + 1 : 0;
    const end = Math.min(h.total, h.page * h.pageSize);
    $('#historyCount').textContent = 'Showing ' + start.toLocaleString('en-IN') + '\u2013' + end.toLocaleString('en-IN') +
      ' of ' + h.total.toLocaleString('en-IN') + ' reviews';
    renderHistoryPager();
  }

  function renderHistoryViewState() {
    const h = state.history;
    $$('[data-hist-view]').forEach(function (btn) {
      const on = btn.dataset.histView === h.view;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const rows = $('#historyRowsView');
    const viz = $('#historyVizView');
    if (rows) rows.hidden = h.view === 'viz';
    if (viz) viz.hidden = h.view !== 'viz';
  }

  function setHistoryView(view) {
    const h = state.history;
    h.view = view === 'viz' ? 'viz' : 'rows';
    localStorage.setItem('rp.histView', h.view);
    renderHistoryViewState();
    if (!h.loaded) loadHistory();
    else renderHistory();
  }

  /* ---- visualization helpers ---- */
  function cssVar(name, fallback) {
    const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return value || fallback;
  }

  function chartFont(weight, size) {
    return weight + ' ' + size + 'px ' + cssVar('--font', 'system-ui, sans-serif');
  }

  function prepCanvas(canvas, fallbackHeight) {
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const parent = canvas.parentElement;
    const w = Math.max(240, Math.round(rect.width || (parent && parent.clientWidth) || 320));
    const h = Math.max(140, Math.round(rect.height || fallbackHeight || 240));
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    return { ctx: ctx, w: w, h: h };
  }

  function vizEmptyText(canvas, message) {
    if (!canvas) return;
    const view = prepCanvas(canvas, 220);
    if (!view) return;
    const ctx = view.ctx;
    ctx.fillStyle = cssVar('--text-3', '#98A8BC');
    ctx.font = chartFont(600, 12);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(message, view.w / 2, view.h / 2);
  }

  function niceScale(max, ticks) {
    const raw = Math.max(1, max) / Math.max(1, ticks);
    const mag = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10));
    const norm = raw / mag;
    const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10) * mag;
    return { max: Math.ceil(max / step) * step, step: step };
  }

  function drawStackedBars(canvas, data, opts) {
    const options = opts || {};
    const view = prepCanvas(canvas, options.height || 280);
    if (!view) return;
    const ctx = view.ctx;
    if (!data.length) { vizEmptyText(canvas, options.empty || 'No decisions in this range yet.'); return; }

    const w = view.w;
    const h = view.h;
    const colors = {
      approved: cssVar('--brand', '#00A8E8'),
      rejected: cssVar('--danger', '#EF4444'),
      flagged: cssVar('--warn', '#F59E0B')
    };
    const line = cssVar('--line', '#CBD5E1');
    const muted = cssVar('--text-3', '#98A8BC');
    const padL = 32, padR = 10, padT = 20, padB = 34;
    const plotW = Math.max(10, w - padL - padR);
    const plotH = Math.max(10, h - padT - padB);
    const rawMax = Math.max(1, data.reduce(function (m, d) { return Math.max(m, d.total); }, 0));
    const scale = niceScale(rawMax, 4);
    const top = scale.max;

    ctx.font = chartFont(600, 10);
    ctx.textBaseline = 'middle';
    const steps = Math.max(1, Math.round(top / scale.step));
    for (let i = 0; i <= steps; i++) {
      const value = scale.step * i;
      const y = padT + plotH - (plotH * i) / steps;
      ctx.strokeStyle = line;
      ctx.globalAlpha = i === 0 ? .9 : .5;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, y + .5);
      ctx.lineTo(w - padR, y + .5);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = muted;
      ctx.textAlign = 'right';
      ctx.fillText(fmtCompact(value), padL - 7, y);
    }

    const slot = plotW / data.length;
    const barW = Math.max(5, Math.min(40, slot * 0.58));
    const radius = Math.min(4, barW / 2);
    const showTotals = data.length <= 16;
    const labelStep = Math.ceil(data.length / (w < 480 ? 5 : 11));

    data.forEach(function (d, i) {
      const x = padL + slot * i + (slot - barW) / 2;
      let y = padT + plotH;
      const parts = [
        ['approved', colors.approved],
        ['flagged', colors.flagged],
        ['rejected', colors.rejected]
      ];
      parts.forEach(function (part) {
        const value = d[part[0]] || 0;
        if (!value) return;
        const segH = (value / top) * plotH;
        y -= segH;
        ctx.fillStyle = part[1];
        roundRect(ctx, x, y, barW, Math.max(1, segH), radius);
        ctx.fill();
      });

      if (showTotals && d.total) {
        ctx.fillStyle = cssVar('--text-2', '#64748B');
        ctx.font = chartFont(600, 10);
        ctx.textAlign = 'center';
        ctx.fillText(String(d.total), x + barW / 2, Math.max(10, y - 8));
      }

      if (i % labelStep === 0 || i === data.length - 1) {
        ctx.fillStyle = muted;
        ctx.font = chartFont(600, 9.5);
        ctx.textAlign = 'center';
        ctx.fillText(d.label, x + barW / 2, padT + plotH + 16);
      }
    });
  }

  function roundRect(ctx, x, y, w, h, r) {
    const rr = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  }

  function drawDonut(canvas, stats) {
    const total = stats.total || 0;
    const view = prepCanvas(canvas, 210);
    if (!view) return;
    const ctx = view.ctx;
    const cx = view.w / 2;
    const cy = view.h / 2;
    const radius = Math.max(38, Math.min(view.w, view.h) / 2 - 18);
    const thickness = Math.max(14, Math.min(24, radius * 0.28));

    ctx.lineWidth = thickness;
    ctx.lineCap = 'butt';
    ctx.strokeStyle = cssVar('--surface-3', '#E2E8F0');
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();

    if (total > 0) {
      const entries = [
        ['approved', stats.approved || 0, cssVar('--brand', '#00A8E8')],
        ['rejected', stats.rejected || 0, cssVar('--danger', '#EF4444')],
        ['flagged', stats.flagged || 0, cssVar('--warn', '#F59E0B')]
      ].filter(function (e) { return e[1] > 0; });

      let start = -Math.PI / 2;
      const gap = entries.length > 1 ? 0.035 : 0;
      entries.forEach(function (entry) {
        const sweep = (entry[1] / total) * Math.PI * 2;
        ctx.strokeStyle = entry[2];
        ctx.beginPath();
        ctx.arc(cx, cy, radius, start + gap, start + sweep - gap);
        ctx.stroke();
        start += sweep;
      });
    }

    ctx.fillStyle = cssVar('--text', '#0F172A');
    ctx.font = chartFont(650, 24);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(total.toLocaleString('en-IN'), cx, cy - 6);
    ctx.fillStyle = cssVar('--text-3', '#98A8BC');
    ctx.font = chartFont(600, 10);
    ctx.fillText(total === 1 ? 'DECISION' : 'DECISIONS', cx, cy + 16);
  }

  function categoryLabelById(id) {
    return CATEGORY_LABELS[id] || id || '\u2014';
  }

  function renderMonthlyChart() {
    const chart = $('#monthlyChart');
    const today = new Date();
    const monthIndex = today.getFullYear() * 12 + today.getMonth();
    const months = Array.from({ length: 6 }, function (_, i) {
      const date = new Date(today.getFullYear(), today.getMonth() - (5 - i), 1);
      return { label: date.toLocaleDateString('en-IN', { month: 'short' }), earned: 0 };
    });
    const rate = Number(state.wallet && state.wallet.rate) || REVIEW_FEE;

    state.submissions.forEach(function (sub) {
      (sub.decisionLog || []).forEach(function (log) {
        if (log.by !== state.me || log.action !== 'approved') return;
        const date = new Date(log.at || sub.reviewedAt || sub.createdAt);
        const index = date.getFullYear() * 12 + date.getMonth() - monthIndex + 5;
        if (months[index]) months[index].earned += rate;
      });
    });

    const maxEarned = Math.max.apply(null, months.map(function (month) { return month.earned; }));
    if (!maxEarned) {
      chart.innerHTML = '<div class="viz-empty"><strong>No earnings in the last six months</strong><span>Approved reviews will appear here.</span></div>';
      return;
    }

    chart.innerHTML = '<ul class="monthly-chart" role="list">' + months.map(function (month) {
      return '<li class="monthly-chart__month"><span class="monthly-chart__label">' + esc(month.label) + '</span>' +
        '<span class="monthly-chart__value num">' + inr(month.earned) + '</span>' +
        '<span class="monthly-chart__track" aria-hidden="true"><span style="height:' + (month.earned / maxEarned) * 100 + '%"></span></span></li>';
    }).join('') + '</ul>';
  }

  function renderHistoryViz() {
    renderMonthlyChart();
    const h = state.history;
    const stats = h.stats || { total: 0, approved: 0, rejected: 0, flagged: 0, payout: 0 };
    const viz = h.viz || { mode: 'month', timeline: [], categories: [], weekdays: [], range: {} };
    const timeline = viz.timeline || [];

    const title = $('#vizTimelineTitle');
    const sub = $('#vizTimelineSub');
    if (title) title.textContent = viz.mode === 'day' ? 'Decisions by day' : 'Decisions by month';
    if (sub) {
      const from = viz.range && viz.range.from;
      const to = viz.range && viz.range.to;
      sub.textContent = from && to
        ? fmtDay(from) + ' \u2013 ' + fmtDay(to) + ' \u00B7 ' + stats.total.toLocaleString('en-IN') + ' decisions'
        : 'Your review activity in the selected range.';
    }

    drawStackedBars($('#vizTimeline'), timeline, {
      height: 280,
      empty: 'No decisions in this range yet.'
    });

    drawDonut($('#vizDonut'), stats);
    const legend = $('#vizDonutLegend');
    if (legend) {
      legend.innerHTML =
        '<span><i class="viz-dot viz-dot--approved"></i>Approved ' + (stats.approved || 0) + '</span>' +
        '<span><i class="viz-dot viz-dot--rejected"></i>Rejected ' + (stats.rejected || 0) + '</span>' +
        '<span><i class="viz-dot viz-dot--flagged"></i>Flagged ' + (stats.flagged || 0) + '</span>';
    }

    // Category bars (HTML for crisp labels on every screen size).
    const catEl = $('#vizCategories');
    if (catEl) {
      const list = viz.categories || [];
      if (!list.length) {
        catEl.innerHTML = '<div class="viz-empty"><strong>No categories yet</strong><span>Decide a few submissions to see this chart.</span></div>';
      } else {
        const max = Math.max.apply(null, list.map(function (c) { return c.total; }).concat([1]));
        catEl.innerHTML = list.map(function (c) {
          const pct = stats.total ? Math.round((c.total / stats.total) * 100) : 0;
          return '<div class="viz-bar">' +
            '<div class="viz-bar__top"><strong>' + esc(categoryLabelById(c.label)) + '</strong>' +
              '<span>' + c.total + ' \u00B7 ' + pct + '%</span></div>' +
            '<div class="viz-bar__track" style="width:' + Math.max(10, Math.round((c.total / max) * 100)) + '%" ' +
              'title="Approved ' + c.approved + ' \u00B7 Rejected ' + c.rejected + ' \u00B7 Flagged ' + c.flagged + '">' +
              '<span class="viz-bar__seg viz-bar__seg--approved" style="width:' + (c.total ? (c.approved / c.total) * 100 : 0) + '%"></span>' +
              '<span class="viz-bar__seg viz-bar__seg--rejected" style="width:' + (c.total ? (c.rejected / c.total) * 100 : 0) + '%"></span>' +
              '<span class="viz-bar__seg viz-bar__seg--flagged" style="width:' + (c.total ? (c.flagged / c.total) * 100 : 0) + '%"></span>' +
            '</div></div>';
        }).join('');
      }
    }

    // Weekday chart uses only this reviewer's decisions.
    const weekdayData = (viz.weekdays || []).map(function (d) {
      return {
        label: (d.label || '').slice(0, 3),
        approved: d.approved || 0,
        rejected: d.rejected || 0,
        flagged: d.flagged || 0,
        total: d.total || 0
      };
    });
    drawStackedBars($('#vizWeekday'), weekdayData, {
      height: 215,
      empty: 'No weekday activity in this range.'
    });

    const insights = $('#vizInsights');
    if (insights) {
      const total = stats.total || 0;
      const rate = total ? Math.round((stats.approved / total) * 100) : 0;
      const busiest = (viz.weekdays || []).reduce(function (best, d) {
        return (!best || d.total > best.total) ? d : best;
      }, null);
      const activePeriod = timeline.reduce(function (best, d) {
        return (!best || d.total > best.total) ? d : best;
      }, null);
      const avg = timeline.length ? total / timeline.length : 0;
      const unit = viz.mode === 'day' ? 'day' : 'month';

      insights.innerHTML =
        '<div class="viz-insight"><span>Approval rate</span><strong>' + rate + '%</strong><span class="meta">' +
          (stats.approved || 0) + ' of ' + total + ' approved</span></div>' +
        '<div class="viz-insight"><span>Most active day</span><strong>' + (busiest && busiest.total ? esc(busiest.label) : '\u2014') + '</strong><span class="meta">' +
          (busiest && busiest.total ? busiest.total + ' decisions' : 'No activity yet') + '</span></div>' +
        '<div class="viz-insight"><span>Busiest ' + unit + '</span><strong>' + (activePeriod && activePeriod.total ? esc(activePeriod.label) : '\u2014') + '</strong><span class="meta">' +
          (activePeriod && activePeriod.total ? activePeriod.total + ' decisions' : 'No activity yet') + '</span></div>' +
        '<div class="viz-insight"><span>Average</span><strong>' + (timeline.length ? (Math.round(avg * 10) / 10) : 0) + '</strong><span class="meta">decisions per ' + unit + '</span></div>';
    }
  }

  let vizResizeTimer = null;
  window.addEventListener('resize', function () {
    if (state.page !== 'history' || state.history.view !== 'viz') return;
    clearTimeout(vizResizeTimer);
    vizResizeTimer = setTimeout(function () {
      if (state.page === 'history' && state.history.view === 'viz') renderHistoryViz();
    }, 160);
  });


  function renderHistoryPager() {
    const h = state.history;
    const el = $('#historyPager');
    if (!el) return;
    if (h.pages <= 1) { el.innerHTML = ''; return; }

    const nums = [];
    for (let i = 1; i <= h.pages; i++) {
      if (i === 1 || i === h.pages || Math.abs(i - h.page) <= 1) nums.push(i);
      else if (nums[nums.length - 1] !== '\u2026') nums.push('\u2026');
    }

    let html = '<button class="pager__btn" type="button" data-hpage="' + (h.page - 1) + '"' +
      (h.page <= 1 ? ' disabled' : '') + ' aria-label="Previous page">' + svgIcon('chevronLeft') + '</button>';
    html += nums.map(function (n) {
      if (n === '\u2026') return '<span class="pager__gap">\u2026</span>';
      return '<button class="pager__btn' + (n === h.page ? ' is-on' : '') + '" type="button" data-hpage="' + n + '"' +
        (n === h.page ? ' aria-current="page"' : '') + '>' + n + '</button>';
    }).join('');
    html += '<button class="pager__btn" type="button" data-hpage="' + (h.page + 1) + '"' +
      (h.page >= h.pages ? ' disabled' : '') + ' aria-label="Next page">' + svgIcon('chevronRight') + '</button>';
    el.innerHTML = html;

    $$('[data-hpage]', el).forEach(function (btn) {
      btn.addEventListener('click', function () {
        const page = Number(btn.dataset.hpage);
        if (!page || page === h.page || page < 1 || page > h.pages) return;
        h.page = page;
        loadHistory();
        const card = $('.history-card');
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function csvCell(value) {
    const s = String(value == null ? '' : value);
    return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  function exportHistory() {
    const h = state.history;
    const params = histParams();
    params.set('page', '1');
    params.set('pageSize', '20000');
    toast('Preparing CSV…');
    api('/api/reviews?' + params.toString()).then(function (data) {
      const rows = [['Submission ID', 'Asset', 'Category', 'Village', 'District', 'Decision',
        'Decided on', 'Reason', 'Note', 'Review fee (INR)']];
      (data.items || []).forEach(function (sub) {
        const log = sub.review || {};
        rows.push([
          sub.id,
          sub.assetName || sub.title || '',
          catLabel(sub),
          (sub.location && sub.location.village) || '',
          (sub.location && sub.location.district) || '',
          log.action || '',
          log.at ? new Date(log.at).toISOString() : '',
          log.reason || '',
          log.note || '',
          log.action === 'approved' ? REVIEW_FEE : 0
        ]);
      });
      const csv = rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n');
      const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ruralpulse-reviews-' + isoDate(new Date()) + '.csv';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      toast('Exported ' + (data.total || 0).toLocaleString('en-IN') + ' reviews');
    }).catch(function (err) { toast(err.message); });
  }

  /* ==================================================================
     WIRING
     ================================================================== */
  function setLive(stateText, offline) {
    $('#liveText').textContent = stateText;
    $('#liveDot').classList.toggle('off', !!offline);
  }

  function wire() {
    const shell = $('#appShell');
    const sidebarToggle = $('#sidebarToggle');
    const compactSidebar = window.matchMedia('(max-width: 1100px)');

    function setSidebarCollapsed(collapsed) {
      const label = collapsed ? 'Expand sidebar' : 'Collapse sidebar';
      shell.classList.toggle('sidebar-collapsed', collapsed);
      sidebarToggle.setAttribute('aria-expanded', String(!collapsed));
      sidebarToggle.setAttribute('aria-label', label);
      sidebarToggle.title = label;
    }

    sidebarToggle.addEventListener('click', function () {
      setSidebarCollapsed(!shell.classList.contains('sidebar-collapsed'));
    });
    compactSidebar.addEventListener('change', function (event) { setSidebarCollapsed(event.matches); });
    setSidebarCollapsed(compactSidebar.matches);

    $$('[data-page]').forEach(function (b) {
      b.addEventListener('click', function () { go(b.dataset.page); });
    });

    wireOnboarding();
    $('#loginBtn').addEventListener('click', function () {
      const reviewerId = $('#loginReviewer').value;
      if (!reviewerId) return;
      signIn(reviewerId);
      toast('Signed in as ' + me().name);
    });
    $('#signOutBtn').addEventListener('click', signOut);
    $('#profileSignOut').addEventListener('click', signOut);

    $('#refreshBtn').addEventListener('click', function () { loadSubmissions(); toast('Queue refreshed'); });
    $('#refreshAllBtn').addEventListener('click', function () { loadSubmissions(); toast('Queue synced'); });

    let searchTimer = null;
    $('#searchInput').addEventListener('input', function (e) {
      clearTimeout(searchTimer);
      const value = e.target.value;
      searchTimer = setTimeout(function () {
        state.search = value.trim();
        renderQueue();
      }, 120);
    });

    $('#themeBtn').addEventListener('click', function () {
      const next = currentTheme() === 'dark' ? 'light' : 'dark';
      selectTheme(next);
      const t = $('#themeToggle');
      if (t) t.checked = next === 'dark';
    });

    $('#topAvatar').addEventListener('click', function () { go('profile'); });

    const profTransferBtn = $('#profTransfer');
    if (profTransferBtn) profTransferBtn.addEventListener('click', requestTransfer);

    $('#drawerClose').addEventListener('click', closeDrawer);
    $('#drawerBackdrop').addEventListener('click', closeDrawer);
    $('#modalClose').addEventListener('click', closeModal);
    $('#modal').addEventListener('click', function (e) {
      if (e.target === $('#modal')) closeModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if ($('#modal').classList.contains('is-open')) closeModal();
      else if ($('#drawer').classList.contains('is-open')) closeDrawer();
    });

    $('#saveSettings').addEventListener('click', saveSettings);

    /* ---- history filters ---- */
    const h = state.history;
    const clearDateRange = function () {
      h.range = '';
      h.from = '';
      h.to = '';
    };
    $('#histYear').addEventListener('change', function (e) {
      h.year = e.target.value;
      clearDateRange();
      h.page = 1;
      loadHistory();
    });
    $('#histMonth').addEventListener('change', function (e) {
      h.month = e.target.value;
      clearDateRange();
      h.page = 1;
      loadHistory();
    });
    $('#histDate').addEventListener('change', function (e) {
      h.date = e.target.value;
      clearDateRange();
      h.page = 1;
      loadHistory();
    });
    $('#histStatus').addEventListener('change', function (e) {
      h.status = e.target.value;
      h.page = 1;
      loadHistory();
    });
    $('#histPageSize').addEventListener('change', function (e) {
      h.pageSize = Number(e.target.value) || 25;
      localStorage.setItem('rp.histPageSize', String(h.pageSize));
      h.page = 1;
      loadHistory();
    });
    let histTimer = null;
    $('#histSearch').addEventListener('input', function (e) {
      clearTimeout(histTimer);
      const value = e.target.value;
      histTimer = setTimeout(function () {
        h.q = value.trim();
        h.page = 1;
        loadHistory();
      }, 220);
    });
    $('#histClear').addEventListener('click', function () {
      h.year = '';
      h.month = '';
      h.date = '';
      h.status = '';
      h.q = '';
      h.range = '';
      h.from = '';
      h.to = '';
      h.page = 1;
      $('#histSearch').value = '';
      renderHistoryFilters();
      loadHistory();
      toast('History filters cleared');
    });
    $('#histExport').addEventListener('click', exportHistory);
    $$('[data-hist-view]').forEach(function (btn) {
      btn.addEventListener('click', function () { setHistoryView(btn.dataset.histView); });
    });

    $('#realtimeToggle').addEventListener('change', function (e) {
      localStorage.setItem('rp.realtime', e.target.checked ? 'true' : 'false');
      if (e.target.checked) { connectSSE(); }
      else if (state.es) { state.es.close(); state.es = null; setLive('Paused', true); }
    });
    $('#themeToggle').addEventListener('change', function (e) {
      selectTheme(e.target.checked ? 'dark' : 'light');
    });
    $('#compactToggle').addEventListener('change', function (e) {
      state.compact = e.target.checked;
      renderQueue();
    });
  }

  /* ==================================================================
     INIT
     ================================================================== */
  function init() {
    hydrateIcons(document);

    const choseDark = localStorage.getItem('rp.themePicked') === 'true' && localStorage.getItem('rp.theme') === 'dark';
    applyTheme(choseDark ? 'dark' : 'light');

    if (document.fonts) document.fonts.ready.then(function () {
      if (state.page === 'history' && state.history.view === 'viz') renderHistoryViz();
    });

    wire();
    go('dashboard');
    renderChecklist();

    loadReviewers().then(function () {
      if (state.loggedIn) hideLogin(); else showLogin();
      return loadSubmissions(true);
    }).then(function () {
      if (state.loggedIn) {
        if (localStorage.getItem('rp.realtime') === 'false') setLive('Paused', true);
        else connectSSE();
      }
      renderDashboard();
      if (state.loggedIn) loadWallet();
    });
  }

  init();
})();
