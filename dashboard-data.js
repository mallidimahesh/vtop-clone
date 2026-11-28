// ===========================================================
//  VTOP Clone - dashboard data
//  Everything shown on dashboard.html comes from here.
//  Values below are your real details from VTOP. Edit freely.
// ===========================================================

const DASHBOARD_DATA = {

  student: {
    regNo: '24BCE0386',                  // team lead's register number
    role: 'STUDENT',
    photo: 'images/student-photo.jpg',   // your photo (kept on purpose)
  },

  semester: 'FALLSEM2026-27',

  // [code, course name, type, attendance %]  (status is worked out from the %)
  courses: [
    ['BCSE102L', 'Structured and Object-Oriented Programming',     'TH', 35.0],
    ['BCSE102P', 'Structured and Object-Oriented Programming Lab', 'LO', 45.0],
    ['BCSE355L', 'Cloud Architecture Design',                      'TH', 33.0],
    ['BFRE101L', 'French I',                                       'TH', 66.0],
    ['BITE303L', 'Operating Systems',                              'TH', 37.0],
    ['BITE303P', 'Operating Systems Lab',                          'LO', 74.0],
    ['BITE305L', 'Computer Networks',                              'TH', 38.0],
    ['BITE305P', 'Computer Networks Lab',                          'LO', 86.0],
    ['BITE306L', 'Theory of Computation',                          'TH', 35.0],
    ['BSTS301P', 'Advanced Competitive Coding - I',                'SS', 41.0],
  ],
  attendanceGoodFrom: 75,   // below this the row shows "Critical - must improve"

  cgpa: {
    totalRequired: '162',
    earned: '94.0',
    current: '9.04',
    bridge: '2.0',
    nonGradedCore: '9.0',
    placement: 'Eligible For Placement',
  },

  // [course name, title, last date, uploaded]
  digitalAssignments: [],

  // [feedback, category, status]
  feedback: [
    ['FEEDBACK FORM FOR EVALUATING CATERERS SWOT ANYALYS NOV- 2026', 'General', 'Completed'],
    ['FEEDBACK FORM FOR EVALUATING CATERERS SWOT ANYALYS OCT- 2026', 'General', 'Completed'],
    ["UG-Chancellor's Dinner & Farewell Registration #Class of 2027", 'Events', 'Not Completed'],
    ['FEEDBACK FORM FOR EVALUATING CATERERS SWOT ANYALYS SEP- 2026', 'General', 'Completed'],
    ['Japanese Language Proficiency Detail for Placement', 'General', 'Completed'],
  ],

  // Events are placed relative to today (0 = today, 1 = tomorrow ...),
  // so the panel always looks current on the day you demo it.
  events: [
    { dayOffset: 1, title: 'CASA: A session mental well being', category: 'Social Awareness',
      club: 'Vit Model United Nations Society (VITMUN)' },
  ],
  forthcomingDays: 5,

  spotlight: [
    { name: 'Academics', items: [
      'Policy on Outcome Attainment',
      'Outcome Based Education (OBE) Handbook',
      'Watch for more information on Minors, Honors and Double Majors under ACE CURRICULUM !',
    ]},
    { name: 'Events', items: [
      'HOSTEL VACATING CONSENT FORM AFTER COMPLETION OF THE COURSE',
      'EXTERNAL PARTICIPATION FORM',
    ]},
    { name: 'Academic Research', items: [
      'Coursework Syllabus',
      'Standard Operating Procedure',
      'Downloadable Formats for Students',
    ]},
    { name: 'SpoRIC', items: [
      "Research Facility Portal - Charges for Internal User's",
      "Research Facility Portal - User Manual for Internal User's",
    ]},
    { name: 'Others', items: [
      'Day Boarder & Day Scholar Application',
      'Hostel Vacating Consent Form For Projects/Interships',
      'Hostel Admission Request Form for Day Scholars',
    ]},
  ],
};

