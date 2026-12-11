// Temporary demonstration data. Replace with real Spring Boot API responses
// when the backend endpoints are ready.
export const mockSummary = {
  fullName: "Thirunesh",
  targetRole: "AI / Software Engineer",
  resumeScore: 82,
  skillsCompleted: 12,
  interviewsPracticed: 8,
  profileCompletion: 90,
  weeklyGoal: 5,
  weeklyCompleted: 3
};

export const mockActivities = [
  { id: 1, title: "Completed Java mock interview", detail: "Technical practice", time: "Today · 10:30 AM", icon: "interview", tone: "violet" },
  { id: 2, title: "Resume analysis completed", detail: "Resume score improved to 82", time: "Yesterday · 6:15 PM", icon: "resume", tone: "blue" },
  { id: 3, title: "Updated your skill profile", detail: "Added Spring Boot", time: "Yesterday · 2:40 PM", icon: "skill", tone: "green" },
  { id: 4, title: "Finished SQL practice", detail: "12 questions attempted", time: "Dec 9 · 4:20 PM", icon: "practice", tone: "orange" }
];

export const mockRecommendations = [
  { id: 1, title: "Spring Boot", category: "Backend development", reason: "Important for Java backend roles", level: "Intermediate", progress: 45 },
  { id: 2, title: "Data Structures & Algorithms", category: "Problem solving", reason: "Strengthen coding interview readiness", level: "Intermediate", progress: 62 },
  { id: 3, title: "System Design", category: "Software engineering", reason: "Build confidence for technical rounds", level: "Beginner", progress: 20 }
];

export const mockSkillGap = [
  { skill: "Java", current: 72, target: 90 },
  { skill: "Python", current: 84, target: 90 },
  { skill: "SQL", current: 48, target: 75 },
  { skill: "DSA", current: 58, target: 85 },
  { skill: "System Design", current: 28, target: 70 }
];

export const mockWeeklyProgress = [
  { day: "Mon", practice: 25 },
  { day: "Tue", practice: 42 },
  { day: "Wed", practice: 35 },
  { day: "Thu", practice: 68 },
  { day: "Fri", practice: 52 },
  { day: "Sat", practice: 82 },
  { day: "Sun", practice: 60 }
];
