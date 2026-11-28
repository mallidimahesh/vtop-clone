// ===========================
//  VTOP Clone - script.js
// ===========================

// The real page pads the body by the fixed header's height.
document.body.style.marginTop = document.getElementById('vtopOpenPageHeader').offsetHeight + 'px';

// Spotlight items (rendered in both the card and the "More ..." panel).
const SPOTLIGHT_ITEMS = [
  'DAY BOARDER & DAY SCHOLAR APPLICATION',
  'HOSTEL VACATING CONSENT FORM FOR PROJECTS/INTERSHIPS',
  'HOSTEL VACATING CONSENT FORM AFTER COMPLETION OF THE COURSE',
  'EXTERNAL PARTICIPATION FORM',
  'HOSTEL ADMISSION REQUEST FORM FOR DAY SCHOLARS',
];

function renderSpotlight(listId, inPanel) {
  const list = document.getElementById(listId);
  list.innerHTML = SPOTLIGHT_ITEMS.map(title => `
    <li class="list-group-item py-2${inPanel ? '' : ' small'}">
      <div class="d-flex w-100 align-items-stretch justify-content-start">
        <div class="hightlight1 px-3"><i class="fa fa-bolt fa-6" aria-hidden="true"></i></div>
        <div class="${inPanel ? 'fg-black ' : ''}w-75 py-0">
          <a class="list-group-item-action" href="javascript:void(0);">
            ${inPanel
              ? `<span class="fw-bold">${escapeHtml(title)}</span>`
              : `<strong class="fw-bold text-dark">${escapeHtml(title)}</strong>`}
          </a>
        </div>
      </div>
    </li>`).join('');
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

renderSpotlight('spotlightList', false);
renderSpotlight('spotlightCanvasList', true);

// Visual clone only: the portal cards don't log in anywhere.
function selectPortal(portal) {
  console.log('Selected portal:', portal);
}