// ===========================================================
//  Hostels pages - text and values exactly as on the real VTOP
//  (taken from your screenshots; edit here if anything changes)
// ===========================================================
const HOSTEL_DATA = {
  onlineBookingMessage: 'Course(s) not registered.',
  messBookingTitle: 'Mess Booking (2024 - 25)',
  messChangeLinkText: 'Click here to proceed mess change',
  messChangeUrl: 'https://vconnect.vit.ac.in/vtopconnect/login',
  summerRoomMessage: 'Bookings not found',

  vacatingNotes: [
    '1. Upload proof of Parent Consent and Internship letter duly attested by Project Guide or HoD.',
    '2. File Size should be less than or equal to 10MB & Accept Only pdf.',
  ],

  complaintNotes: [
    '1. Please note that the mess complaint will be taken into account for your current dining caterer.',
    '2. A maximum of two complaints can be submitted per month.',
    '3. Only PDF or Image files up to 5MB are accepted.',
  ],
  complaintMaxChars: 200,

  bonafideServices: ['Address Proof'],
  bonafidePurposeMax: 100,

  counselling: [
    ['Counselling Rank', '867'],
    ['Group', 'GP2'],
    ['Slot', '1'],
    ['Report Time', '08:31 AM'],
    ['Venue', 'ANNA AUDITORIUM'],
    ['Counseling Date', '08-Mar-2026'],
  ],
  messSelectionTitle: 'Counselling Mess Selection [ 2026 - 27 ]',

  // Provisional Allotment Letter shows VTOP's error notification
  provisionalAllotment: {
    title: 'VTOP Notification:',
    info: 'Sorry, Unable to process your request.',
    danger: 'Kindly contact HELP DESK (SDC) helpdesk.sdc@vit.ac.in',
  },
};

// ===========================================================
//  Services pages - text and values exactly as on the real VTOP.
//  STUDENT_INFO holds the team lead's details (shared with his OK);
//  images/student-photo.jpg is YOUR photo (kept on purpose),
//  images/proctor-photo.jpg is his proctor's.
// ===========================================================
const STUDENT_INFO = {
  regNo: '24BCE0386',
  name: 'ANUGU HITHEN CHANDRA HARSHA',
  programme: 'B.Tech. - Electronics and Communication Engineering',
  programBranch: 'BTECH - Electronics and Communication Engineering',
  branch: 'BTECH',
  programmeName: 'Electronics and Communication Engineering',
  school: 'SCORE',                       // TODO: from his Non-CDC screenshot
  schoolName: 'School of Electronics Engineering',
  semester: 'Winter Semester 2026-27',
  mobile: '7305946577',
  personalEmail: 'mallidijayanthreddy1234@gmail.com',   // TODO: from his Non-CDC screenshot
  vitEmail: 'anugu.hithen2024@vitstudent.ac.in',
  photo: 'images/student-photo.jpg',
  hostelType: 'HOSTELER',
  bankApplicationNo: '2024027990',
};

