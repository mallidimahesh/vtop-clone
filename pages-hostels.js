// ===========================================================
//  VTOP Clone - Hostels sub-pages
//  Each page is { title, frame, html(), init(root)? }.
//  frame: 'full'   - white panel, full height
//         'narrow' - narrower white panel, full height
//         'box'    - white panel, as tall as its content
//         'bare'   - no white panel (card sits on the grey page)
//  Text and values come from HOSTEL_DATA in dashboard-data.js.
// ===========================================================

(function () {
  const H = HOSTEL_DATA;
  const { esc, card, notification, star } = VUI;

  Object.assign(window.VTOP_PAGES, {

    // Hostels > Online Booking - Summer
    'hostels/online-booking': {
      frame: 'narrow',
      html: () => card('Online Hostel Booking System', 'h4',
        `<div class="msgTimes">${esc(H.onlineBookingMessage)}</div>`),
    },

    // Hostels > Leave Request
    'hostels/leave-request': {
      frame: 'full',
      html: () => card('Hostel Leave Request Screen', 'h3', `
        <div class="leaveBtns">
          <button type="button" class="btn btn-sm btn-info">Leave Request</button>
          <button type="button" class="btn btn-sm btn-info">Leave Status</button>
          <button type="button" class="btn btn-sm btn-info">Leave History</button>
        </div>
        <div class="leaveArea"></div>`),
    },

    // Hostels > Hostel Vacating
    'hostels/vacating': {
      frame: 'bare',
      html: () => card('Hostel Vacating Form', 'h4', `
        <div class="redNote">
          <u>Note:</u>
          ${H.vacatingNotes.map(n => `<div>${esc(n)}</div>`).join('')}
        </div>
        <div class="vacRow">
          <div>
            <label class="vLabel" for="vacDate">Vacating Date ${star}</label>
            <input type="date" id="vacDate" class="form-control vacDate" />
          </div>
          <div>
            <label class="vLabel" for="vacType">Vacating Type ${star}</label>
            <select id="vacType" class="form-control vacType"><option value="">--select--</option></select>
          </div>
        </div>`,
        { headClass: 'withBtn', headRight: '<button type="button" class="btn btn-danger infoBtn">i</button>' }),
    },

    // Hostels > Mess Change
    'hostels/mess-change': {
      frame: 'narrow',
      html: () => card(H.messBookingTitle, 'h4',
        `<div class="linkTimes"><i class="bi bi-link" aria-hidden="true"></i> <a href="${esc(H.messChangeUrl)}">${esc(H.messChangeLinkText)}</a></div>`),
    },

    // Hostels > Summer Room-Details
    'hostels/summer-room': {
      frame: 'box',
      html: () => card('Summer Room Details', 'h3',
        `<div class="msgPlain">${esc(H.summerRoomMessage)}</div>`),
    },

    // Hostels > Mess Complaint
    'hostels/mess-complaint': {
      frame: 'box',
      html: () => card('Mess Complaint Form', 'h3', `
        <div class="redNote complaintNote">
          <u>Note:</u>
          ${H.complaintNotes.map(n => `<div>${esc(n)}</div>`).join('')}
        </div>
        <div class="complaintGrid">
          <div class="cgLeft">
            <label class="vLabel" for="cmpText">Summary of your complaint ${star}</label>
            <textarea id="cmpText" class="form-control cmpText" maxlength="${H.complaintMaxChars}"
              placeholder="Enter complaint (max ${H.complaintMaxChars} characters)"></textarea>
            <div class="cmpCount"><span class="cmpNow">0</span>/${H.complaintMaxChars}</div>
          </div>
          <div class="cgRight">
            <label class="vLabel" for="cmpFile">Upload ${star}</label>
            <input type="file" id="cmpFile" class="form-control" accept=".pdf,image/*" />
          </div>
        </div>
        <div class="text-center"><button type="button" class="btn btn-primary fw-bold">Save</button></div>`),
      init(root) {
        const t = root.querySelector('.cmpText'), n = root.querySelector('.cmpNow');
        t.addEventListener('input', () => { n.textContent = t.value.length; });
      },
    },

    // Hostels > Hostel Bonafide
    'hostels/bonafide': {
      frame: 'box',
      html: () => card('Hostel Bonafide', 'h3', `
        <div class="bonaRow">
          <label class="bonaLabel" for="bonaService">Select Service :</label>
          <select id="bonaService" class="form-select bonaSelect">
            ${H.bonafideServices.map(s => `<option>${esc(s)}</option>`).join('')}
          </select>
          <label class="bonaLabel2" for="bonaPurpose">Purpose :</label>
          <input type="text" id="bonaPurpose" class="form-control bonaPurpose" maxlength="${H.bonafidePurposeMax}" />
          <div class="bonaLeft">Remaining:<br /><span class="bonaNow">${H.bonafidePurposeMax}</span></div>
        </div>
        <div class="text-center"><button type="button" class="btn btn-primary bonaApply">Apply</button></div>
        <table class="table bonaTable">
          <colgroup><col style="width:21.83%"><col style="width:28.56%"><col style="width:16.65%"><col style="width:13.31%"><col></colgroup>
          <thead>
            <tr><th colspan="5">Request Status</th></tr>
            <tr><th>Request No</th><th>Certificate Code</th><th>Purpose</th><th>Status</th><th>Download</th></tr>
          </thead>
        </table>`, { headClass: 'tall' }),
      init(root) {
        const p = root.querySelector('.bonaPurpose'), n = root.querySelector('.bonaNow');
        p.addEventListener('input', () => { n.textContent = H.bonafidePurposeMax - p.value.length; });
      },
    },

    // Hostels > Know Your Rank (Counselling 2026)
    'hostels/counselling-rank': {
      frame: 'box',
      html: () => card('Counselling Slot Details', 'h4', `
        <table class="table table-striped table-success rankTable">
          <colgroup><col style="width:46.72%"><col></colgroup>
          <tbody>${H.counselling.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}</tbody>
        </table>`, { plain: true, bodyClass: 'rankBody' }),
    },

    // Hostels > Provisional Allotment Letter
    'hostels/provisional-allotment': {
      frame: 'notif',
      html: () => notification(H.provisionalAllotment),
    },

    // Hostels > Mess Selection 2026-2027
    'hostels/mess-selection': {
      frame: 'bare',
      html: () => card(H.messSelectionTitle, 'h4', ''),
    },
  });
})();
