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

type FeatureGroupIcon =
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
  featureTitles?: string[];
  features: PlatformFeature[];
}

export const FEATURE_SECTIONS: FeatureSection[] = [
  {
    id: "school-administration",
    layout: "administration",
    label: "SCHOOL ADMINISTRATION",
    title: "School Setup and Control.",
    description:
      "Manage schools, branches, admins, and daily operations in one place.",
    features: [
      {
        icon: "building",
        title: "Centralized School Administration",
        description:
          "Manage schools, branches, admins, and daily operations from one platform.",
      },
      {
        icon: "shield",
        title: "Role-Based Access Control",
        description:
          "Give each person only the access they need.",
      },
    ],
  },
  {
    id: "people-management",
    layout: "people",
    label: "PEOPLE MANAGEMENT",
    title: "People in One Place.",
    description:
      "Keep student, staff, and parent records clear and connected.",
    features: [
      {
        icon: "graduation",
        title: "Student Management",
        description:
          "Keep admissions, student details, and academic records together.",
      },
      {
        icon: "staff",
        title: "Staff Management",
        description:
          "Add and manage teacher, staff, and admin accounts.",
      },
      {
        icon: "community",
        title: "Parent Management",
        description:
          "Keep parent details linked to their children.",
      },
    ],
  },
  {
    id: "communication",
    layout: "communication",
    label: "SCHOOL COMMUNICATION",
    title: "Clear School Communication.",
    description:
      "Send updates and handle parent concerns without confusion.",
    features: [
      {
        icon: "announcement",
        title: "Announcements & Communication",
        description:
          "Send school updates and transport notices to parents.",
      },
      {
        icon: "complaint",
        title: "Complaint Management",
        description:
          "Receive, track, and resolve parent complaints.",
      },
    ],
  },
  {
    id: "dashboard-reports",
    layout: "reports",
    label: "DATA & INSIGHTS",
    title: "A Clear School Dashboard.",
    description:
      "See important school activity and reports in one dashboard.",
    features: [
      {
        icon: "reports",
        title: "Dashboard & Reports",
        description:
          "Review school activity, records, and reports at a glance.",
      },
    ],
  },
  {
    id: "transportation",
    layout: "transportation",
    label: "TRANSPORTATION MANAGEMENT",
    title: "Simple Transport Management.",
    description:
      "Manage buses, routes, stops, and student assignments.",
    features: [
      {
        icon: "community",
        title: "Transportation Management",
        description:
          "Manage buses, drivers, routes, stops, and student assignments.",
      },
      {
        icon: "map",
        title: "Real-Time Bus Tracking",
        description:
          "See where buses are and follow each trip in real time.",
      },
    ],
  },
  {
    id: "rfid-devices",
    layout: "connectivity",
    label: "SMART CONNECTIVITY",
    title: "Connected Bus Technology.",
    description:
      "Connect student cards and GPS devices to transport operations.",
    features: [
      {
        icon: "card",
        title: "RFID Card Management",
        description:
          "Add and assign RFID cards for student identification.",
      },
      {
        icon: "device",
        title: "Device Management",
        description:
          "Connect GPS devices to buses for live tracking.",
      },
    ],
  },
  {
    id: "academic-management",
    layout: "academics",
    label: "ACADEMIC MANAGEMENT",
    title: "Learning and Progress.",
    description:
      "Keep learning resources and student progress in one place.",
    features: [
      {
        icon: "bus",
        title: "LMS Integration",
        description:
          "Share lessons, assignments, tests, and learning progress.",
      },
      {
        icon: "promotion",
        title: "Student Academic Promotion",
        description:
          "Move students to the next class or academic year.",
      },
    ],
  },
  {
    id: "fee-management",
    layout: "fees",
    label: "DIGITAL FEE MANAGEMENT",
    title: "Easy Fee Management.",
    description:
      "Set fees, collect payments, and track dues in one place.",
    features: [
      {
        icon: "fees",
        title: "Smart Fee Management",
        description:
          "Set fees, collect payments, issue receipts, track dues, and schedule reminders or auto-debits.",
      },
    ],
  },
  {
    id: "ai-automation",
    layout: "automation",
    label: "INTELLIGENT AUTOMATION",
    title: "Helpful Voice Automation.",
    description:
      "Use automated calls for reminders, updates, attendance, and complaints.",
    features: [
      {
        icon: "calling",
        title: "AI-Powered Calling",
        description:
          "Use automated calls for reminders, updates, and complaint follow-up.",
      },
      {
        icon: "absence",
        title: "AI-Based Absentee Management",
        description:
          "Call parents when a student is absent and record the reason.",
      },
      {
        icon: "learning",
        title: "Automated Complaint Handling",
        description:
          "Use AI calls to understand complaints and create follow-up records.",
      },
    ],
  },
];

const FEATURE_GROUP_CONFIG: Omit<FeatureGroup, "features">[] = [
  {
    id: "school-operations",
    title: "School Management",
    description:
      "Manage school administration, staff, and role-based access in one place.",
    icon: "building",
    sectionIds: ["school-administration", "people-management"],
    featureTitles: [
      "Centralized School Administration",
      "Staff Management",
      "Role-Based Access Control",
    ],
  },
  {
    id: "student-management",
    title: "Student Management",
    description:
      "Manage students, parents, learning, academic progression, and fees.",
    icon: "community",
    sectionIds: [
      "people-management",
      "academic-management",
      "fee-management",
    ],
    featureTitles: [
      "Student Management",
      "Parent Management",
      "LMS Integration",
      "Student Academic Promotion",
      "Smart Fee Management",
    ],
  },
  {
    id: "communication",
    title: "Communication",
    description:
      "Share school updates and manage parent concerns through one connected platform.",
    icon: "community",
    sectionIds: ["communication"],
  },
  {
    id: "transportation",
    title: "Transportation",
    description:
      "Organize transport operations, live bus tracking, RFID cards, and GPS devices in one connected platform.",
    icon: "bus",
    sectionIds: ["transportation", "rfid-devices"],
  },
  {
    id: "smart-technology",
    title: "Smart Technology",
    description:
      "Use automated calls for school reminders, absence follow-up, and complaint handling.",
    icon: "voice",
    sectionIds: ["fee-management", "ai-automation"],
    featureTitles: [
      "AI-Powered Calling",
      "AI-Based Absentee Management",
      "Automated Complaint Handling",
    ],
  },
];

export const FEATURE_GROUPS: FeatureGroup[] = FEATURE_GROUP_CONFIG.map(
  (group) => {
    const sectionFeatures = group.sectionIds.flatMap((sectionId) => {
      const section = FEATURE_SECTIONS.find(
        (candidate) => candidate.id === sectionId,
      );
      if (!section) {
        throw new Error(`Unknown feature section: ${sectionId}`);
      }
      return section.features;
    });
    const features = group.featureTitles
      ? group.featureTitles.map((title) => {
          const feature = sectionFeatures.find(
            (candidate) => candidate.title === title,
          );
          if (!feature) {
            throw new Error(`Unknown feature in group ${group.id}: ${title}`);
          }
          return feature;
        })
      : sectionFeatures;
    return { ...group, features };
  },
);
