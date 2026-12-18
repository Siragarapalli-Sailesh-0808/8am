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
  | "family"
  | "fee-plan"
  | "approval-board"
  | "attendance"
  | "chart"
  | "schedule"
  | "payment"
  | "document"
  | "workflow"
  | "map"
  | "tracking"
  | "route-alerts"
  | "timeline"
  | "message"
  | "notification"
  | "sms"
  | "form"
  | "enquiry-form"
  | "enrollment"
  | "ai-calling"
  | "lesson-plan"
  | "homework"
  | "english-progress"
  | "exam-setup"
  | "exam-components"
  | "result-summary"
  | "report-card"
  | "paper-review"
  | "form-responses"
  | "student-attendance"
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
    design("split", "checklist", "table", "Academic structure", [
      "Class",
      "Subject",
      "Teacher",
    ]),
    design("reverse", "checklist", "family", "Family records, connected", [
      "Student",
      "Parent / guardian",
      "Class 8 - Section A",
    ]),
    design("split", "cards", "student-attendance", "Attendance overview", [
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
    design("points-first", "checklist", "fee-plan", "Fee plan setup", [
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
    design("reverse", "checklist", "approval-board", "Approval activity", [
      "Request",
      "Review",
      "Approved",
    ]),
  ],
  hr: [
    design("reverse", "cards", "profile", "Staff directory", [
      "Faculty",
      "Administration",
      "Support",
    ]),
    design("split", "checklist", "attendance", "Attendance record", [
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
    design("split", "checklist", "route-alerts", "Arrival alerts", [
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
    design("reverse", "cards", "message", "Notice composer", [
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
    design("split", "cards", "enquiry-form", "New enquiry", [
      "Family",
      "Student",
      "Interest",
    ]),
    design("reverse", "timeline", "pipeline", "Enquiry pipeline", [
      "New",
      "Contacted",
      "Visit planned",
    ]),
    design("reverse", "grid", "enrollment", "Enrollment record", [
      "Joined",
      "Class",
      "Guardian",
    ]),
    design("points-first", "checklist", "ai-calling", "Call activity", [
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
    design("split", "grid", "lesson-plan", "Lesson planner", [
      "Prepare",
      "Teach",
      "Review",
    ]),
    design("reverse", "timeline", "homework", "Homework review", [
      "Assigned",
      "Submitted",
      "Reviewed",
    ]),
    design("points-first", "cards", "quiz", "Practice quiz", [
      "Question",
      "Response",
      "Score",
    ]),
    design("reverse", "grid", "english-progress", "Learning progress", [
      "Chapters",
      "Practice",
      "Completed",
    ]),
  ],
  "grade-book": [
    design("split", "cards", "exam-setup", "Exam entries", [
      "Subject",
      "Exam",
      "Marks",
    ]),
    design("reverse", "checklist", "exam-components", "Assessment breakdown", [
      "Theory",
      "Internal",
      "Practical",
    ]),
    design("split", "grid", "result-summary", "Grade summary", [
      "Total",
      "Percent",
      "Grade",
    ]),
    design("reverse", "timeline", "report-card", "Report card", [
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
    design("split", "cards", "paper-review", "Paper review", [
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
    design("points-first", "checklist", "form-responses", "Response review", [
      "Submitted",
      "Reviewed",
      "Complete",
    ]),
  ],
};
