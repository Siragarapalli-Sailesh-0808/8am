export type FeatureSectionLayout =
  | "split"
  | "reverse"
  | "showcase"
  | "points-first";

export type FeaturePointsStyle =
  | "checklist"
  | "cards"
  | "timeline"
  | "grid";

export type FeatureVisualKind =
  | "overview"
  | "network"
  | "calendar"
  | "table"
  | "profile"
  | "chart"
  | "schedule"
  | "payment"
  | "document"
  | "workflow"
  | "map"
  | "tracking"
  | "timeline"
  | "message"
  | "notification"
  | "sms"
  | "form"
  | "pipeline"
  | "course"
  | "quiz"
  | "ranking";

export interface FeaturePreviewScene {
  kind: FeatureVisualKind;
  title: string;
  labels: [string, string, string];
}

export interface FeatureSectionDesign {
  layout: FeatureSectionLayout;
  pointsStyle: FeaturePointsStyle;
  scene: FeaturePreviewScene;
}

export type FeaturePageHeroLayout = "split" | "reverse" | "centered";
export type FeaturePageIntroLayout = "centered" | "split" | "rail" | "banner";
export type FeaturePageDetailStyle =
  | "operations"
  | "ledger"
  | "directory"
  | "route"
  | "broadcast"
  | "pipeline"
  | "learning"
  | "scorecard"
  | "paper"
  | "builder";

export interface FeaturePageUi {
  heroLayout: FeaturePageHeroLayout;
  introLayout: FeaturePageIntroLayout;
  detailStyle: FeaturePageDetailStyle;
  heroBackground: string;
  sectionBackground: string;
  heroScene: FeaturePreviewScene;
}

const design = (
  layout: FeatureSectionLayout,
  pointsStyle: FeaturePointsStyle,
  kind: FeatureVisualKind,
  title: string,
  labels: [string, string, string],
): FeatureSectionDesign => ({
  layout,
  pointsStyle,
  scene: { kind, title, labels },
});

export const FEATURE_PAGE_UIS: Record<string, FeaturePageUi> = {
  erp: {
    heroLayout: "split",
    introLayout: "centered",
    detailStyle: "operations",
    heroBackground: "bg-[#FBF8F1]",
    sectionBackground: "bg-[#FBF8F1]",
    heroScene: {
      kind: "network",
      title: "Connected campus records",
      labels: ["Central campus", "North campus", "West campus"],
    },
  },
  finance: {
    heroLayout: "reverse",
    introLayout: "split",
    detailStyle: "ledger",
    heroBackground: "bg-[#F4F8F2]",
    sectionBackground: "bg-[#F4F8F2]",
    heroScene: {
      kind: "chart",
      title: "Fee collection at a glance",
      labels: ["Collected", "Pending", "Follow-up"],
    },
  },
  hr: {
    heroLayout: "centered",
    introLayout: "rail",
    detailStyle: "directory",
    heroBackground: "bg-[#F8F6FB]",
    sectionBackground: "bg-[#F8F6FB]",
    heroScene: {
      kind: "profile",
      title: "Staff directory",
      labels: ["Faculty", "Administration", "Support"],
    },
  },
  transport: {
    heroLayout: "split",
    introLayout: "split",
    detailStyle: "route",
    heroBackground: "bg-[#F2F8F6]",
    sectionBackground: "bg-[#F2F8F6]",
    heroScene: {
      kind: "map",
      title: "Today's route network",
      labels: ["Depot", "Central stop", "School"],
    },
  },
  communication: {
    heroLayout: "centered",
    introLayout: "banner",
    detailStyle: "broadcast",
    heroBackground: "bg-[#FFF8F2]",
    sectionBackground: "bg-[#FFF8F2]",
    heroScene: {
      kind: "message",
      title: "School-wide updates",
      labels: ["Whole school", "Class", "Section"],
    },
  },
  crm: {
    heroLayout: "reverse",
    introLayout: "rail",
    detailStyle: "pipeline",
    heroBackground: "bg-[#F3F7F9]",
    sectionBackground: "bg-[#F3F7F9]",
    heroScene: {
      kind: "pipeline",
      title: "Family enquiry journey",
      labels: ["New", "Contacted", "Visit planned"],
    },
  },
  lms: {
    heroLayout: "split",
    introLayout: "centered",
    detailStyle: "learning",
    heroBackground: "bg-[#F4F7FC]",
    sectionBackground: "bg-[#F4F7FC]",
    heroScene: {
      kind: "course",
      title: "Learning library",
      labels: ["Unit 1", "Unit 2", "Resources"],
    },
  },
  "grade-book": {
    heroLayout: "centered",
    introLayout: "banner",
    detailStyle: "scorecard",
    heroBackground: "bg-[#F7F4FA]",
    sectionBackground: "bg-[#F7F4FA]",
    heroScene: {
      kind: "ranking",
      title: "Class results",
      labels: ["Top results", "Class average", "Position"],
    },
  },
  "ai-paper-correction": {
    heroLayout: "reverse",
    introLayout: "split",
    detailStyle: "paper",
    heroBackground: "bg-[#FFF8F1]",
    sectionBackground: "bg-[#FFF8F1]",
    heroScene: {
      kind: "document",
      title: "Paper review desk",
      labels: ["Question", "Answer", "Review"],
    },
  },
  "custom-forms": {
    heroLayout: "split",
    introLayout: "rail",
    detailStyle: "builder",
    heroBackground: "bg-[#FCF6F6]",
    sectionBackground: "bg-[#FCF6F6]",
    heroScene: {
      kind: "form",
      title: "Flexible form builder",
      labels: ["Student details", "Required field", "Submit"],
    },
  },
};

