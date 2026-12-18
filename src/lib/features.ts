import {
  BookOpenCheck,
  Building2,
  Bus,
  ChartNoAxesCombined,
  ClipboardList,
  ContactRound,
  Megaphone,
  PhoneCall,
  Sparkles,
  WalletCards,
  type LucideIcon,
} from "lucide-react";

export type FeatureIcon =
  | "building"
  | "finance"
  | "hr"
  | "transport"
  | "communication"
  | "crm"
  | "lms"
  | "grade-book"
  | "ai-correction"
  | "forms";

interface PlatformFeature {
  title: string;
  description: string;
  points: string[];
}

export interface FeatureModule {
  id: string;
  title: string;
  expandedTitle?: string;
  description: string;
  icon: FeatureIcon;
  heroTitle: string;
  heroDescription: string;
  supportingText: string;
  introLabel: string;
  introTitle: string;
  introDescription: string;
  features: PlatformFeature[];
}

export const FEATURE_ICON_COMPONENTS: Record<FeatureIcon, LucideIcon> = {
  building: Building2,
  finance: WalletCards,
  hr: ContactRound,
  transport: Bus,
  communication: Megaphone,
  crm: PhoneCall,
  lms: BookOpenCheck,
  "grade-book": ChartNoAxesCombined,
  "ai-correction": Sparkles,
  forms: ClipboardList,
};

