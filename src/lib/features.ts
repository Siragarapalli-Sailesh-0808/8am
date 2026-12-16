export type FeatureIcon =
  | "building"
  | "shield"
  | "graduation"
  | "staff"
  | "community"
  | "announcement"
  | "complaint"
  | "reports"
  | "bus"
  | "map"
  | "card"
  | "device"
  | "learning"
  | "promotion"
  | "fees"
  | "calling"
  | "absence"
  | "voice";

export type FeatureLayout =
  | "administration"
  | "people"
  | "communication"
  | "reports"
  | "transportation"
  | "connectivity"
  | "academics"
  | "fees"
  | "automation";

export interface PlatformFeature {
  icon: FeatureIcon;
  title: string;
  description: string;
}

export interface FeatureSection {
  id: string;
  layout: FeatureLayout;
  label: string;
  title: string;
  description: string;
  features: PlatformFeature[];
}

export type FeatureGroupIcon =
  | "building"
  | "community"
  | "bus"
  | "learning"
  | "voice";

export interface FeatureGroup {
  id: string;
  title: string;
  description: string;
  icon: FeatureGroupIcon;
  sectionIds: string[];
  features: PlatformFeature[];
}

export const FEATURE_SECTIONS: FeatureSection[] = [
  {
    id: "school-administration",
    layout: "administration",
    label: "SCHOOL ADMINISTRATION",
    title: "Complete Control Over Your School's Administration.",
    description:
      "Manage multiple schools, branches, and administrators through a centralized administrative environment.",
    features: [
      {
        icon: "building",
        title: "Centralized School Administration",
        description:
          "Organize multiple school branches, manage administrators, and oversee institutional operations from one platform.",
      },
      {
        icon: "shield",
        title: "Role-Based Access Control",
        description:
          "Provide users with access according to their assigned roles and responsibilities, helping maintain structured access across the platform.",
      },
    ],
  },
  {
    id: "people-management",
    layout: "people",
    label: "PEOPLE MANAGEMENT",
    title: "Keep Your School Community Organized.",
    description:
      "Maintain structured information about the people who contribute to your institution's everyday activities.",
    features: [
      {
        icon: "graduation",
        title: "Student Management",
        description:
          "Maintain student profiles, admission details, enrollment information, and academic records in one organized system.",
      },
      {
        icon: "staff",
        title: "Staff Management",
        description:
          "Create and manage accounts for teachers, staff members, and administrators.",
      },
      {
        icon: "community",
        title: "Parent Management",
        description:
          "Maintain parent and guardian information and link it with the respective student profiles.",
      },
    ],
  },
  {
    id: "communication",
    layout: "communication",
    label: "SCHOOL COMMUNICATION",
    title: "Make Every Important Message Count.",
    description:
      "Support communication between schools and families while providing an organized way to manage concerns.",
    features: [
      {
        icon: "announcement",
        title: "Announcements & Communication",
        description:
          "Share school announcements, important updates, and transportation notifications with parents.",
      },
      {
        icon: "complaint",
        title: "Complaint Management",
        description:
          "Receive complaints, track their progress, manage concerns, and maintain complaint records.",
      },
    ],
  },
  {
    id: "dashboard-reports",
    layout: "reports",
    label: "DATA & INSIGHTS",
    title: "Your School Activities. Clearly Presented.",
    description:
      "Get an organized overview of school activities through a centralized dashboard.",
    features: [
      {
        icon: "reports",
        title: "Dashboard & Reports",
        description:
          "Monitor school activities and operations through dashboard information and reports that help management understand institutional performance.",
      },
    ],
  },
  {
    id: "transportation",
    layout: "transportation",
    label: "TRANSPORTATION MANAGEMENT",
    title: "Manage School Transportation with Greater Visibility.",
    description:
      "Organize transportation operations and keep track of the essential details involved in school journeys.",
    features: [
      {
        icon: "bus",
        title: "Transportation Management",
        description:
          "Manage buses, drivers, routes, stops, and student transportation assignments.",
      },
      {
        icon: "map",
        title: "Real-Time Bus Tracking",
        description:
          "View live bus locations and monitor transportation journeys through GPS-based tracking.",
      },
    ],
  },
  {
    id: "rfid-devices",
    layout: "connectivity",
    label: "SMART CONNECTIVITY",
    title: "Connect Identification with Transportation Technology.",
    description:
      "Manage the devices and identification systems used within your school's transportation environment.",
    features: [
      {
        icon: "card",
        title: "RFID Card Management",
        description:
          "Register, assign, and manage RFID cards used for student identification.",
      },
      {
        icon: "device",
        title: "Device Management",
        description:
          "Register GPS devices and map them to the respective buses for transportation tracking.",
      },
    ],
  },
  {
    id: "academic-management",
    layout: "academics",
    label: "ACADEMIC MANAGEMENT",
    title: "Support Learning Through Digital Access.",
    description:
      "Bring learning resources and academic activities into a structured digital environment.",
    features: [
      {
        icon: "learning",
        title: "LMS Integration",
        description:
          "Provide access to learning materials, assignments, assessments, and student learning progress.",
      },
      {
        icon: "promotion",
        title: "Student Academic Promotion",
        description:
          "Manage student promotion from one academic year or class to the next.",
      },
    ],
  },
  {
    id: "fee-management",
    layout: "fees",
    label: "DIGITAL FEE MANAGEMENT",
    title: "Make Fee Administration More Convenient.",
    description:
      "Simplify the way schools organize fee information and manage student payments.",
    features: [
      {
        icon: "fees",
        title: "Smart Fee Management",
        description:
          "Manage fee structures, online payments, digital receipts, pending dues, payment reminders, and supported auto-debit facilities.",
      },
    ],
  },
  {
    id: "ai-automation",
    layout: "automation",
    label: "INTELLIGENT AUTOMATION",
    title: "Bringing Voice-Based Automation into School Operations.",
    description:
      "Use AI-powered voice communication to support routine interactions and make information collection more convenient.",
    features: [
      {
        icon: "calling",
        title: "AI-Powered Calling",
        description:
          "Use AI-powered voice calls to communicate important updates, reminders, and complaint-related information.",
      },
      {
        icon: "absence",
        title: "AI-Based Absentee Management",
        description:
          "Automatically call parents when students are marked absent, collect absence reasons, and maintain follow-up records.",
      },
      {
        icon: "voice",
        title: "Automated Complaint Handling",
        description:
          "Receive complaints through AI voice calls, understand reported concerns, and create complaint records for further handling.",
      },
    ],
  },
];