export const FEATURE_PAGE_DESIGNS: Record<string, FeatureSectionDesign[]> = {
  erp: [
    design("split", "checklist", "network", "Campus overview", [
      "Central campus",
      "North campus",
      "West campus",
    ]),
    design("reverse", "cards", "calendar", "Academic calendar", [
      "Term 1",
      "Term 2",
      "Holiday",
    ]),
    design("showcase", "grid", "table", "Academic structure", [
      "Class",
      "Subject",
      "Teacher",
    ]),
    design("points-first", "timeline", "profile", "Student record", [
      "Student",
      "Guardian",
      "Section",
    ]),
    design("split", "cards", "chart", "Attendance overview", [
      "Present",
      "Absent",
      "Monthly trend",
    ]),
    design("reverse", "checklist", "schedule", "Daily timetable", [
      "Morning",
      "Midday",
      "Afternoon",
    ]),
  ],
  finance: [
    design("showcase", "grid", "table", "Fee plan setup", [
      "Tuition",
      "Transport",
      "Activities",
    ]),
    design("split", "timeline", "payment", "Payment schedule", [
      "Scheduled",
      "Part-paid",
      "Due",
    ]),
    design("reverse", "cards", "document", "Payment receipt", [
      "Receipt",
      "Cash",
      "UPI",
    ]),
    design("points-first", "grid", "chart", "Collection overview", [
      "Collected",
      "Pending",
      "Follow-up",
    ]),
    design("showcase", "checklist", "workflow", "Concession approval", [
      "Request",
      "Review",
      "Approved",
    ]),
  ],
  hr: [
    design("split", "cards", "profile", "Staff directory", [
      "Faculty",
      "Administration",
      "Support",
    ]),
    design("showcase", "timeline", "chart", "Attendance overview", [
      "On time",
      "Late",
      "Away",
    ]),
    design("reverse", "grid", "calendar", "Leave board", [
      "Requested",
      "Approved",
      "Coverage",
    ]),
    design("points-first", "checklist", "workflow", "Class coverage", [
      "Teacher away",
      "Find cover",
      "Assign",
    ]),
  ],
  transport: [
    design("split", "timeline", "map", "Route overview", [
      "Depot",
      "Central stop",
      "School",
    ]),
    design("reverse", "cards", "tracking", "Live journey", [
      "Bus 03",
      "On route",
      "Next stop",
    ]),
    design("showcase", "grid", "timeline", "Arrival alerts", [
      "On route",
      "Near stop",
      "Arrived",
    ]),
    design("points-first", "checklist", "workflow", "Safe pickup check", [
      "Trip complete",
      "Student checked",
      "Pickup confirmed",
    ]),
  ],
  communication: [
    design("showcase", "cards", "message", "Notice composer", [
      "Whole school",
      "Class",
      "Section",
    ]),
    design("split", "checklist", "notification", "Delivery status", [
      "App",
      "Sent",
      "Read",
    ]),
    design("reverse", "timeline", "sms", "SMS preview", [
      "Compose",
      "Send",
      "Delivered",
    ]),
    design("points-first", "grid", "calendar", "School dates", [
      "Holiday",
      "Exams",
      "Events",
    ]),
  ],
  crm: [
    design("split", "cards", "form", "New enquiry", [
      "Family",
      "Student",
      "Interest",
    ]),
    design("showcase", "timeline", "pipeline", "Enquiry pipeline", [
      "New",
      "Contacted",
      "Visit planned",
    ]),
    design("reverse", "grid", "profile", "Enrollment record", [
      "Joined",
      "Class",
      "Guardian",
    ]),
    design("points-first", "checklist", "timeline", "Call activity", [
      "Call placed",
      "Feedback",
      "Follow-up",
    ]),
  ],
  lms: [
    design("reverse", "checklist", "course", "Chapter library", [
      "Unit 1",
      "Unit 2",
      "Resources",
    ]),
    design("showcase", "grid", "schedule", "Lesson planner", [
      "Prepare",
      "Teach",
      "Review",
    ]),
    design("split", "timeline", "workflow", "Homework review", [
      "Assigned",
      "Submitted",
      "Reviewed",
    ]),
    design("points-first", "cards", "quiz", "Practice quiz", [
      "Question",
      "Response",
      "Score",
    ]),
    design("reverse", "grid", "chart", "Learning progress", [
      "Chapters",
      "Practice",
      "Completed",
    ]),
  ],
  "grade-book": [
    design("split", "cards", "table", "Exam entries", [
      "Subject",
      "Exam",
      "Marks",
    ]),
    design("showcase", "checklist", "schedule", "Assessment breakdown", [
      "Theory",
      "Internal",
      "Practical",
    ]),
    design("reverse", "grid", "chart", "Grade summary", [
      "Total",
      "Percent",
      "Grade",
    ]),
    design("points-first", "timeline", "document", "Report card", [
      "Grade scale",
      "Remarks",
      "Term",
    ]),
    design("split", "checklist", "ranking", "Class rankings", [
      "Top results",
      "Class average",
      "Position",
    ]),
  ],
  "ai-paper-correction": [
    design("showcase", "cards", "document", "Paper review", [
      "Question",
      "Answer",
      "Review",
    ]),
    design("reverse", "timeline", "workflow", "Correction stages", [
      "Upload",
      "Review",
      "Finalize",
    ]),
  ],
  "custom-forms": [
    design("split", "grid", "form", "Form builder", [
      "Student details",
      "Required field",
      "Submit",
    ]),
    design("points-first", "checklist", "table", "Response review", [
      "Submitted",
      "Reviewed",
      "Complete",
    ]),
  ],
};
