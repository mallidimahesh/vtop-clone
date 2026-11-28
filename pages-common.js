// ===========================================================
//  VTOP Clone - shared building blocks for sub-pages
//  (used by pages-hostels.js, pages-services.js, ...)
// ===========================================================

window.VTOP_PAGES = window.VTOP_PAGES || {};

window.VUI = (function () {
  const esc = s => String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // Grey-header card with the #5cacda top band (Hostels-style pages).
  // opts: plain, headClass, headRight, bodyClass, noBody
  const card = (title, size, body, opts = {}) => `
    <div class="vCard${opts.plain ? ' plain' : ''}${opts.cardClass ? ' ' + opts.cardClass : ''}">
      <div class="vHead${opts.headClass ? ' ' + opts.headClass : ''}">
        <${size} class="vTitle">${esc(title)}</${size}>${opts.headRight || ''}
      </div>
      ${opts.noBody ? '' : `<div class="vBody${opts.bodyClass ? ' ' + opts.bodyClass : ''}">${body}</div>`}
    </div>`;

  // White-header "box" with a coloured top line (cyan by default).
  // opts: color ('info' | 'success'), boxClass, headClass, bodyClass
  const box = (title, body, opts = {}) => `
    <div class="aBox ${opts.color || 'info'}${opts.boxClass ? ' ' + opts.boxClass : ''}">
      <div class="aHead${opts.headClass ? ' ' + opts.headClass : ''}"><h3 class="aTitle">${esc(title)}</h3></div>
      <div class="aBody${opts.bodyClass ? ' ' + opts.bodyClass : ''}">${body}</div>
    </div>`;

  // VTOP's error/notice box (blue top line, white header, orange rule).
  const notification = n => `
    <div class="vNotif">
      <div class="vNotifHead"><h4 class="vNotifTitle">${esc(n.title)}</h4></div>
      <div class="vNotifBody">
        <h3 class="vNotifInfo">${esc(n.info)}</h3>
        <h3 class="vNotifDanger">${esc(n.danger)}</h3>
      </div>
    </div>`;

  const star = '<span class="reqStar">*</span>';

  return { esc, card, box, notification, star };
})();
