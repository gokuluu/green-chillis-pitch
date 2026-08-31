export type TimelineStage = {
  day: string;
  title: string;
  description: string;
  deliverables: string[];
};

export const launchTimeline: TimelineStage[] = [
  {
    day: "Day 0",
    title: "Market diagnostic & priorities",
    description: "Assess demand, competition and feasibility to set priority markets.",
    deliverables: ["Market diagnostic report", "Priority market shortlist", "Success metrics agreed"],
  },
  {
    day: "Day 30",
    title: "Local setup and market plan",
    description: "Stand up the local operating layer and finalize the go-to-market plan.",
    deliverables: ["Market entry plan", "Agent shortlist", "Channel plan drafted"],
  },
  {
    day: "Day 60",
    title: "Channel activation and campaign setup",
    description: "Launch recruitment channels, agent onboarding and initial campaigns.",
    deliverables: ["Campaigns live", "Agents onboarded", "Admissions workflow active"],
  },
  {
    day: "Day 90",
    title: "Active applications / pipeline",
    description: "Pipeline is generating qualified leads and applications.",
    deliverables: ["Pipeline reporting live", "First application cohort", "Early performance read"],
  },
  {
    day: "Day 180",
    title: "Review, optimize and scale",
    description: "Review performance against targets and scale what is working.",
    deliverables: ["Performance review", "Optimization plan", "Scale-up recommendation"],
  },
];
