// ===========================================================
//  VTOP Clone - SAP/IR sub-pages (text exactly as on the real VTOP)
// ===========================================================

(function () {
  const { esc, card, box } = VUI;

  const fieldCol = (label, control, extra = '') =>
    `<div class="col"><label class="irLabel">${esc(label)}</label>${control}${extra}</div>`;
  const input = () => '<input type="text" class="form-control" />';
  const date = () => '<input type="date" class="form-control" />';
  const select = first => `<select class="form-select"><option>${esc(first)}</option></select>`;
  const docs = () => fieldCol('Documents', '<input type="file" class="form-control" accept=".pdf" />',
    '<div class="irHint">Upload your Documents within 20MB in .pdf format</div>');
  const submit = () => `<div class="text-center irSubmitWrap">
      <button type="button" class="btn btn-success irSubmit"><i class="bi bi-check-circle-fill"></i> Submit</button>
    </div>`;

  Object.assign(window.VTOP_PAGES, {

    // SAP/IR > SAP Project
    'sapir/sap-project': {
      frame: 'aWide',
      html: () => box('SAP Dashboard', `
        <table class="sapTable">
          <colgroup><col style="width:374.4px"><col style="width:499.2px"><col style="width:306.4px"><col></colgroup>
          <thead><tr><th>Applied On</th><th>Payment Status</th><th>IR Status</th><th>Remarks</th></tr></thead>
        </table>
        <div class="sapRule"></div>
        <button type="button" class="btn btn-primary sapApply">Apply</button>`,
        { headClass: 'slim', bodyClass: 'sapBody' }),
    },

    // SAP/IR > Apply Credit Transfer
    'sapir/credit-transfer': {
      frame: 'box',
      html: () => card('SAP Credit Transfer Dashboard', 'h4',
        '<div class="text-center ctWrap"><button type="button" class="btn btn-primary">Apply</button></div>'),
    },

    // SAP/IR > Student Inbound Request
    'sapir/inbound': {
      frame: 'bareTop',
      html: () => card('Student Inbound Request Form', 'h3', `
        <ul class="irNotes inNotes">
          <li>Documents Upload: 1.Official Invitation, 2.Nomination form, 3.Passport copy, 4.Visa copy, 5.Any other support documents (1-5 documents)</li>
        </ul>
        <div class="row row-cols-4 irRow">
          ${fieldCol('Home Institution Name', input())}
          ${fieldCol('Country', select('Choose the country'))}
          ${fieldCol('From Date', date())}
          ${fieldCol('To Date', date())}
          ${fieldCol('Passport Number', input())}
          ${fieldCol('Passport Issue Date', date())}
          ${fieldCol('Passport Expire Date', date())}
          ${fieldCol('Visa Number', input())}
        </div>
        <div class="row row-cols-3 irRow irRow3">
          ${fieldCol('Visa Type', input())}
          ${fieldCol('Study System', select('Choose'))}
          ${docs()}
        </div>
        ${submit()}`, { bodyClass: 'irBody inBody' }),
    },

    // SAP/IR > Student Outbound Request
    'sapir/outbound': {
      frame: 'bareTop',
      html: () => card('Student Outbound Request Form', 'h3', `
        <div class="irRadios">
          <label><input type="radio" name="outType" value="sap" /> SAP</label>
          <label><input type="radio" name="outType" value="other" checked /> Other than SAP</label>
        </div>
        <ul class="irNotes outNotes">
          <li>Documents Upload: 1.Official Invitation, 2.Passport copy, 3.Visa copy, 4.Funding by VIT / External Funding, If yes please attach Funding sanction letter, 5.Any other support documents (1-5 documents)</li>
          <li>Document should be single pdf format.</li>
          <li>Document Re-Uploading is not permitted.</li>
        </ul>
        <div class="row row-cols-4 irRow">
          ${fieldCol('Host Institution Name', input())}
          ${fieldCol('Department Name', input())}
          ${fieldCol('Address', input())}
          ${fieldCol('Country', select('Choose the country'))}
          ${fieldCol('Start Date', date())}
          ${fieldCol('End Date', date())}
          ${fieldCol('Internal Supervisor', select('--Select--'))}
          ${docs()}
          ${fieldCol('Purpose', select('Choose the Purpose'))}
        </div>
        ${submit()}`, { bodyClass: 'irBody outBody' }),
    },
  });
})();
