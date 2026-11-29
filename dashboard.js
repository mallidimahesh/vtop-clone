// ===========================
//  VTOP Clone - dashboard.js
//  Renders dashboard.html from DASHBOARD_DATA (dashboard-data.js).
// ===========================

(function () {
  const D = DASHBOARD_DATA;
  const esc = s => String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const $ = id => document.getElementById(id);

  // Push the content below the fixed header, like the real page does.
  // (the mega panel overlays the content, so it is not counted)
  const placeContent = () => {
    const hOf = s => document.querySelector(s).getBoundingClientRect().height;
    const h = Math.round(hOf('.dashNav') + hOf('.dashMenu'));
    document.body.style.paddingTop = h + 'px';
    document.documentElement.style.setProperty('--hdr', h + 'px');
  };
  placeContent();
  window.addEventListener('resize', placeContent);
  // the phone header grows while its toggler panel opens
  if (window.ResizeObserver) new ResizeObserver(placeContent).observe(document.querySelector('.dashNav'));

  // ---- Header: student id + photo
  const userText = `${D.student.regNo} (${D.student.role})`;
  ['userPhoto', 'userDropPhoto', 'mobPhoto', 'mobTabPhoto', 'mobDropPhoto'].forEach(id => {
    $(id).src = D.student.photo;
  });
  ['userLabel', 'mobLabel', 'mobTabLabel'].forEach(id => {
    $(id).textContent = userText;
  });

  // ---- Current semester courses
  $('semName').textContent = D.semester;
  $('courseRows').innerHTML = D.courses.map(([code, name, type, pct], i) => {
    const good = pct >= D.attendanceGoodFrom;
    const cls = good ? 'stGood' : 'stBad';
    return `<tr>
      <td class="cNo">${i + 1}</td>
      <td class="cCode">${esc(code)}</td>
      <td class="cDash">-</td>
      <td class="cName">${esc(name)}</td>
      <td class="cType">${esc(type)}</td>
      <td class="cPct ${cls}">${Number(pct).toFixed(1)}</td>
      <td class="cStatus ${cls}">${good ? 'Good' : 'Critical - must improve'}</td>
    </tr>`;
  }).join('');

  // ---- CGPA and credit status
  const c = D.cgpa;
  const cgpaRow = (label, value, tone) =>
    `<tr><td class="cgLabel">${label}</td><td class="cgValue ${tone}">${esc(value)}</td></tr>`;
  $('cgpaTable').innerHTML =
    cgpaRow('Total Credits Required :', c.totalRequired, 'tone1') +
    cgpaRow('Earned Credits :', c.earned, 'tone2') +
    cgpaRow('Current CGPA :', c.current, 'tone3') +
    cgpaRow('Bridge Course', c.bridge, 'tone4') +
    cgpaRow('Non-graded Core Requirement', c.nonGradedCore, 'tone4');
  $('placeRow').innerHTML =
    `<div class="placeLabel">Placement Eligibility</div><div class="placeValue">${esc(c.placement)}</div>`;

  // ---- Digital assignments
  $('daRows').innerHTML = D.digitalAssignments.map((r, i) =>
    `<tr><td>${i + 1}</td>${r.map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('');

  // ---- Feedback
  $('feedbackRows').innerHTML = D.feedback.map(([fb, cat, status], i) => `<tr>
      <td class="fbNo">${i + 1}</td>
      <td class="fbText">${esc(fb)}</td>
      <td class="fbCat">${esc(cat)}</td>
      <td class="fbStatus">${esc(status)}</td>
    </tr>`).join('');

  // ---- Clubs & chapters: today + the next few days
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const pad = n => String(n).padStart(2, '0');
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const dayBlock = offset => {
    const d = new Date(today); d.setDate(d.getDate() + offset);
    const iso = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const evs = D.events.filter(e => e.dayOffset === offset);
    const body = evs.length
      ? evs.map(e => `<div class="evTitle"><b>${esc(e.title)}</b> <i class="evCat">(&nbsp;${esc(e.category)}&nbsp;)</i></div>
          <div class="evDate">${iso}</div>
          <div class="evClub">${esc(e.club)}</div>`).join('')
      : `<div class="evNone">--- No events scheduled ---</div>`;
    return `<div class="evRow">
      <div class="evDay"><div class="evNum">${pad(d.getDate())}</div><div class="evMon">${MONTHS[d.getMonth()]}-${d.getFullYear()}</div></div>
      <div class="evBody ${evs.length ? 'has' : 'none'}">${body}</div>
    </div>`;
  };
  let ev = `<div class="evHeading">Today : Ongoing Events</div>${dayBlock(0)}`;
  ev += `<div class="evHeading">Forthcoming Events</div>`;
  for (let i = 1; i <= D.forthcomingDays; i++) ev += dayBlock(i);
  $('eventsPanel').innerHTML = ev;

  // ---- Spotlight
  $('spotlightPanel').innerHTML = D.spotlight.map(sec => `
    <div class="spotBar">
      <button type="button" class="btn btn-sm btn-info spotBtn">${esc(sec.name)} <span class="badge rounded-pill bg-danger">${sec.items.length}</span></button>
    </div>
    <ul class="list-group list-group-flush spotList">
      ${sec.items.map(t => `<li class="list-group-item">
        <div class="d-flex"><div class="hightlight1 px-3"><i class="fa fa-bolt" aria-hidden="true"></i></div>
        <div><a href="javascript:void(0);" class="spotLink">${esc(t)}</a></div></div>
      </li>`).join('')}
    </ul>`).join('');

  // ---- Menu bar mega menus
  const panel = $('megaPanel');
  let openItem = null;

  const menuBar = document.querySelector('.dashMenu');

  const closeMenu = () => {
    if (!openItem) return;
    menuBar.classList.remove('menuOpen');
    openItem.classList.remove('active');
    const ch = openItem.querySelector('.menuChevron');
    ch.classList.replace('bi-chevron-down', 'bi-chevron-right');
    panel.hidden = true;
    openItem = null;
  };

  const renderMenu = name => {
    const cols = MENUS[name] || [];
    $('megaTitle').textContent = name;
    $('megaCols').style.setProperty('--cols', cols.length || 1);
    $('megaCols').innerHTML = cols.map(col => `<div class="megaCol">${col.map(entry => {
      if (Array.isArray(entry)) {
        const [, icon, text] = entry;
        return `<div class="megaHead"><i class="fa ${icon}" aria-hidden="true"></i>${esc(text)}</div>`;
      }
      const key = `${name} > ${entry}`;
      return `<a class="megaItem" href="javascript:void(0);" data-key="${esc(key)}"><span class="megaArrow">&#x21E8;</span>${esc(entry)}</a>`;
    }).join('')}</div>`).join('');
  };

  document.querySelectorAll('.menuItem').forEach(a => {
    a.dataset.menu = a.textContent.trim();
    a.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      const same = openItem === a;
      closeMenu();
      if (same) return;
      renderMenu(a.dataset.menu);
      a.classList.add('active');
      menuBar.classList.add('menuOpen');
      a.querySelector('.menuChevron').classList.replace('bi-chevron-right', 'bi-chevron-down');
      panel.hidden = false;
      openItem = a;
    });
  });

  panel.addEventListener('click', e => {
    e.stopPropagation();
    const item = e.target.closest('.megaItem');
    if (!item) return;
    const route = MENU_PAGES[item.dataset.key];
    if (route) {
      closeMenu();
      location.hash = '#/' + route;
    }
  });
  document.addEventListener('click', closeMenu);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  // ---- Sub-pages: dashboard.html#/<route> shows a page in the content area
  const home = $('homeView'), view = $('pageView'), content = $('dashContent');
  const showRoute = () => {
    const route = location.hash.replace(/^#\/?/, '');
    const page = route && window.VTOP_PAGES && window.VTOP_PAGES[route];
    closeMenu();
    if (!page) {
      document.body.className = '';
      view.hidden = true; view.innerHTML = '';
      home.hidden = false; content.classList.remove('onPage');
      return;
    }
    document.body.className = page.bodyClass || '';
    view.innerHTML = `<div class="pageBox ${page.frame || 'box'}">${page.html()}</div>`;
    if (page.init) page.init(view);
    home.hidden = true; view.hidden = false; content.classList.add('onPage');
    content.scrollTop = 0;
  };
  window.addEventListener('hashchange', showRoute);
  showRoute();
})();
