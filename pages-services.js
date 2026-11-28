// ===========================================================
//  VTOP Clone - Services sub-pages
//  Text/values: SERVICES_DATA + STUDENT_INFO in dashboard-data.js.
//  Frames (pageBox classes, see dashboard.css):
//    full / box        - white panel + grey-header card
//    aTop / aTopFull / aLow / aCred / aSchol - white-header boxes on the grey page
//    profile           - the Profile card
// ===========================================================

(function () {
  const S = SERVICES_DATA, ST = STUDENT_INFO;
  const { esc, card, box, star } = VUI;

  // ---------- small builders ----------
  const field = (label, control, extra = '') =>
    `<div class="col"><label class="ciLabel">${label}${extra}</label>${control}</div>`;
  const ro = v => `<input type="text" class="form-control" value="${esc(v)}" readonly />`;
  const txt = ph => `<input type="text" class="form-control" placeholder="${esc(ph)}" />`;
  const dateGroup = () => `
    <div class="input-group">
      <input type="text" class="form-control" />
      <button type="button" class="btn ciDateBtn"><i class="fa fa-calendar"></i><i class="fa fa-caret-down"></i></button>
    </div>`;

  const stepper = steps => `
    <div class="trSteps">${steps.map((s, i) => `
      <div class="trStep"><span class="trDot">${i + 1}</span><span class="trStepLabel">${esc(s)}</span></div>`).join('')}
    </div>`;

  // Transcript: content under the two radio buttons
  const transcriptNew = () => `
    <div class="trWes">
      <i class="fa fa-hand-o-right" aria-hidden="true"></i>
      <a href="javascript:void(0);">${esc(S.transcriptWesText)}</a>
      <i class="fa fa-hand-o-left" aria-hidden="true"></i>
    </div>
    <div class="trDelivery">
      <label class="trDelLabel" for="trDelivery">Delivery Type</label>
      <select id="trDelivery" class="bs3Control trDelSelect"><option>${esc(S.transcriptDeliveryPlaceholder)}</option></select>
    </div>`;

  const transcriptPrev = () => `
    <table class="trTable">
      <colgroup>
        <col style="width:23.2px"><col style="width:95.2px"><col style="width:66.4px"><col style="width:165.6px">
        <col style="width:112px"><col style="width:103.2px"><col style="width:221.6px"><col style="width:66.4px">
        <col style="width:108px"><col>
      </colgroup>
      <thead>
        <tr><th colspan="10">Previous Requests</th></tr>
        <tr><th>Sl</th><th>Ref #</th><th>Amount</th><th>Registered On</th><th>Invoice #</th><th>Payment Due</th>
            <th>Service Requested</th><th>Address</th><th>Delivery Email</th><th>Status</th></tr>
      </thead>
      <tbody>${S.transcriptRequests.map(r => `
        <tr>
          <td>${esc(r.sl)}</td><td>${esc(r.ref)}</td><td>${esc(r.amount)}</td><td>${esc(r.registeredOn)}</td>
          <td>${esc(r.invoice)}</td><td>${esc(r.paymentDue)}</td><td class="text-center">${esc(r.service)}</td>
          <td class="text-center"><i class="bi bi-chevron-down trChevron"></i></td>
          <td>${esc(r.deliveryEmail)}</td><td class="trStatus">${stepper(r.steps)}</td>
        </tr>`).join('')}
      </tbody>
    </table>`;

  // Scholarship form: items placed exactly where they sit on the real page
  const at = (left, top, html, cls = '') => `<div class="abs ${cls}" style="left:${left}px;top:${top}px">${html}</div>`;

  Object.assign(window.VTOP_PAGES, {

    // Services > Transport Registration
    'services/transport': {
      frame: 'full',
      html: () => card('Transport Registration', 'h3', '', { noBody: true }),
    },

    // Services > PAT Registration
    'services/pat': {
      frame: 'box',
      html: () => card('PAT Registration', 'h3', `<div class="msgPlain">${esc(S.patMessage)}</div>`, { headClass: 'center' }),
    },

    // Services > Non - CDC Internship Form
    'services/non-cdc': {
      frame: 'box internship',
      html: () => card('Non - CDC Internship Form', 'h3', `
        <h4 class="ciImportant">Important Information :</h4>
        <ul class="ciNotes">${S.internshipNotes.map(n => `<li>${n}</li>`).join('')}</ul>

        <div class="ciCard ciApplicant">
          <div class="ciHead"><h4>Details of the applicant</h4><span class="ciBadge">${esc(ST.hostelType)}</span></div>
          <div class="ciBody">
            <div class="row row-cols-5 ciRow">
              ${field('Register Number', ro(ST.regNo))}
              ${field('Student Name', ro(ST.name))}
              ${field('Programme - Specialization', ro(ST.programme))}
              ${field('School', ro(ST.school))}
              ${field('Semester', `<select class="form-select"><option>${esc(ST.semester)}</option></select>`)}
              ${field('Mobile Number', ro(ST.mobile))}
              ${field('Personal Mail ID', ro(ST.personalEmail))}
            </div>
          </div>
        </div>

        <div class="ciCard ciCompany">
          <div class="ciHead"><h4>Details of the Company</h4></div>
          <div class="ciBody">
            <div class="row row-cols-4 ciRow r1">
              ${field('Company name ' + star, txt('enter company name'))}
              ${field('Company Website ' + star, txt('enter valid website'))}
              ${field('Company Domain ' + star, '<select class="form-select"><option>Select Domain</option></select>')}
              ${field('Company Location ' + star, txt('enter company location'))}
            </div>
            <div class="row row-cols-4 ciRow r2">
              ${field('Start Date ' + star, dateGroup())}
              ${field('End Date ' + star, dateGroup())}
              ${field('Duration (Days)', '<input type="text" class="form-control" placeholder="Duration in days" readonly />')}
              <div class="col"></div>
            </div>
            <div class="row row-cols-4 ciRow r3">
              ${field('Stipend per Month', txt('enter stipend amount'))}
              ${field('CTC in LPA (if applicable)', txt('example: 4 / 4.5'))}
              ${field('Offer Letter ' + star, '<input type="file" class="form-control" accept=".pdf" />', ' <small class="ciHint">Only PDF files lesser than 2 MB are allowed</small>')}
              <div class="col"></div>
            </div>
            <div class="row row-cols-4 ciRow r4">
              ${field('HR Name ' + star, txt('enter HR name'))}
              ${field('HR Email ' + star, txt('enter HR email'))}
              ${field('HR Mobile', txt('enter 10-digit mobile'))}
              ${field('Preferred Hostel Vacating Date ' + star, dateGroup())}
            </div>
          </div>
        </div>

        <div class="ciCard ciDecl">
          <div class="ciHead"><h4>Declaration</h4></div>
          <div class="ciBody">
            <label class="ciDeclText"><input type="checkbox" /> ${S.internshipDeclaration}</label>
            <div class="text-center"><button type="button" class="btn btn-primary fw-bold">Submit</button></div>
          </div>
        </div>`, { bodyClass: 'ciOuter' }),
    },

    // Services > Transcript Request (Apply New / Previous Requests)
    'services/transcript': {
      frame: 'aTop',
      html: () => box('Transcript Application', `
        <label class="trRadio trR1"><input type="radio" name="trMode" value="new" /> Apply New</label>
        <label class="trRadio trR2"><input type="radio" name="trMode" value="prev" /> Previous Requests</label>
        <div class="trContent"></div>`, { bodyClass: 'trBody' }),
      init(root) {
        const body = root.querySelector('.trBody'), content = root.querySelector('.trContent');
        root.querySelectorAll('input[name=trMode]').forEach(r => r.addEventListener('change', () => {
          body.classList.remove('mode-new', 'mode-prev');
          body.classList.add('mode-' + r.value);
          content.innerHTML = r.value === 'new' ? transcriptNew() : transcriptPrev();
        }));
      },
    },

    // Services > Achievements
    'services/achievements': {
      frame: 'aTopFull',
      html: () => box(S.achievementsTitle, `
        <table class="achTable">
          <colgroup><col style="width:36.08%"><col style="width:35.06%"><col></colgroup>
          <thead><tr><th>Activity Year</th><th>Active From</th><th>Active Till</th></tr></thead>
          <tbody><tr><td colspan="3" class="achNone">No Activity found</td></tr></tbody>
        </table>
        <div class="achNote">Note:</div>
        <ul class="achList">${S.achievementsNotes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>`,
        { headClass: 'small', bodyClass: 'achBody' }),
    },

    // Services > Programme Migration
    'services/migration': {
      frame: 'aTop',
      html: () => box('Programme Migration', `<div class="aMsg15">${esc(S.migrationMessage)}</div>`, { bodyClass: 'migBody' }),
    },

    // Services > Late Hour Request
    'services/late-hour': {
      frame: 'full',
      html: () => card('Late Hour Permission Screen', 'h3', `
        <div class="lateBtns">
          <button type="button" class="btn btn-info">Request Permission</button>
          <button type="button" class="btn btn-info">Request Status</button>
          <button type="button" class="btn btn-info">Permissions History</button>
        </div>`),
    },

    // Services > Final Year Registration
    'services/final-year': {
      frame: 'aLow',
      html: () => box(S.finalYearTitle, `<div class="aMsg15">${esc(S.finalYearMessage)}</div>`, { bodyClass: 'fyBody' }),
    },

    // Services > Certificate Upload
    'services/certificate-upload': {
      frame: 'aTop',
      html: () => box('Freshers Certificate Upload Process', `
        <div class="frNote">${esc(S.freshersNote)}</div>
        <div class="frLines">${S.freshersLines.map(l => `<div>${esc(l)}</div>`).join('')}</div>`, { bodyClass: 'frBody' }),
    },

    // Services > eSanad Request
    'services/esanad': {
      frame: 'box',
      html: () => card('eSanad / TN HRD attestation - Request', 'h3',
        `<div class="esMsg">${esc(S.esanadMessage)}</div><div class="esRule"></div>`),
    },

    // Services > Profile
    'services/profile': {
      frame: 'profile',
      html: () => `
        <div class="prCard">
          <div class="prTop">
            <div class="prCol1">
              <div class="prPhoto"><img src="${esc(ST.photo)}" alt="" /></div>
              <div class="prName">${esc(ST.name)}</div>
            </div>
            <div class="prInfoGrid">
              <div class="prField prReg"><span class="prLabel">REGISTER NUMBER:</span> <span class="prValue">${esc(ST.regNo)}</span></div>
              <div class="prField prEmail"><span class="prLabel">VIT EMAIL:</span> <span class="prValue">${esc(ST.vitEmail)}</span></div>
              <div class="prField prProg"><span class="prLabel">PROGRAM &amp; BRANCH:</span> <span class="prValue">${esc(ST.programBranch)}</span></div>
              <div class="prField prSchool"><span class="prLabel">SCHOOL NAME:</span> <span class="prValue">${esc(ST.schoolName)}</span></div>
            </div>
          </div>
          <div class="prBars">${S.profileSections.map(sec => `
            <div class="prItem">
              <div class="prBar" role="button" tabindex="0" aria-expanded="false">
                <span class="prIcon"><i class="fa ${sec.icon}" aria-hidden="true"></i></span>
                <span class="prBarText">${esc(sec.title)}</span>
                <i class="bi bi-chevron-up prChevron" aria-hidden="true"></i>
              </div>
              <div class="prPanel" hidden>
                <div class="prTableWrap">
                  <table class="prTable">
                    <colgroup><col style="width:${sec.labelWidth}"><col></colgroup>
                    <tbody>${sec.rows.map(([k, v]) => k === '#'
                      ? `<tr class="prSub"><td colspan="2">${esc(v)}</td></tr>`
                      : `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}
                    </tbody>
                  </table>
                  ${sec.photo ? `<img class="prProctorPhoto" src="${esc(sec.photo)}" alt="" />` : ''}
                </div>
              </div>
            </div>`).join('')}
          </div>
        </div>`,
      // One section open at a time, like VTOP's accordion.
      init(root) {
        const items = [...root.querySelectorAll('.prItem')];
        const toggle = item => {
          const opening = item.querySelector('.prPanel').hidden;
          items.forEach(i => {
            const open = i === item && opening;
            i.classList.toggle('open', open);
            i.querySelector('.prPanel').hidden = !open;
            i.querySelector('.prBar').setAttribute('aria-expanded', open);
            const ch = i.querySelector('.prChevron');
            ch.classList.toggle('bi-chevron-down', open);
            ch.classList.toggle('bi-chevron-up', !open);
          });
        };
        items.forEach(item => {
          const bar = item.querySelector('.prBar');
          bar.addEventListener('click', () => toggle(item));
          bar.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(item); } });
        });
      },
    },

    // Services > Credentials
    'services/credentials': {
      frame: 'aCred',
      html: () => box('Credentials', `
        <table class="crTable crT1">
          <colgroup><col style="width:134.4px"><col style="width:480.8px"><col style="width:285.6px"><col style="width:156.8px"><col></colgroup>
          <thead><tr><th>Account</th><th>User Name</th><th>Default Credentials</th><th>URL</th><th>Support Mail</th></tr></thead>
          <tbody><tr>
            <td class="fw-bold">Gmail</td><td>${esc(ST.vitEmail)}</td><td>-</td>
            <td><a href="javascript:void(0);" class="crLink">Click here</a></td><td>${esc(S.credentials.support)}</td>
          </tr></tbody>
        </table>
        <div class="crMoodle"><u>For Moodle Credentials: </u>Please enter only the Registration Number as user name in the link <a href="javascript:void(0);" class="crBoldLink">Click here</a>. Mail with instructions will be sent to your VIT email ID</div>
        <h3 class="crH3">Microsoft Teams - Credentials</h3>
        <table class="crTable crT2">
          <colgroup><col style="width:138.4px"><col style="width:276px"><col></colgroup>
          <thead><tr><th>Account</th><th>Microsoft Teams Login</th><th>Microsoft Teams Password</th></tr></thead>
          <tbody><tr>
            <td>Microsoft Teams</td>
            <td><a href="${esc(S.teamsLogin)}" class="crPlain">${esc(S.teamsLogin)}</a></td>
            <td><a href="javascript:void(0);" class="crPlain">CTS Password Reset Portal</a></td>
          </tr></tbody>
        </table>
        <div class="crNote"><b>NOTE:</b> username is respective VIT email ID.</div>`, { bodyClass: 'crBody' }),
    },

    // Services > Dayboarder Info
    'services/dayboarder': {
      frame: 'full',
      html: () => card('Dayboarder Information', 'h3', `
        <div class="dbLines">
          <h4 class="db1"><code><u>${esc(S.dayboarder.heading)}</u></code></h4>
          <h4 class="db2"><code>${esc(S.dayboarder.venue)}</code></h4>
          <h4 class="db3"><code>${esc(S.dayboarder.timings)}</code></h4>
          <h3 class="db4"><code><b>${esc(S.dayboarder.contact)}</b></code></h3>
        </div>`),
    },

    // Services > Acknowledgement View
    'services/acknowledgement': {
      frame: 'box',
      html: () => card('ACKNOWLEDGMENT DETAILS', 'h3', `<div class="msgPlain">${esc(S.ackMessage)}</div>`, { bodyClass: 'ackBody' }),
    },

    // Services > Student Bank Info
    'services/bank': {
      frame: 'aLow',
      html: () => box('STUDENT BANK INFORMATION', `
        <table class="bkTable">
          <colgroup><col style="width:499.2px"><col></colgroup>
          <tbody>
            <tr class="r1"><td>Application Number</td><td class="fw-bold">${esc(ST.bankApplicationNo)}</td></tr>
            <tr class="r2"><td>Bank Holder Name</td><td><input type="text" class="bs3Control" /></td></tr>
            <tr class="r3"><td>Relationship Type</td><td><select class="form-select bkSelect"><option>---Select---</option></select></td></tr>
            <tr class="r4"><td>Account Number</td><td><input type="text" class="bs3Control" /></td></tr>
            <tr class="r5"><td>Re-Enter Account Number</td><td><input type="text" class="bs3Control" /></td></tr>
            <tr class="r6"><td>IFSC Code</td><td><div class="bkIfsc"><input type="text" class="bs3Control" /><button type="button" class="btn bs3Primary">Search</button></div></td></tr>
            <tr class="r7"><td>Bank Details</td><td></td></tr>
            <tr class="r8"><td>Click Here to Upload Bank Passbook / Statement <span class="bkMax">[Max. 1 MB]</span></td><td><input type="file" class="form-control bkFile" /></td></tr>
          </tbody>
        </table>
        <div class="bkSave"><button type="button" class="btn bs3Success"><i class="fa fa-check"></i> Save</button></div>`,
        { color: 'success', bodyClass: 'bkBody' }),
    },

    // Services > My Scholarships
    'services/scholarships': {
      frame: 'aSchol',
      html: () => box('Students Scholarship Details', `
        ${at(10.4, 23.1, 'REG.NO:')}
        ${at(206.4, 23.1, esc(ST.regNo))}
        ${at(500, 23.1, 'STUDENT NAME:')}
        ${at(696, 23.1, esc(ST.name))}
        ${at(10.4, 86.3, 'BRANCH :')}
        ${at(208.8, 86.3, esc(ST.branch))}
        ${at(506.4, 86.3, 'PROGRAMME :')}
        ${at(704, 86.3, esc(ST.programmeName))}
        ${at(10.4, 148.8, 'SCHOLARSHIP NAME :', 'scLbl1')}
        ${at(208.8, 148.8, '<input type="text" class="form-control scInput" />')}
        ${at(506.4, 148.8, 'SCHOLARSHIP AMOUNT :', 'scLbl3')}
        ${at(704, 148.8, '<input type="text" class="form-control scInput" />')}
        ${at(10.4, 224, 'ORGANIZATION TYPE (FROM WHERE SCHOLARSHIP IS RECEIVED):', 'scLbl1')}
        ${at(208.8, 224, '<select class="form-control scInput"><option>--Select--</option></select>')}
        ${at(506.4, 224, 'NAME AND ADDRESS OF THE ORGANIZATION:', 'scLbl3')}
        ${at(704, 224, '<textarea class="form-control scArea"></textarea>')}
        ${at(10.4, 356.8, 'SCHOLARSHIP RECEVIED DATE:', 'scLbl1')}
        ${at(208.8, 356.8, '<input type="text" class="form-control scInput" />')}
        ${at(506.4, 356.8, 'UPLOAD PROOF (Only PDF type, size &lt;=2MB) :', 'scLbl3')}
        ${at(704, 356.8, '<input type="file" class="scFile" accept=".pdf,image/*" />')}
        ${at(704, 383.9, 'Only PDF and image files are allowed. The file size must be less than or equal to 2MB.', 'scHint')}
        ${at(560, 446.4, '<button type="button" class="btn btn-primary">Submit</button>')}
        <table class="scTable" style="left:10.4px;top:545.6px">
          <colgroup><col style="width:63.2px"><col style="width:173.6px"><col style="width:237.6px"><col style="width:310.4px"><col style="width:243.2px"><col></colgroup>
          <thead><tr><th>Sl.No</th><th>Scholarship Name</th><th>Scholarship Source Name</th><th>Scholarship Source Name Address</th><th>Scholarship Recevied Date</th><th>Download File</th></tr></thead>
        </table>
        <div class="scNone">No Records Found</div>`, { boxClass: 'schol', bodyClass: 'scBody' }),
    },
  });
})();
