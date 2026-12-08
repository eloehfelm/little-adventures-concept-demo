/* Shared sample data + helpers for the three Find Your Adventure options.
   All classes, prices and times are made-up sample content. Locations are real names from adventuredfwb.com/find. */
const LA = (() => {
  // days: 0=Sun … 6=Sat
  const CLASSES = [
    { id: 'surf',   title: "Surf's Up",           activity: 'Surf',     loc: 'Okaloosa Island: Beach Access 4', days: [2,4,6],   time: '9:00 AM',  mins: 540, dur: '90 min',  price: 0,  indoors: false, min: 6,  max: 12, img: 'act-surf.jpg',      bring: 'Rash guard, sunscreen, water bottle' },
    { id: 'snork',  title: 'Snorkel Safari',      activity: 'Snorkel',  loc: 'Gulf Islands National Seashore',   days: [1,3,5],   time: '10:00 AM', mins: 600, dur: '2 hr',    price: 0,  indoors: false, min: 6,  max: 12, img: 'act-snorkel.jpg',   bring: 'Swimsuit, towel. Masks provided' },
    { id: 'paddle', title: 'Paddle Pals',         activity: 'Paddle',   loc: 'Crystal Beach',                    days: [2,4],     time: '8:30 AM',  mins: 510, dur: '75 min',  price: 8,  indoors: false, min: 5,  max: 12, img: 'act-sup.jpg',   bring: 'Hat, sunscreen. Boards provided' },
    { id: 'fish',   title: 'Pinfish Pals',        activity: 'Fish',     loc: 'LJ Schooners Dockside Restaurant', days: [3,6],     time: '9:00 AM',  mins: 540, dur: '60 min',  price: 0,  indoors: false, min: 4,  max: 12, img: 'act-fishing.jpg',   bring: 'Closed-toe shoes. Rods provided' },
    { id: 'crit',   title: 'Creature Feature',    activity: 'Shore',    loc: 'Blue Dolphin Beachwalk',           days: [1,5],     time: '10:00 AM', mins: 600, dur: '60 min',  price: 0,  indoors: false, min: 0,  max: 7,  img: 'act-shore.jpg', bring: 'Sun hat, a grown-up to hold hands' },
    { id: 'boat',   title: 'Onboard Adventure',   activity: 'Boat',     loc: 'Okaloosa Island: Boat Basin',      days: [6],       time: '1:00 PM',  mins: 780, dur: '90 min',  price: 12, indoors: false, min: 6,  max: 12, img: 'kid-snorkel.jpg',   bring: 'Life jackets provided' },
    { id: 'story',  title: 'Sea Story Time',      activity: 'Indoors',  loc: "Lulu's Destin",                    days: [2,4],     time: '10:00 AM', mins: 600, dur: '45 min',  price: 8,  indoors: true,  min: 0,  max: 7,  img: 'market.jpg', bring: 'Nothing. Snack for after' },
    { id: 'art',    title: 'Tide Pool Art Studio', activity: 'Indoors', loc: 'Okaloosa Island Boardwalk',        days: [3,5],     time: '1:00 PM',  mins: 780, dur: '60 min',  price: 8,  indoors: true,  min: 4,  max: 12, img: 'shell-craft.jpg',   bring: 'Clothes that can get messy' },
    { id: 'gym',    title: 'Open Gym',            activity: 'Indoors',  loc: 'Lincoln Park',                     days: [1,3,5],   time: '10:30 AM', mins: 630, dur: '60 min',  price: 8,  indoors: true,  min: 3,  max: 8,  img: 'kid-snorkel.jpg',   bring: 'Grip socks' },
    // rain-day fallbacks: open all day
    { id: 'museum', title: "Children's Museum",   activity: 'Indoors',  loc: 'Ross Marler Park',                 days: [0,1,2,3,4,5,6], time: 'Open all day', mins: 0, dur: 'Drop in', price: 12, indoors: true, min: 0, max: 12, img: 'act-shore.jpg', bring: 'Nothing', allDay: true },
    { id: 'play',   title: 'Indoor Playground',   activity: 'Indoors',  loc: 'Okaloosa Island Boardwalk',        days: [0,1,2,3,4,5,6], time: 'Open all day', mins: 0, dur: 'Drop in', price: 12, indoors: true, min: 0, max: 8,  img: 'act-fishing.jpg',   bring: 'Grip socks', allDay: true },
  ];
  const ACTIVITIES = ['Surf', 'Snorkel', 'Paddle', 'Fish', 'Shore', 'Boat', 'Indoors'];
  const ACTIVITY_LABEL = { Surf: 'Surf', Snorkel: 'Snorkel', Paddle: 'Paddle', Fish: 'Fishing', Shore: 'Along the shore', Boat: 'On a boat', Indoors: 'Rainy day' };
  const LOCATIONS = ['Blue Dolphin Beachwalk', 'Crystal Beach', 'Gulf Islands National Seashore', 'Lincoln Park', 'LJ Schooners Dockside Restaurant', "Lulu's Destin", 'Okaloosa Island Boardwalk', 'Okaloosa Island: Beach Access 4', 'Okaloosa Island: Boat Basin', 'Ross Marler Park'];

  const DEFAULT_START = '2026-12-15', DEFAULT_END = '2026-12-19'; // Tue to Sat
  const fmtDay = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });
  const fmtLong = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' });
  const parse = s => new Date(s + 'T00:00:00Z');
  const iso = d => d.toISOString().slice(0, 10);
  const day = s => fmtDay.format(parse(s));
  const dayLong = s => fmtLong.format(parse(s));
  const range = (a, b) => { const out = []; for (let d = parse(a); d <= parse(b) && out.length < 14; d = new Date(d.getTime() + 864e5)) out.push(iso(d)); return out; };
  const onDate = (c, s) => c.days.includes(parse(s).getUTCDay());
  const priceText = c => (c.price === 0 ? 'Free' : '$' + c.price);
  const ageText = c => (c.max >= 12 ? `Ages ${c.min}+` : `Ages ${c.min}–${c.max}`);
  const overlaps = (c, bands) => !bands.length || bands.some(([lo, hi]) => c.min <= hi && c.max >= lo);

  // plan: { "date|id": true }, kept for the session so options share it
  const KEY = 'la-find-plan';
  const loadPlan = () => { try { return JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const savePlan = p => { try { sessionStorage.setItem(KEY, JSON.stringify(p)); } catch {} };
  const inPlan = (s, id) => !!loadPlan()[s + '|' + id];
  const togglePlan = (s, id) => { const p = loadPlan(), k = s + '|' + id; if (p[k]) delete p[k]; else p[k] = 1; savePlan(p); return !!p[k]; };
  const planItems = () => Object.keys(loadPlan()).map(k => { const [d, id] = k.split('|'); return { date: d, c: CLASSES.find(c => c.id === id) }; }).sort((a, b) => a.date.localeCompare(b.date) || a.c.mins - b.c.mins);

  let toastTimer;
  const toast = msg => {
    let t = document.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); }
    t.textContent = msg; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => (t.hidden = true), 2200);
  };

  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };

  /* Event card. Price, time and indoors are on the card before any click. Details expand in place. */
  function card(c, date, { onPlanChange, showDate } = {}) {
    const meta = [showDate ? day(date) : null, c.time, priceText(c), c.indoors ? 'Indoors' : 'Outdoors'].filter(Boolean).join(' · ');
    const node = el(`
      <article class="card">
        <img src="images/${c.img}" alt="">
        <div class="card-body">
          <h3 class="type-header-2">${c.title}</h3>
          <p class="card-meta">${meta}</p>
          <p class="card-sub"><i class="fa-solid fa-location-dot" aria-hidden="true"></i>${c.loc}</p>
          <div><span class="chip">${ageText(c)}</span></div>
          <div class="card-actions">
            <button type="button" class="btn-pill secondary small" data-add aria-pressed="false"><i class="fa-solid fa-plus" aria-hidden="true"></i><span>Add to plan</span></button>
            <button type="button" class="btn-link" data-more aria-expanded="false">Details</button>
          </div>
          <div class="card-details" hidden>
            <p><strong>Length:</strong> ${c.dur}</p>
            <p><strong>Bring:</strong> ${c.bring}</p>
            <p><strong>Booking:</strong> No account needed.</p>
          </div>
        </div>
      </article>`);
    const add = node.querySelector('[data-add]');
    const paint = () => {
      const on = inPlan(date, c.id);
      add.setAttribute('aria-pressed', on);
      add.querySelector('span').textContent = on ? 'In your plan' : 'Add to plan';
      add.querySelector('i').className = 'fa-solid ' + (on ? 'fa-check' : 'fa-plus');
    };
    paint();
    add.addEventListener('click', () => { togglePlan(date, c.id); paint(); onPlanChange && onPlanChange(); });
    const more = node.querySelector('[data-more]'), det = node.querySelector('.card-details');
    more.addEventListener('click', () => { det.hidden = !det.hidden; more.setAttribute('aria-expanded', !det.hidden); more.textContent = det.hidden ? 'Details' : 'Hide details'; });
    return node;
  }

  /* Branded date-range picker. Replaces the browser's native date inputs.
     Two pill triggers open one calendar popover. Pick a start, then an end, then Apply. */
  const TODAY = '2026-11-11';
  const MONTH = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const monthStart = s => parse(s.slice(0, 7) + '-01');
  let rpCount = 0;
  function rangePicker(host, { start = '', end = '', allowEmpty = false, allowSingle = false, endPlaceholder = 'Any date', onApply } = {}) {
    const id = 'rp' + ++rpCount;
    let cur = { start, end }, draft = { start, end }, view = monthStart(start || TODAY), open = false, fresh = false;
    host.classList.add('rp');
    host.innerHTML = `
      <button type="button" class="date-input rp-trigger" data-w="start" aria-haspopup="dialog" aria-expanded="false" aria-controls="${id}"><i class="fa-regular fa-calendar" aria-hidden="true"></i><span></span></button>
      <span>to</span>
      <button type="button" class="date-input rp-trigger" data-w="end" aria-haspopup="dialog" aria-expanded="false" aria-controls="${id}"><i class="fa-regular fa-calendar" aria-hidden="true"></i><span></span></button>
      <div class="rp-pop" id="${id}" role="dialog" aria-label="Choose your dates" hidden>
        <p class="rp-hint type-header-3" aria-live="polite"></p>
        <div class="rp-nav">
          <button type="button" class="rp-arrow" data-dir="-1" aria-label="Previous month"><i class="fa-solid fa-chevron-left" aria-hidden="true"></i></button>
          <p class="type-header-2 rp-month"></p>
          <button type="button" class="rp-arrow" data-dir="1" aria-label="Next month"><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button>
        </div>
        <div class="rp-grid" role="grid"></div>
        <div class="rp-foot">
          <button type="button" class="btn-pill outline small" data-cancel>Cancel</button>
          ${allowEmpty ? '<button type="button" class="btn-link" data-clear>Clear dates</button>' : ''}
          <button type="button" class="btn-pill small" data-apply>Apply</button>
        </div>
      </div>`;
    const q = s => host.querySelector(s), pop = q('.rp-pop'), grid = q('.rp-grid'), triggers = host.querySelectorAll('.rp-trigger');

    const paintTriggers = () => triggers.forEach(t => { const v = cur[t.dataset.w]; t.querySelector('span').textContent = v ? day(v) : (t.dataset.w === 'end' ? endPlaceholder : 'Any date'); t.querySelector('span').style.color = v ? '' : 'var(--color-text-disabled)'; });
    function paint() {
      q('.rp-month').textContent = MONTH.format(view);
      q('.rp-hint').textContent = !draft.start || draft.end ? (allowSingle ? 'Select a date' : 'Select your start date') : (allowSingle ? 'Pick an end date for a range, or press Apply for one day' : 'Now select your end date');
      q('[data-apply]').disabled = !(draft.start && (draft.end || allowSingle));
      const firstDow = view.getUTCDay(), dim = new Date(Date.UTC(view.getUTCFullYear(), view.getUTCMonth() + 1, 0)).getUTCDate();
      let html = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => `<span class="rp-dow" role="columnheader">${d}</span>`).join('');
      html += '<span></span>'.repeat(firstDow);
      for (let n = 1; n <= dim; n++) {
        const d = iso(new Date(Date.UTC(view.getUTCFullYear(), view.getUTCMonth(), n)));
        const cls = ['rp-day', d === draft.start && 'is-start', d === draft.end && 'is-end', draft.start && draft.end && d > draft.start && d < draft.end && 'in-range', draft.start && draft.end && draft.start !== draft.end && d === draft.start && 'cap-l', draft.start && draft.end && draft.start !== draft.end && d === draft.end && 'cap-r', d === TODAY && 'is-today'].filter(Boolean).join(' ');
        const picked = d === draft.start || d === draft.end;
        html += `<button type="button" class="${cls}" data-d="${d}" ${d < TODAY ? 'disabled' : ''} aria-label="${dayLong(d)}${d === TODAY ? ', today' : ''}" aria-pressed="${picked}">${n}</button>`;
      }
      grid.innerHTML = html;
    }
    function openPop(which) {
      draft = which === 'end' && cur.start ? { start: cur.start, end: '' } : { ...cur };
      if (which === 'start') draft = { start: cur.start, end: cur.end };
      fresh = which === 'start'; // opening from the start field: the first click begins a new selection
      view = monthStart(draft.start || TODAY); open = true; pop.hidden = false;
      triggers.forEach(t => t.setAttribute('aria-expanded', 'true')); paint();
      (grid.querySelector('.is-start, .is-end') || grid.querySelector('.rp-day:not([disabled])'))?.focus();
    }
    function closePop(refocus) { open = false; pop.hidden = true; triggers.forEach(t => t.setAttribute('aria-expanded', 'false')); refocus && triggers[0].focus(); }
    triggers.forEach(t => t.addEventListener('click', () => (open ? closePop() : openPop(t.dataset.w))));
    grid.addEventListener('click', e => {
      const b = e.target.closest('.rp-day'); if (!b) return; const d = b.dataset.d;
      if (fresh || !draft.start || draft.end || d < draft.start) { draft = { start: d, end: '' }; fresh = false; }
      else if (allowSingle && d === draft.start) draft.end = ''; // same day again keeps a single date
      else draft.end = d;
      paint(); grid.querySelector(`[data-d="${d}"]`)?.focus();
    });
    host.querySelectorAll('.rp-arrow').forEach(a => a.addEventListener('click', () => { view = new Date(Date.UTC(view.getUTCFullYear(), view.getUTCMonth() + Number(a.dataset.dir), 1)); paint(); }));
    q('[data-cancel]').addEventListener('click', () => closePop(true));
    q('[data-clear]')?.addEventListener('click', () => { cur = { start: '', end: '' }; paintTriggers(); closePop(true); onApply && onApply('', ''); });
    q('[data-apply]').addEventListener('click', () => { cur = { start: draft.start, end: draft.end === draft.start && allowSingle ? '' : draft.end }; paintTriggers(); closePop(true); onApply && onApply(cur.start, cur.end); });
    host.addEventListener('keydown', e => { if (e.key === 'Escape' && open) { e.stopPropagation(); closePop(true); } });
    // composedPath is fixed at dispatch, so a day button redrawn during the click still counts as inside
    document.addEventListener('click', e => { if (open && !e.composedPath().includes(host)) closePop(); });
    paintTriggers();
    return { set(s, e2) { cur = { start: s, end: e2 }; paintTriggers(); } };
  }

  // Header avatar shows the parent's picture once the demo sign-in is done.
  const isSignedIn = () => { try { return sessionStorage.getItem('la-demo-signed-in') === '1'; } catch { return false; } };
  const avatar = (on = isSignedIn()) => {
    const a = document.querySelector('.avatar');
    a.classList.toggle('signed-in', on);
    a.setAttribute('aria-label', on ? 'Your account, signed in' : 'Your account');
  };

  function chrome(current) {
    const link = (key, href, text, cls = '') => `<a class="${cls}" href="${href}" ${key === current ? 'aria-current="page"' : ''}>${text}</a>`;
    document.body.insertAdjacentHTML('afterbegin', `
      <p class="demo">Class demo concept, not affiliated with Little Adventures. Classes, people and prices are made up.</p>
      <div class="topbar">Flag warning: medium hazard and moderate surf · Water temp 72°</div>
      <header class="header">
        <button type="button" class="menu-btn" aria-label="Menu" aria-expanded="false" aria-controls="mobile-menu"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
        <a class="logo" href="index.html"><span class="logo-mark" aria-hidden="true"></span><span class="type-header-2">Little Adventures</span></a>
        <nav class="nav" aria-label="Main">${link('how', 'index.html#how', 'How it works', 'wide-only')}${link('about', 'index.html#experts', 'About', 'wide-only')}${link('find', 'find.html', 'Find a class', 'nav-cta')}<a class="avatar" href="account.html" aria-label="Your account"></a></nav>
        <nav class="mobile-menu" id="mobile-menu" aria-label="More" hidden>${link('how', 'index.html#how', 'How it works')}${link('about', 'index.html#experts', 'About')}</nav>
      </header>`);
    document.body.insertAdjacentHTML('beforeend', `
      <footer>
        <div class="strip">
          <img src="images/act-snorkel.jpg" alt=""><img src="images/act-fishing.jpg" alt=""><img src="images/act-sup.jpg" alt=""><img src="images/act-surf.jpg" alt="">
          <p><strong>Find your adventure</strong><br>In Destin-Fort Walton Beach, FL</p>
        </div>
        <div class="foot"><nav aria-label="Footer"><a href="index.html#how">How it works</a><a href="index.html#experts">About</a><a href="find.html">Find your adventure</a><a href="account.html">My account</a></nav>
        <p class="foot-name">Little Adventures</p><p>A KCGD 350 class demo. Nothing here can be booked.</p></div>
      </footer>`);
    avatar();

    const btn = document.querySelector('.menu-btn'), menu = document.querySelector('.mobile-menu');
    const setMenu = open => { menu.hidden = !open; btn.setAttribute('aria-expanded', open); };
    btn.addEventListener('click', () => setMenu(menu.hidden));
    // closes after picking a link, tapping elsewhere, or pressing Escape
    document.addEventListener('click', e => { if (!btn.contains(e.target)) setMenu(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); btn.focus(); } });
  }

  return { CLASSES, ACTIVITIES, ACTIVITY_LABEL, LOCATIONS, DEFAULT_START, DEFAULT_END, day, dayLong, range, onDate, priceText, ageText, overlaps, inPlan, togglePlan, planItems, savePlan, toast, el, card, chrome, avatar, parse, iso, rangePicker, TODAY };
})();
