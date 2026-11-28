// ===========================================================
//  VTOP Clone - menu bar dropdowns (mega menus)
//  Each menu is a list of columns, exactly as laid out on VTOP.
//  A heading is written as  ['#', 'icon', 'Heading text'];
//  anything else is a menu item.
//  To make an item open a page, add it to MENU_PAGES below.
// ===========================================================

const MENUS = {

  Academics: [
    [['#', 'fa-book', 'General'], 'My Curriculum', 'HOD and Dean Info', 'Faculty Info', 'Biometric Info',
     'Class Messages', 'Regulation', 'Minor/ Honour', 'Time Table', 'Class Attendance'],
    ['Course Page Consolidated', 'Digital Assignment Upload', 'QCM View', 'Outcome SET Conference',
     'Co-Extra Curricular', 'Academics Calendar', 'Course Registration Allocation', 'Project Course',
     'Project Mark View', 'Apaar ID Upload'],
    ['Graduated information', ['#', 'fa-hourglass-half', 'PAT'], 'CDC Wishlist', ['#', 'fa-paw', 'Proctor'],
     'Proctor Details', 'Proctor Message', ['#', 'fa-book', 'Course Registration'], 'WishList',
     'Course Withdraw', 'EXC Registration'],
    ['MOOC Registration', 'Industrial Internship', 'Project', 'SET Conference Registration',
     'Registration Schedule', ['#', 'fa-columns', 'Project Proposal'], 'Faculty Open Project'],
  ],

  Examinations: [
    [['#', 'fa-book', 'General'], 'Exam Schedule', 'Marks', 'Grades', 'Grade History', 'Regular Paper See/Rev',
     'Additional Learning', 'MOOC File upload', 'Project File Upload', 'ECA File Upload'],
    ['EPT schedule', 'Re-Exam Application', 'Code of Conduct',
     ['#', 'fa-hourglass-half', 'Arrear - Regular Arrear / ReFAT'], 'Registration', 'Registration Details',
     'Exam Schedule', 'Grade View', 'Paper See/Rev', ['#', 'fa-dot-circle-o', 'Online Examinations'],
     'Comprehensive Exam'],
    ['Question Preview', 'Exam Information', ['#', 'fa-hourglass-half', 'Make-up Exam'], 'Registration',
     'ME Exam Schedule'],
  ],

  Admissions: [
    [['#', 'fa-asterisk', 'General'], 'Freshers Certificate Upload'],
  ],

  Finance: [
    [['#', 'fa-money', 'Online Payments'], 'Payments', 'Wallet Amount Add', 'Payment Receipts',
     'Fees Intimation', 'Online Transfer', 'Library Due', 'Refund Request - Student'],
  ],

  Events: [
    [['#', 'fa-book', 'General'], 'SixSigma Certificate', 'Certificate Download',
     ['#', 'fa-dot-circle-o', 'University Day'], 'eCertificates', ['#', 'fa-graduation-cap', 'Convocation'],
     'Registration', ['#', 'fa-trophy', 'SW Events'], 'Club/Chapter Enrollment', 'Event Requisition'],
    ['Event Attendance', 'Event Registration', ['#', 'fa-life-ring', 'Riviera'], 'Event Proposal Form',
     ['#', 'fa-rocket', 'Gravitas'], 'Gravitas Proposal Form', 'graVITas Certificate'],
  ],

  'SAP/IR': [
    [['#', 'fa-pencil-square-o', 'SAP Application'], 'SAP Project', 'Apply Credit Transfer',
     ['#', 'fa-plane', 'International Relations (IR)'], 'Student Inbound Request', 'Student Outbound Request'],
  ],

  Services: [
    [['#', 'fa-book', 'General'], 'Transport Registration', 'PAT Registration', 'Non - CDC Internship Form',
     'Transcript Request', 'Financial Assistance Scholarship', 'Achievements', 'Programme Migration',
     'Late Hour Request', 'Final Year Registration'],
    ['Certificate Upload', 'eSanad Request', ['#', 'fa-info megaInfoSq', 'My Info'], 'Profile', 'Credentials',
     'Dayboarder Info', 'Acknowledgement View', 'Student Bank Info', 'My Scholarships',
     ['#', 'fa-book', 'My Account'], 'Backup Codes'],
    ['Change Password', 'Update LoginID', ['#', 'fa-certificate', 'Bonafide'], 'Apply Bonafide',
     'Apply Scholarship', ['#', 'fa-university', 'Library'], 'Online Book Recommendation',
     ['#', 'fa-info-circle', 'Info Corner'], 'Health Center Feedback', 'FAQ'],
    ['General'],
  ],

  Hostels: [
    [['#', 'fa-book', 'General'], 'Online Booking - Summer', 'Leave Request', 'Hostel Vacating', 'Mess Change',
     'Summer Room-Details', 'Mess Complaint', 'Hostel Bonafide', ['#', 'fa-user', 'Counselling 2026'],
     'Know Your Rank'],
    ['Provisional Allotment Letter', 'Mess Selection 2026-2027'],
  ],

  Feedback: [
    [['#', 'fa-envelope', 'General'], 'Feedback Form', 'Course Feedback 24x7'],
  ],
};

// Menu items that open a page: 'Menu > Item': route
// (the route is a key of VTOP_PAGES; pages-*.js define them)
const MENU_PAGES = {
  'Hostels > Online Booking - Summer': 'hostels/online-booking',
  'Hostels > Leave Request':           'hostels/leave-request',
  'Hostels > Hostel Vacating':         'hostels/vacating',
  'Hostels > Mess Change':             'hostels/mess-change',
  'Hostels > Summer Room-Details':     'hostels/summer-room',
  'Hostels > Mess Complaint':          'hostels/mess-complaint',
  'Hostels > Hostel Bonafide':         'hostels/bonafide',
  'Hostels > Know Your Rank':          'hostels/counselling-rank',
  'Hostels > Mess Selection 2026-2027':'hostels/mess-selection',
  'Hostels > Provisional Allotment Letter': 'hostels/provisional-allotment',

  'Services > Transport Registration':     'services/transport',
  'Services > PAT Registration':           'services/pat',
  'Services > Non - CDC Internship Form':  'services/non-cdc',
  'Services > Transcript Request':         'services/transcript',
  'Services > Achievements':               'services/achievements',
  'Services > Programme Migration':        'services/migration',
  'Services > Late Hour Request':          'services/late-hour',
  'Services > Final Year Registration':    'services/final-year',
  'Services > Certificate Upload':         'services/certificate-upload',
  'Services > eSanad Request':             'services/esanad',
  'Services > Profile':                    'services/profile',
  'Services > Credentials':                'services/credentials',
  'Services > Dayboarder Info':            'services/dayboarder',
  'Services > Acknowledgement View':       'services/acknowledgement',
  'Services > Student Bank Info':          'services/bank',
  'Services > My Scholarships':            'services/scholarships',

  'SAP/IR > SAP Project':                  'sapir/sap-project',
  'SAP/IR > Apply Credit Transfer':        'sapir/credit-transfer',
  'SAP/IR > Student Inbound Request':      'sapir/inbound',
  'SAP/IR > Student Outbound Request':     'sapir/outbound',

  'Feedback > Feedback Form':              'feedback/form',
  'Feedback > Course Feedback 24x7':       'feedback/course-24x7',
};
