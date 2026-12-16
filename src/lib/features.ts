export interface CoreFeature {
  id: number;
  title: string;
  description: string;
  tag: string;
}

export const CORE_FEATURES: CoreFeature[] = [
  {
    id: 1,
    title: "Centralized School Management",
    description:
      "Manage multiple schools, students, staff, parents, administrators, and daily operations from one platform.",
    tag: "Operations & RBAC",
  },
  {
    id: 2,
    title: "Smart Academic & Learning Management",
    description:
      "Handle admissions, student records, academic promotions, digital learning materials, assignments, assessments, and progress tracking.",
    tag: "Academics & LMS",
  },
  {
    id: 3,
    title: "Communication & AI Automation",
    description:
      "Manage announcements, parent communication, complaints, AI-powered voice calls, and automated absentee notifications.",
    tag: "AI Voice & Alerts",
  },
  {
    id: 4,
    title: "Smart Transportation & Tracking",
    description:
      "Manage buses, drivers, routes, RFID cards, GPS devices, student assignments, and real-time bus tracking.",
    tag: "Fleet, GPS & RFID",
  },
  {
    id: 5,
    title: "Smart Fees & Analytics",
    description:
      "Manage fee structures, online payments, auto-debits, receipts, pending dues, payment reminders, dashboards, and operational reports.",
    tag: "Fees & Insights",
  },
];
