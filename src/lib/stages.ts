// Recovery stages as reported by community members.
// IMPORTANT: observational language only — no timeline promises.
export interface Stage {
  id: string;
  label: string;
  title: string;
  reported: string[];
  note: string;
  detail: string;
}
export const STAGES: Stage[] = [
  { id: "day-1", label: "Day 1", title: "Day 1: Starting",
    reported: [
      "Some community members report a strong initial commitment and relief after deciding to stop.",
      "Some describe urges arriving within the first day, often tied to familiar situations.",
    ],
    note: "Starting points differ. Day 1 is a decision point, not a prediction of what follows.",
    detail: "Day 1: Starting presents observational community reports about the decision to stop. Some community members report a strong initial commitment and relief after deciding to stop, while some describe urges arriving within the first day, often tied to familiar situations. The stage keeps these reports observational and does not treat them as a single shared experience. The note adds that starting points differ and that Day 1 is a decision point, not a prediction of what follows." },
  { id: "day-3", label: "Day 3", title: "Day 3: Early urges",
    reported: [
      "Several community members describe the first few days as the hardest part of their attempts.",
      "Some report using distraction and environment changes during early urges.",
    ],
    note: "No specific change is guaranteed on any day.",
    detail: "The Day 3: Early urges page gathers community reports about early urges and the first few days. Several community members describe the first few days as the hardest part of their attempts, and some report using distraction and environment changes during early urges. The title identifies early urges as the focus of the stage, while the accounts remain observational and do not establish a guaranteed change. The note adds that no specific change is guaranteed on any day." },
  { id: "day-7", label: "Day 7", title: "Day 7: First week",
    reported: [
      "Some community members report a sense of achievement after the first week.",
      "Several describe urges that came in waves rather than continuously.",
    ],
    note: "Reports vary widely between individuals.",
    detail: "The Day 7: First week page brings together community reports about the first week. Some community members report a sense of achievement after the first week, while several describe urges that came in waves rather than continuously. The title identifies the first week as the stage being described, and the accounts are presented as observational community reports. The note adds that reports vary widely between individuals, so there is no single description of this stage." },
  { id: "day-14", label: "Day 14", title: "Day 14: Two weeks",
    reported: [
      "Some report that recognizing their personal triggers became easier around this point.",
      "Several describe a reduction in how often urges interrupted their day.",
    ],
    note: "These are community observations, not measured outcomes.",
    detail: "The Day 14: Two weeks page brings together community reports about recognizing personal triggers and how often urges interrupted the day. Some community members report that recognizing their personal triggers became easier around this point, while several describe a reduction in how often urges interrupted their day. The page title identifies this as the two-week stage, and the descriptions remain observational community reports from some members. The note emphasizes that these are community observations, not measured outcomes." },
  { id: "day-21", label: "Day 21", title: "Day 21: Three weeks",
    reported: [
      "Some community members describe new habits starting to feel more natural.",
      "Others report that urges returned in specific high-risk situations.",
    ],
    note: "Setbacks at any stage are commonly described and are not failure.",
    detail: "The Day 21: Three weeks page brings together community reports about new habits and urges during this stage. Some community members describe new habits starting to feel more natural, while others report that urges returned in specific high-risk situations. The page title identifies this as the three-week stage, and the accounts are presented as observational community reports. The note adds that setbacks at any stage are commonly described in community reports and are not failure." },
  { id: "day-30", label: "Day 30", title: "Day 30: One month",
    reported: [
      "Several community members describe the one-month mark as meaningful for confidence.",
      "Some report that sleep and mood improved; others report no noticeable change.",
    ],
    note: "No fixed timeline applies; experiences differ.",
    detail: "The Day 30: One month page presents community reports about the one-month mark. Several community members describe the one-month mark as meaningful for confidence, while some report that sleep and mood improved and others report no noticeable change. The page title identifies this as the one-month stage, and the accounts are presented as observational community reports. The note adds that no fixed timeline applies and that experiences differ, so the reports do not describe one shared experience." },
  { id: "day-45", label: "Day 45", title: "Day 45: Six weeks",
    reported: [
      "Some report urges becoming less frequent but still present.",
      "Several describe keeping structured schedules as helpful at this stage.",
    ],
    note: "Presence or absence of urges is not a measure of worth or progress for everyone.",
    detail: "The Day 45: Six weeks page brings together community reports at this stage. Some community members report urges becoming less frequent but still present, while several describe keeping structured schedules as helpful at this stage. The page title identifies this as the six-week stage, and the accounts are presented as observational community reports. The note adds that whether urges are present or absent is not a measure of worth or progress for everyone." },
  { id: "day-60", label: "Day 60", title: "Day 60: Two months",
    reported: [
      "Some community members describe feeling more control over their responses to triggers.",
      "Others report a period where urges temporarily increased.",
    ],
    note: "Non-linear patterns are common in community reports.",
    detail: "The Day 60: Two months page brings together community reports at this stage. Some community members describe feeling more control over their responses to triggers, while others report a period where urges temporarily increased. The page title identifies this as the Day 60: Two months stage, and the accounts are presented as observational community reports. These community accounts describe different experiences, and the note adds that non-linear patterns are common in community reports." },
  { id: "day-90", label: "Day 90", title: "Day 90: Three months",
    reported: [
      "Several community members describe three months as a commonly discussed milestone.",
      "Some report meaningful changes in their relationship with urges; others report relapse around this point.",
    ],
    note: "This platform does not endorse any '90-day cure' claim. There is no evidence that a fixed number of days produces a specific outcome.",
    detail: "The Day 90: Three months page brings together community reports at this stage. Several community members describe three months as a commonly discussed milestone, while some report meaningful changes in their relationship with urges and others report relapse around this point. The page title identifies this as the three-month stage, and the accounts are presented as community reports. The note states that the platform does not endorse any '90-day cure' claim and that there is no evidence a fixed number of days produces a specific outcome." },
  { id: "6-months", label: "6 Months", title: "6 Months: Longer-term",
    reported: [
      "Some longer-term reports describe recovery as an ongoing practice rather than a finished state.",
      "Several describe confidence growing with sustained practice.",
    ],
    note: "Long-term reports are fewer and self-selected; they do not represent all outcomes.",
    detail: "The 6 Months: Longer-term page brings together longer-term community reports. Some longer-term reports describe recovery as an ongoing practice rather than a finished state, while several describe confidence growing with sustained practice. The page title identifies this as the 6 Months: Longer-term stage, and the accounts are presented as observational community reports rather than a universal account. The note adds that long-term reports are fewer and self-selected and do not represent all outcomes." },
  { id: "1-year", label: "1 Year", title: "1 Year and beyond",
    reported: [
      "Some one-year reports describe significantly reduced distress around pornography use.",
      "Several emphasize that occasional urges can still occur and are managed rather than eliminated.",
    ],
    note: "Community long-term reports are anecdotal and cannot be generalized.",
    detail: "The 1 Year: 1 Year and beyond page brings together community reports at the one-year point. Some one-year reports describe significantly reduced distress around pornography use, while several emphasize that occasional urges can still occur and are managed rather than eliminated. The page title identifies this as the 1 Year and beyond stage, and the accounts are presented as observational community reports. The note adds that community long-term reports are anecdotal and cannot be generalized." },
];