const FEATURE_GROUP_CONFIG: Omit<FeatureGroup, "features">[] = [
  {
    id: "school-operations",
    title: "School Operations",
    description:
      "Administration, access controls, and a clear view of school activity.",
    icon: "building",
    sectionIds: ["school-administration", "dashboard-reports"],
  },
  {
    id: "people-communication",
    title: "People & Communication",
    description:
      "Organize student, staff, and family information with school communication.",
    icon: "community",
    sectionIds: ["people-management", "communication"],
  },
  {
    id: "transport-connectivity",
    title: "Transport & Connectivity",
    description:
      "Manage routes, live tracking, identification cards, and connected devices.",
    icon: "bus",
    sectionIds: ["transportation", "rfid-devices"],
  },
  {
    id: "academics-finance",
    title: "Academics & Finance",
    description:
      "Support digital learning, student progression, and fee administration.",
    icon: "learning",
    sectionIds: ["academic-management", "fee-management"],
  },
  {
    id: "intelligent-automation",
    title: "AI & Automation",
    description:
      "Use voice-based tools for routine communication and attendance follow-up.",
    icon: "voice",
    sectionIds: ["ai-automation"],
  },
];

export const FEATURE_GROUPS: FeatureGroup[] = FEATURE_GROUP_CONFIG.map(
  (group) => ({
    ...group,
    features: group.sectionIds.flatMap((sectionId) => {
      const section = FEATURE_SECTIONS.find(
        (candidate) => candidate.id === sectionId,
      );
      if (!section) {
        throw new Error(`Unknown feature section: ${sectionId}`);
      }
      return section.features;
    }),
  }),
);