export const FEATURE_MODULES: FeatureModule[] = [
  {
    id: "erp",
    title: "ERP",
    expandedTitle: "Enterprise Resource Planning (ERP)",
    description:
      "Bring school setup, academics, student records, attendance, and daily administration together.",
    icon: "building",
    heroTitle: "A Connected School, Every Day.",
    heroDescription:
      "Keep school profiles, academic structures, student information, attendance, and timetables organized in one place.",
    supportingText: "One school record. A clearer view of every day.",
    introLabel: "SCHOOL ENTERPRISE RESOURCE PLANNING (ERP)",
    introTitle: "One Connected Foundation for School Administration.",
    introDescription:
      "Organize branches, academic calendars, student profiles, attendance, and timetables within one Enterprise Resource Planning (ERP) workspace.",
    features: [
      {
        title: "School Profile and Branches",
        description:
          "Maintain each school profile and its branch information in a central workspace.",
        points: [
          "Keep school and branch details together.",
          "Make institutional information easier to find.",
          "Maintain a shared view across school locations.",
        ],
      },
      {
        title: "Academic Years, Terms, and Holidays",
        description:
          "Organize the school calendar and keep important academic dates accessible.",
        points: [
          "Set up academic years and terms.",
          "Record holidays and key dates.",
          "Keep past academic-year history available.",
        ],
      },
      {
        title: "Classes, Sections, Subjects, and Teachers",
        description:
          "Keep the academic structure clear for school teams and classroom planning.",
        points: [
          "Organize classes and sections.",
          "Maintain subject information.",
          "Connect teachers with the academic structure.",
        ],
      },
      {
        title: "Student and Parent Profiles",
        description:
          "Keep student records connected with the relevant parent or guardian information.",
        points: [
          "Maintain student profiles.",
          "Keep parent and guardian details linked.",
          "Find relevant family information alongside student records.",
        ],
      },
      {
        title: "Attendance, Absence Alerts, and Notes",
        description:
          "Record daily attendance and review monthly patterns, absence alerts, and notes.",
        points: [
          "Record daily attendance.",
          "Review attendance by month.",
          "Keep absence alerts and notes with the record.",
        ],
      },
      {
        title: "Timetables and Daily Schedules",
        description:
          "Keep class timetables organized and make daily schedules easier to access.",
        points: [
          "Organize school timetables.",
          "Connect schedules with classes, subjects, and teachers.",
          "Make timetable details accessible to school teams.",
        ],
      },
    ],
  },
  {
    id: "finance",
    title: "Finance",
    description:
      "Set up fee plans, record payments, follow dues, and keep collection information organized.",
    icon: "finance",
    heroTitle: "School Fees, Made Clear.",
    heroDescription:
      "Manage fee plans, installments, payments, receipts, dues, reminders, and approved concessions through one organized finance workspace.",
    supportingText: "Clear fee plans. Organized payment records.",
    introLabel: "SCHOOL FINANCE",
    introTitle: "A Clearer Way to Manage School Fees.",
    introDescription:
      "Bring fee setup, payment activity, outstanding dues, and collection reporting into one place for your school team.",
    features: [
      {
        title: "Fee Types and Plans",
        description:
          "Define fee types and organize plans around the relevant class and academic year.",
        points: [
          "Set up fee types.",
          "Create plans for classes.",
          "Organize fee plans by academic year.",
        ],
      },
      {
        title: "Installments, Part-Payments, and Late Fines",
        description:
          "Keep payment schedules and different payment amounts easy to track.",
        points: [
          "Arrange fees into installments.",
          "Record part-payments.",
          "Track applicable late fines.",
        ],
      },
      {
        title: "Invoices and Receipts",
        description:
          "Record cash and UPI fee payments with a clear invoice and receipt trail.",
        points: [
          "Record cash payments.",
          "Record UPI payments.",
          "Maintain invoices and payment receipts.",
        ],
      },
      {
        title: "Dues, Reminders, and Collection Reports",
        description:
          "Review pending payments and keep follow-up and collection information visible.",
        points: [
          "Track outstanding dues.",
          "Send fee reminders.",
          "Review fee collection reports.",
        ],
      },
      {
        title: "Concessions and Approvals",
        description:
          "Keep fee concessions organized through a clear approval process.",
        points: [
          "Record fee concessions.",
          "Route concessions for approval.",
          "Keep approved concession details with fee records.",
        ],
      },
    ],
  },
  {
    id: "hr",
    title: "HR",
    expandedTitle: "Human Resources (HR)",
    description:
      "Organize staff profiles, attendance, check-ins, leave requests, and substitute-teacher information.",
    icon: "hr",
    heroTitle: "Staff Operations, Simplified.",
    heroDescription:
      "Keep staff information and everyday Human Resources (HR) tasks together, from attendance and leave requests to substitute-teacher planning.",
    supportingText: "Staff records and daily coordination in one place.",
    introLabel: "HUMAN RESOURCES (HR)",
    introTitle: "Support the People Who Run Your School.",
    introDescription:
      "Give school teams an organized way to maintain staff profiles and coordinate attendance, leave, and classroom coverage.",
    features: [
      {
        title: "Staff Profiles",
        description:
          "Maintain organized profiles for the people working across your school.",
        points: [
          "Keep staff information together.",
          "Find profile details when needed.",
          "Maintain a clear staff directory.",
        ],
      },
      {
        title: "Check-In, Check-Out, and Attendance",
        description:
          "Record staff check-in and check-out activity and review attendance by month.",
        points: [
          "Record staff check-ins.",
          "Record staff check-outs.",
          "Review monthly attendance information.",
        ],
      },
      {
        title: "Leave Requests and Corrections",
        description:
          "Keep leave requests, decisions, and attendance corrections organized.",
        points: [
          "Submit and review leave requests.",
          "Manage leave approvals.",
          "Record attendance corrections.",
        ],
      },
      {
        title: "Substitute Teachers",
        description:
          "Keep substitute-teacher arrangements visible when staff coverage is needed.",
        points: [
          "Keep substitute-teacher information accessible.",
          "Coordinate coverage for classes.",
          "Support day-to-day staff planning.",
        ],
      },
    ],
  },
  {
    id: "transport",
    title: "Transport",
    description:
      "Coordinate buses, routes, live journeys, RFID activity, pickup, and transport safety alerts.",
    icon: "transport",
    heroTitle: "Connected School Journeys.",
    heroDescription:
      "Bring buses, drivers, routes, student boarding, live tracking, and journey alerts into one transport workspace.",
    supportingText: "Organized transport. More visible journeys.",
    introLabel: "SCHOOL TRANSPORT",
    introTitle: "Bring Transport Details Together.",
    introDescription:
      "Help school teams keep vehicle and route information connected with student movement, journey status, and important safety notifications.",
    features: [
      {
        title: "Buses, Drivers, Routes, and Stops",
        description:
          "Organize transport resources and the routes students use each day.",
        points: [
          "Maintain bus and driver information.",
          "Create routes and stops.",
          "Keep transport assignments organized.",
        ],
      },
      {
        title: "Live Tracking and RFID Boarding",
        description:
          "Follow bus journeys and record student boarding and drop activity with RFID.",
        points: [
          "View live bus tracking information.",
          "Record RFID boarding activity.",
          "Record student drop activity.",
        ],
      },
      {
        title: "Route and Arrival Alerts",
        description:
          "Keep important transport events visible to support timely follow-up.",
        points: [
          "Flag wrong-bus activity.",
          "Share approaching-bus alerts.",
          "Keep journey updates accessible.",
        ],
      },
      {
        title: "Trip-End Checks and Safe Pickup",
        description:
          "Support end-of-trip checks, secure pickup, and emergency communication.",
        points: [
          "Confirm no student remains on the bus at trip end.",
          "Keep secure-pickup information accessible.",
          "Send emergency alerts when needed.",
        ],
      },
    ],
  },
  {
    id: "communication",
    title: "Communication",
    description:
      "Share notices, app notifications, SMS updates, and school calendar information.",
    icon: "communication",
    heroTitle: "Keep Every Family Informed.",
    heroDescription:
      "Share notices with the right school, class, or section and keep families informed through app notifications and SMS updates.",
    supportingText: "Relevant updates. Clear communication.",
    introLabel: "SCHOOL COMMUNICATION",
    introTitle: "The Right Information, to the Right People.",
    introDescription:
      "Organize school notices and time-sensitive updates so parents and school communities can stay informed about important events.",
    features: [
      {
        title: "School, Class, and Section Notices",
        description:
          "Share notices with the school community or target a particular class or section.",
        points: [
          "Publish notices for the whole school.",
          "Share class-specific announcements.",
          "Send relevant updates to a section.",
        ],
      },
      {
        title: "App Notifications",
        description:
          "Make important school updates available through app notifications.",
        points: [
          "Notify families about school updates.",
          "Share timely information in the app.",
          "Keep notifications connected to school communication.",
        ],
      },
      {
        title: "SMS Updates",
        description:
          "Use SMS for important messages such as login codes, fee dues, and absences.",
        points: [
          "Send login codes by SMS.",
          "Send fee-dues reminders.",
          "Share absence-related updates.",
        ],
      },
      {
        title: "Holiday and Exam Calendar",
        description:
          "Keep holidays and examination dates visible to families and school teams.",
        points: [
          "Share the holiday calendar.",
          "Publish examination dates.",
          "Keep key school dates easy to check.",
        ],
      },
    ],
  },
  {
    id: "crm",
    title: "CRM",
    expandedTitle: "Customer Relationship Management (CRM)",
    description:
      "Track admission enquiries from first contact through visits, joining, and Artificial Intelligence (AI)-assisted follow-up.",
    icon: "crm",
    heroTitle: "Enquiries, Followed Through.",
    heroDescription:
      "Keep admission enquiries and family follow-ups organized, including Artificial Intelligence (AI) calls to check on student absences and collect parent feedback.",
    supportingText: "From first enquiry to thoughtful follow-up.",
    introLabel: "CUSTOMER RELATIONSHIP MANAGEMENT (CRM)",
    introTitle: "Make Every Family Conversation Easier to Track.",
    introDescription:
      "Keep prospective-family contact details, admission status, joined-student information, and follow-up activity in one clear view.",
    features: [
      {
        title: "Admission Enquiry Details",
        description:
          "Capture the key information school teams need when a family makes an admission enquiry.",
        points: [
          "Record the enquiry name and phone number.",
          "Note the class of interest.",
          "Keep enquiry contact details together.",
        ],
      },
      {
        title: "Enquiry Status",
        description:
          "Track an enquiry as it moves through the school admission process.",
        points: [
          "Mark enquiries as new.",
          "Record when a family has been called or visited.",
          "Update the status when a student joins.",
        ],
      },
      {
        title: "Joined-Student Details",
        description:
          "Keep relevant student details available after an enquiry becomes an enrolment.",
        points: [
          "Record details for joined students.",
          "Keep the enquiry journey connected to the student.",
          "Make follow-up information easier to find.",
        ],
      },
      {
        title: "Artificial Intelligence (AI) Calling for Absentee Enquiries and Feedback",
        description:
          "Use Artificial Intelligence (AI)-assisted calls to follow up about student absences and invite parent feedback.",
        points: [
          "Enquire with families about student absences.",
          "Collect parent feedback through calls.",
          "Keep follow-up activity connected to the family record.",
        ],
      },
    ],
  },
  {
    id: "lms",
    title: "LMS",
    expandedTitle: "Learning Management System (LMS)",
    description:
      "Share syllabus materials, lesson plans, homework, worksheets, quizzes, and learning progress.",
    icon: "lms",
    heroTitle: "Learning, Within Reach.",
    heroDescription:
      "Bring syllabus content, lesson plans, homework, practice materials, and progress into a connected digital learning space.",
    supportingText: "Learning materials and progress, together.",
    introLabel: "LEARNING MANAGEMENT SYSTEM (LMS)",
    introTitle: "Support Learning Beyond the Classroom.",
    introDescription:
      "Give teachers and students an organized place for learning resources, assigned work, practice, and syllabus progress.",
    features: [
      {
        title: "Syllabus and Chapter Resources",
        description:
          "Keep syllabus materials and chapter PDFs accessible to learners.",
        points: [
          "Share syllabus information.",
          "Make chapter PDFs available.",
          "Keep learning resources organized by subject or chapter.",
        ],
      },
      {
        title: "Lesson Plans",
        description:
          "Keep lesson plans connected with the learning content being taught.",
        points: [
          "Prepare and share lesson plans.",
          "Organize plans with syllabus content.",
          "Make teaching materials easier to access.",
        ],
      },
      {
        title: "Homework Submissions",
        description:
          "Share homework and keep student submissions connected to assigned work.",
        points: [
          "Assign homework digitally.",
          "Receive student submissions.",
          "Keep submitted work organized.",
        ],
      },
      {
        title: "Worksheets and Quizzes",
        description:
          "Provide practice and assessments that support classroom learning.",
        points: [
          "Share worksheets.",
          "Create or assign quizzes.",
          "Keep practice activities with learning materials.",
        ],
      },
      {
        title: "Syllabus Progress and English Practice",
        description:
          "Follow syllabus progress and provide English practice sessions.",
        points: [
          "Review progress through the syllabus.",
          "Keep learning progress visible.",
          "Provide English practice sessions.",
        ],
      },
    ],
  },
  {
    id: "grade-book",
    title: "Grade Book",
    description:
      "Set up exams, record marks, calculate grades, and prepare report cards and class reports.",
    icon: "grade-book",
    heroTitle: "Academic Results, Made Clear.",
    heroDescription:
      "Organize exam structures, subject marks, grades, report cards, attendance, and class results in one grade-book workspace.",
    supportingText: "Clear assessment records. Useful class reports.",
    introLabel: "ASSESSMENT AND RESULTS",
    introTitle: "A Consistent View of Student Progress.",
    introDescription:
      "Keep examination setup and result information organized from subject marks through report cards and class-level summaries.",
    features: [
      {
        title: "Exam Types and Subject Marks",
        description:
          "Set up examination types and define the marks relevant to each subject.",
        points: [
          "Organize different exam types.",
          "Set subject maximum marks.",
          "Record subject pass marks.",
        ],
      },
      {
        title: "Theory, Internal, and Practical Exams",
        description:
          "Keep different assessment components organized within the result record.",
        points: [
          "Record theory exam marks.",
          "Include internal assessment.",
          "Include practical exam marks.",
        ],
      },
      {
        title: "Totals, Percentages, Grades, and Remarks",
        description:
          "Present student results in a consistent and understandable format.",
        points: [
          "Review totals and percentages.",
          "Record grades and remarks.",
          "Keep result details together.",
        ],
      },
      {
        title: "Grade Scale and Report Cards",
        description:
          "Use a defined grade scale and bring assessment information into report cards.",
        points: [
          "Define the school's grade scale, such as A, B, and C.",
          "Prepare student report cards.",
          "Include attendance in the report.",
        ],
      },
      {
        title: "Class Reports and Ranks",
        description:
          "Review class-level performance through organized reports and ranks.",
        points: [
          "Prepare class reports.",
          "Review class ranks.",
          "Keep assessment summaries accessible to school teams.",
        ],
      },
    ],
  },
  {
    id: "ai-paper-correction",
    title: "AI Paper Correction",
    expandedTitle: "Artificial Intelligence (AI) Paper Correction",
    description:
      "Support educators with an Artificial Intelligence (AI)-assisted approach to reviewing student papers.",
    icon: "ai-correction",
    heroTitle: "Paper Correction, Made Easier.",
    heroDescription:
      "Use Artificial Intelligence (AI)-assisted paper correction to support educators as they review student work and manage assessment activity.",
    supportingText: "Artificial Intelligence (AI) assistance, with educators at the center.",
    introLabel: "ARTIFICIAL INTELLIGENCE (AI)-ASSISTED ASSESSMENT",
    introTitle: "Bring Artificial Intelligence (AI) Support to Paper Review.",
    introDescription:
      "Make paper correction part of a more organized assessment workflow while keeping educators responsible for reviewing student work.",
    features: [
      {
        title: "Artificial Intelligence (AI)-Assisted Paper Review",
        description:
          "Use Artificial Intelligence (AI) assistance as part of the process for reviewing student answer papers.",
        points: [
          "Bring student papers into an Artificial Intelligence (AI)-assisted review workflow.",
          "Support educators during paper correction.",
          "Keep the review process focused on student work.",
        ],
      },
      {
        title: "Organized Correction Workflow",
        description:
          "Keep paper-correction activity connected with classroom assessment.",
        points: [
          "Organize papers for review.",
          "Keep correction activity easier to follow.",
          "Support a consistent assessment workflow.",
        ],
      },
    ],
  },
  {
    id: "custom-forms",
    title: "Custom Forms",
    description:
      "Create school-specific forms to collect and organize the information your team needs.",
    icon: "forms",
    heroTitle: "Forms for Your School.",
    heroDescription:
      "Use custom forms to collect school-specific information and keep responses organized for your team.",
    supportingText: "Flexible information collection for school teams.",
    introLabel: "SCHOOL FORMS",
    introTitle: "Collect the Information Your School Needs.",
    introDescription:
      "Give school teams a flexible way to gather and organize information for their own processes.",
    features: [
      {
        title: "School-Specific Forms",
        description:
          "Create forms that suit the information needs of your school.",
        points: [
          "Prepare forms for school processes.",
          "Adapt information collection to your needs.",
          "Keep form content relevant to your team.",
        ],
      },
      {
        title: "Organized Responses",
        description:
          "Keep information submitted through forms easier for school teams to review.",
        points: [
          "Collect submitted information.",
          "Keep responses organized.",
          "Make the information easier to review and follow up.",
        ],
      },
    ],
  },
];

const featureModuleNames = FEATURE_MODULES.map(({ title }) => title);

export const FEATURE_MODULES_LIST = `${featureModuleNames.slice(0, -1).join(", ")}, and ${featureModuleNames[featureModuleNames.length - 1]}`;