const SERVICES_DATA = {
  patMessage: 'You are not eligible for PAT Registration.',

  internshipNotes: [
    'For B.Tech Students, who arrange an internship on their own may pursue it <b>only after withdrawing from the placement process.</b>',
    'For PG Students, <b>withdrawal from placements is not mandatory.</b> For a 1-year internship, the first half of the capstone project is counted.',
    'For Students, who already hold a CDC offer can also apply and must withdraw. The earlier offer is not canceled. If failed to accept the earlier offer selected through CDC, they must do one additional course.',
    'Students with pending courses or credits are not eligible for Non-CDC internships.',
  ],
  internshipDeclaration: '<b>I hereby voluntarily withdraw from the CDC placement process and declare that this form is filled to the best of my knowledge.</b> I will attend all periodic online reviews and the final on-campus review, and follow standard project thesis procedures. Also, I acknowledge that no OD will be granted for this internship and any false information may lead to the immediate cancellation of this approval.',

  transcriptWesText: 'For applying WES-US/Canada, Click here',
  transcriptDeliveryPlaceholder: '-- Choose Delivery Mode --',
  transcriptRequests: [
    { sl: '1', ref: 'SR00081099', amount: 'INR 150', registeredOn: '10-Mar-2026 09:35 PM', invoice: 'VL2600163471',
      paymentDue: '17-Mar-2026', service: '- Semester Wise Transcript(1)', deliveryEmail: '-',
      steps: ['Registartion', 'Processing', 'Printing', 'Delivery'] },
  ],

  achievementsTitle: 'Special Achievers Award (Only In Reputed International Participations ) And Achievers Award',
  achievementsNotes: [
    'Please upload two photos together when your filling for Achievers and Special Achievers',
    'For any further clarifications please write to director.sw@vit.ac.in',
  ],

  migrationMessage: 'Applicable only for first year B.Tech. students except B.Tech Health Sciences and Technology and B.Tech Computer Science and Engineering and Business Systems.!...',

  finalYearTitle: 'Outgoing Student Information (2026 Batch) for VIT Alumni Association (VITAA) for VITAA database',
  finalYearMessage: 'Only for Final Year Students',

  freshersNote: 'Note: Contact ugadmission@vit.ac.in for any queries.',
  freshersLines: [
    '2020 batch: Deadline for Certificate upload is over.',
    '2021 batch: Use payment portal "https://admissions.vit.ac.in/payment/freshers" to upload the certificates.',
  ],

  esanadMessage: 'You are not eligible to apply',

  // Profile > expandable sections. ['#', 'TEXT'] = blue sub-header row.
  profileSections: [
    { icon: 'fa-address-book-o', title: 'PERSONAL INFORMATION', labelWidth: '30%', rows: [
      ['APPLICATION NUMBER', '2024027990'],
      ['STUDENT NAME', 'ANUGU HITHEN CHANDRA HARSHA'],
      ['DATE OF BIRTH', '13-Mar-2007'],
      ['GENDER', 'MALE'],
      ['NATIVE LANGUAGE', 'TELUGU'],
      ['NATIVE STATE', 'TAMIL NADU'],
      ['BLOOD GROUP', 'O+'],
      ['PHYSICALLY CHALLENGED', 'NO'],
      ['COMMUNITY', 'OC'],
      ['RELIGION', 'HINDU'],
      ['CASTE', ''],
      ['NATIONALITY', 'INDIAN'],
      ['HOSTELLER', 'HOSTELLER'],
      ['AADHAR NUMBER', '0'],
      ['MOBILE NUMBER', '7305946577'],
      ['#', 'CURRENT ADDRESS'],
      ['STREET NAME', 'SD20, SYLVAN COUNTY'],
      ['AREA NAME', 'MAHINDRA WORLD CITY'],
      ['CITY', 'CHENGALPET'],
      ['STATE', 'TAMIL NADU'],
      ['COUNTRY', 'INDIA'],
      ['PINCODE', '603002'],
      ['PHONE NUMBER[LAND LINE]', '0442662427'],
      ['EMAIL', 'anugu.anilkumar@gmail.com'],
      ['#', 'PERMANENT ADDRESS'],
      ['STREET NAME', 'SD20, SYLVAN COUNTY'],
      ['AREA NAME', 'MAHINDRA WORLD CITY'],
      ['CITY', 'CHENGALPET'],
      ['STATE', 'TAMIL NADU'],
      ['COUNTRY', 'INDIA'],
      ['PINCODE', '603002'],
      ['PHONE NUMBER[LAND LINE]', '0442662427'],
      ['EMAIL', 'anugu.anilkumar@gmail.com'],
      ['FRIEND MOBILE NUMBER', '9791491219'],
    ]},
    { icon: 'fa-graduation-cap', title: 'EDUCATIONAL INFORMATION', labelWidth: '30%', rows: [
      ['APPLIED DEGREE', 'UG'],
      ['EDUCATIONAL QUALIFICATION', '12TH/INTERMEDIATE'],
      ['BRANCH / GROUP STUDIED', 'MATHS ,PHYSICS CHEMISTRY, COMPUTER'],
      ['SCHOOL NAME', 'SRI CHAITANYA'],
      ['MEDIUM OF STUDY', 'ENGLISH'],
      ['BOARD / UNIVERSITY', 'CENTRAL BOARD OF SECONDARY EDUCATION'],
      ['REGISTER NO/ ROLL NO', '20611902'],
      ['CLASS OBTAINED', 'FIRST'],
      ['YEAR OF PASSING/ PASSED', '2024'],
      ['MONTH OF PASSING/ PASSED', 'MAY'],
      ['#', 'SCHOOL / COLLEGE ADDRESS'],
      ['AREA NAME', 'POONAMALLEE'],
      ['CITY / DISTRICT NAME', 'CHENNAI'],
      ['STATE NAME', 'TAMIL NADU'],
      ['PINCODE / ZIPCODE', '600072'],
      ['PHONE NUMBER[LAND LINE]', ''],
      ['BREAK IN STUDY', 'NO'],
      ['REASON', '-'],
    ]},
    { icon: 'fa-users', title: 'FAMILY INFORMATION', labelWidth: '30%', rows: [
      ['NO.OF.BROTHERS', '0'],
      ['NO.OF.SISTERS', '1'],
      ['IF BROTHER/SISTER STUDYING IN VIT', 'NO'],
      ['STUDYING DETAILS', '-'],
      ['IF BROTHER/SISTER STUDIED IN VIT', 'NO'],
      ['STUDIED DETAILS', '-'],
      ['#', 'FATHER DETAILS'],
      ['FATHER NAME', 'ANUGU ANIL KUMAR'],
      ['QUALIFICATION', 'M.TECH'],
      ['OCCUPATION', 'PRIVATE'],
      ['ORGANIZATION', 'MAHINDRA &MAHINDRA'],
      ['EMP.ID(IF EMPLOYED IN VIT)', ''],
      ['MOBILE NUMBER', '9940046577'],
      ['EMAIL', 'anugu.anilkumar@gmail.com'],
      ['ANNUAL INCOME', '200001 TO 300000'],
      ['OFFICIAL ADDRESS(AREA NAME)', 'MRV, MAHINDRA WORLD CITY'],
      ['STATE', 'TAMIL NADU'],
      ['CITY/DISTRICT', 'CHENGALPET'],
      ['PINCODE/ZIPCODE', '603002'],
      ['PHONE NUMBER[LAND LINE]', '04467447414'],
      ['DESIGNATION', 'PRINCIPAL ENGINEER'],
      ['#', 'MOTHER DETAILS'],
      ['NAME', 'ANUGU SWETHA'],
      ['QUALIFICATION', 'MCA'],
      ['OCCUPATION', 'HOME MAKER'],
      ['ORGANIZATION', 'NA'],
      ['EMP.ID(IF EMPLOYED IN VIT)', 'NA'],
      ['MOBILE NUMBER', '9791491219'],
      ['EMAIL', 'anuguswetha123@gmail.com'],
      ['ANNUAL INCOME', '<50000'],
      ['OFFICIAL ADDRESS(AREA NAME)', 'NA'],
      ['CITY/DISTRICT', 'CHENGALPET'],
      ['STATE', 'TAMIL NADU'],
      ['PINCODE/ZIPCODE', '603002'],
      ['PHONE NUMBER[LAND LINE]', '04467447414'],
      ['DESIGNATION', 'NA'],
      ['GUARDIAN INFO', 'PARENT'],
    ]},
    { icon: 'fa-user-circle-o', title: 'PROCTOR INFORMATION', labelWidth: '34.3%', photo: 'images/proctor-photo.jpg', rows: [
      ['FACULTY ID', '19685'],
      ['FACULTY NAME', 'SURAJ PRAKASH SAHOO'],
      ['FACULTY DESIGNATION', 'Assistant Professor Sr. Grade 1'],
      ['SCHOOL', 'School of Electronics Engineering'],
      ['CABIN', 'CBMR 104G'],
      ['FACULTY DEPARTMENT', 'Department of Embedded Technology'],
      ['FACULTY EMAIL', 'surajprakash.sahoo@vit.ac.in'],
      ['FACULTY INTERCOM', ''],
      ['FACULTY MOBILE NUMBER', '8249964895'],
    ]},
    { icon: 'fa-home', title: 'HOSTEL INFORMATION', labelWidth: '22%', rows: [
      ['Application Number', '2024027990'],
      ['Register Number', '24BCE0386'],
      ['Block Name', 'NETAJI SUBHAS CHANDRA BOSE BLOCK (L - Block )'],
      ['Room No.', '230'],
      ['Bed Type', '6- BED -AC'],
      ['Mess Information', 'Special Mess - RRC-LS-SHREE RAJA RAJESHWARI CATERING PVT LTD [L BLOCK]'],
    ]},
  ],

  credentials: { support: 'helpdesk.cts@vit.ac.in' },
  teamsLogin: 'https://www.office.com',

  dayboarder: {
    heading: 'Visiting Hours',
    venue: 'Venue : Student welfare office [MB-102]',
    timings: 'Timings : MON - SAT [09:30 AM to 05:30PM]',
    contact: 'Contact Student Welfare Office',
  },

  ackMessage: 'Sorry, Invalid Application No.',
};
