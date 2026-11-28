// ===========================================================
//  VTOP Clone - Feedback sub-pages (text exactly as on the real VTOP)
// ===========================================================

const FEEDBACK_DATA = {
  totalEntries: 13,   // VTOP lists 13; the first 10 are shown on page 1
  rows: [
    ['1', 'Software Usage Policy at VIT', '1', '23-07-2025 22:01:35'],
    ['2', 'Campus Etiquette at VIT', '1', '24-07-2025 19:41:55'],
    ['3', 'FEEDBACK FORM FOR EVALUATING CATERERS SWOT ANYALYS 2025', '10', '23-09-2025 10:34:12'],
    ['4', 'FEEDBACK FORM FOR EVALUATING CATERERS SWOT ANYALYS NOV-2025', '10', '25-11-2025 21:48:11'],
    ['5', 'FEEDBACK FORM FOR EVALUATING CATERERS SWOT ANYALYS FEB - 2026', '10', '25-02-2026 19:38:30'],
    ['6', 'Software Usage Policy at VIT', '1', '08-07-2026 11:05:49'],
    ['7', 'OCI Details', '1', '19-08-2026 14:56:13'],
    ['8', 'Japanese Language Proficiency Detail for Placement', '7', '21-08-2026 09:32:47'],
    ['9', 'FEEDBACK FORM FOR EVALUATING CATERERS SWOT ANYALYS SEP- 2026', '10', '22-09-2026 12:10:03'],
    ['10', 'FEEDBACK FORM FOR EVALUATING CATERERS SWOT ANYALYS OCT- 2026', '10', '26-10-2026 16:47:32'],
  ],
  status: 'Feedback Submitted',
};

(function () {
  const { esc, card, box } = VUI;
  const F = FEEDBACK_DATA;

  const legend = [['#008000', 'Completed'], ['#ffa500', 'Pending'], ['#0000ff', 'Upcoming'], ['#ff0000', 'Closed'], ['#a52a2a', 'Partially Submitted']];
  const sortIcon = '<span class="fbSort"><i class="bi bi-caret-up-fill"></i><i class="bi bi-caret-down-fill"></i></span>';
  const rowHtml = r => `<tr>
      <td class="text-center">${esc(r[0])}</td><td class="fbTitle">${esc(r[1])}</td>
      <td class="text-center fbQ">${esc(r[2])}</td><td class="text-center fbGreen">${esc(r[3])}</td>
      <td class="text-center fbGreen">${esc(F.status)}</td>
      <td class="text-center"><a href="javascript:void(0);" class="fbEye" aria-label="View"><i class="fa fa-eye"></i></a></td>
    </tr>`;

  Object.assign(window.VTOP_PAGES, {

    // Feedback > Feedback Form
    'feedback/form': {
      frame: 'fbTop',
      html: () => card('Feedback Form', 'h3', `
        <div class="fbLegend">${legend.map(([c, t]) => `<span><i class="fa fa-circle" style="color:${c}"></i>${esc(t)}</span>`).join('')}</div>
        <div class="fbControls">
          <label class="fbShow">Show <select class="form-select form-select-sm"><option>10</option><option>25</option><option>50</option><option>100</option></select> entries</label>
          <label class="fbSearch">Search:<input type="search" class="form-control" /></label>
        </div>
        <table class="ffTable">
          <colgroup><col style="width:4.35%"><col style="width:42.28%"><col style="width:11.66%"><col style="width:17.9%"><col style="width:17.84%"><col></colgroup>
          <thead><tr>
            <th data-col="0">S.No.</th><th data-col="1">Feedback Title${sortIcon}</th><th data-col="2">No. of Questions${sortIcon}</th>
            <th data-col="3">Submitted On${sortIcon}</th><th data-col="4" class="sorted">Status${sortIcon}</th><th data-col="5">View${sortIcon}</th>
          </tr></thead>
          <tbody>${F.rows.map(rowHtml).join('')}</tbody>
        </table>
        <div class="fbFooter">
          <div class="fbInfo">Showing 1 to ${F.rows.length} of ${F.totalEntries} entries</div>
          <ul class="fbPager">
            <li class="disabled">Previous</li><li class="active">1</li><li>2</li><li>Next</li>
          </ul>
        </div>`, { bodyClass: 'fbBody' }),
      init(root) {
        const tbody = root.querySelector('.ffTable tbody'), info = root.querySelector('.fbInfo');
        let rows = F.rows.slice(), sortCol = null, asc = true, query = '';
        const toDate = s => { const [d, t] = s.split(' '); const [dd, mm, yy] = d.split('-'); return `${yy}${mm}${dd}${t}`; };
        const render = () => {
          let list = rows.filter(r => !query || r.join(' ').toLowerCase().includes(query) || F.status.toLowerCase().includes(query));
          if (sortCol !== null) {
            const key = r => sortCol === 3 ? toDate(r[3]) : (sortCol === 0 || sortCol === 2) ? Number(r[sortCol]) : String(r[sortCol] || '').toLowerCase();
            list = list.slice().sort((a, b) => (key(a) > key(b) ? 1 : key(a) < key(b) ? -1 : 0) * (asc ? 1 : -1));
          }
          tbody.innerHTML = list.length ? list.map(rowHtml).join('')
            : '<tr><td colspan="6" class="text-center">No matching records found</td></tr>';
          info.textContent = query
            ? `Showing ${list.length ? 1 : 0} to ${list.length} of ${list.length} entries (filtered from ${F.totalEntries} total entries)`
            : `Showing 1 to ${rows.length} of ${F.totalEntries} entries`;
        };
        root.querySelector('.fbSearch input').addEventListener('input', e => { query = e.target.value.trim().toLowerCase(); render(); });
        root.querySelectorAll('.ffTable th[data-col]').forEach(th => th.addEventListener('click', () => {
          const col = Number(th.dataset.col);
          if (col === 4 || col === 5) return;           // every row has the same status / view icon
          asc = sortCol === col ? !asc : true; sortCol = col;
          root.querySelectorAll('.ffTable th').forEach(h => h.classList.remove('sorted', 'desc'));
          th.classList.add('sorted'); if (!asc) th.classList.add('desc');
          render();
        }));
      },
    },

    // Feedback > Course Feedback 24x7 (this page switches the whole site to Arial on VTOP)
    'feedback/course-24x7': {
      frame: 'cfTop',
      bodyClass: 'arialPage',
      html: () => box('Course Feedback System 24x7', `
        <table class="cfPolicy">
          <colgroup><col style="width:558.4px"><col></colgroup>
          <thead><tr><th colspan="2"><u>FEEDBACK POLICY</u></th></tr></thead>
          <tbody><tr>
            <td class="cfRules"><ol>
              <li>Feedback should demonstrate that you have attended the class, considered the content and delivery of the lecture.</li>
              <li>Ensure that your feedback contains appropriate words as it reflects your attitude and values.</li>
              <li>Your feedback should be constructive so as to enhance the quality of teaching-learning process</li>
            </ol></td>
            <td class="cfExamplesCell">
              <table class="cfExamples">
                <thead><tr><th>Not Specific / Inappropriate</th><th>Specific / Appropriate</th></tr></thead>
                <tbody>
                  <tr><td><i class="fa fa-times cfNo"></i> I really enjoyed your lecture</td><td><i class="fa fa-check cfYes"></i> I really enjoyed your lecture because the topic was my field of interest</td></tr>
                  <tr><td><i class="fa fa-times cfNo"></i> The lab experiments don't have enough supporting materials</td><td><i class="fa fa-check cfYes"></i> The lab experiments don't have details about from where to refer / download relevant documents</td></tr>
                  <tr><td><i class="fa fa-times cfNo"></i> Your lecture and content is not useful</td><td><i class="fa fa-check cfYes"></i> I had difficulty in perceiving the lecture content towards the real time scenarios.</td></tr>
                </tbody>
              </table>
            </td>
          </tr></tbody>
        </table>
        <div class="cfSemester">
          <div class="cfSemLabel"><b>Semester</b><div class="cfOnly">* Only Registered Semester</div></div>
          <select class="form-select cfSelect"><option>--Choose Semester--</option></select>
        </div>`, { headClass: 'cfHead', bodyClass: 'cfBody' }),
    },
  });
})();
