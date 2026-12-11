import { useEffect, useState } from "react";
import { ArrowRight, CalendarDays, ChevronRight, Flame, Sparkles, Target, Zap } from "lucide-react";
import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";
import StatCard from "./components/StatCard.jsx";
import SkillGap from "./components/SkillGap.jsx";
import WeeklyProgress from "./components/WeeklyProgress.jsx";
import ActivityList from "./components/ActivityList.jsx";
import Recommendations from "./components/Recommendations.jsx";
import {
  mockSummary, mockActivities, mockRecommendations, mockSkillGap, mockWeeklyProgress
} from "./data/mockDashboard.js";
import {
  getDashboardSummary, getDashboardActivities, getDashboardRecommendations, getSkillGap
} from "./services/dashboardApi.js";

const useMockFallback = import.meta.env.VITE_USE_MOCK_FALLBACK !== "false";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [summary, setSummary] = useState(mockSummary);
  const [activities, setActivities] = useState(mockActivities);
  const [recommendations, setRecommendations] = useState(mockRecommendations);
  const [skills, setSkills] = useState(mockSkillGap);
  const [loading, setLoading] = useState(true);
  const [apiMode, setApiMode] = useState("sample");

  useEffect(() => {
    let active = true;
    async function loadDashboard() {
      try {
        const results = await Promise.allSettled([
          getDashboardSummary(), getDashboardActivities(),
          getDashboardRecommendations(), getSkillGap()
        ]);
        if (!active) return;
        const [s, a, r, g] = results;
        const anySuccess = results.some(x => x.status === "fulfilled");
        if (anySuccess) {
          if (s.status === "fulfilled") setSummary({ ...mockSummary, ...s.value });
          if (a.status === "fulfilled") setActivities(a.value);
          if (r.status === "fulfilled") setRecommendations(r.value);
          if (g.status === "fulfilled") setSkills(g.value);
          setApiMode("connected");
        } else if (!useMockFallback) {
          setApiMode("offline");
        }
      } catch {
        if (active) setApiMode("sample");
      } finally {
        if (active) setLoading(false);
      }
    }
    loadDashboard();
    return () => { active = false; };
  }, []);

  function navigate(route) {
    if (route === "logout") {
      alert("Connect this action to your team's JWT logout flow.");
    } else if (route === "profile") {
      alert("Profile page will be provided by your teammate. Connect the shared route when it is merged.");
    } else {
      alert(`${route} module is a future integration point. Connect it when that module is ready.`);
    }
    setMenuOpen(false);
  }

  const name = summary.fullName || summary.name || "Student";
  const today = new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long" }).format(new Date());

  return (
    <div className="app-shell">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} onNavigate={navigate} />
      <main className="main-area">
        <Topbar name={name} onMenu={() => setMenuOpen(true)} />
        <div className="dashboard-content">
          <section className="welcome-row">
            <div>
              <div className="date-line"><CalendarDays size={14} /> {today}</div>
              <h1>Good to see you, {name.split(" ")[0]} <span className="wave">✦</span></h1>
              <p>Here's your career preparation snapshot. Keep building momentum.</p>
            </div>
            <div className="welcome-actions">
              <span className={`connection-status ${apiMode}`}><i />{apiMode === "connected" ? "Backend connected" : apiMode === "offline" ? "Backend unavailable" : "Sample data preview"}</span>
              <button className="primary-button" onClick={() => window.location.reload()}><Zap size={16} /> Refresh dashboard</button>
            </div>
          </section>

          <section className="hero-banner">
            <div className="hero-glow" />
            <div className="hero-copy">
              <div className="hero-kicker"><Sparkles size={14} /> YOUR CAREER JOURNEY</div>
              <h2>Turn your preparation<br />into your next opportunity.</h2>
              <p>Stay focused, track your progress, and take one step closer to your target role.</p>
              <button onClick={() => navigate("interview")} className="hero-button">Continue preparing <ArrowRight size={16} /></button>
            </div>
            <div className="hero-side">
              <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
              <div className="hero-stat"><div className="hero-stat-icon"><Flame size={21} /></div><div><strong>{summary.weeklyCompleted ?? 3} <small>/ {summary.weeklyGoal ?? 5}</small></strong><span>Weekly goals completed</span></div></div>
              <div className="hero-mini"><Target size={16} /><span>Consistency is your superpower.</span></div>
            </div>
          </section>

          <div className="section-title-row"><div><span className="eyebrow">YOUR OVERVIEW</span><h2>Preparation at a glance</h2></div><span className="updated-label">Updated just now</span></div>
          <section className="stats-grid">
            <StatCard type="resume" label="Resume score" value={summary.resumeScore ?? 0} suffix="/100" note="Your resume strength" change="+6 pts" />
            <StatCard type="skills" label="Skills completed" value={summary.skillsCompleted ?? 0} suffix="" note="Skills in your roadmap" change="On track" />
            <StatCard type="interviews" label="Interviews practiced" value={summary.interviewsPracticed ?? 0} suffix="" note="Practice sessions" change="+2 this week" />
            <StatCard type="profile" label="Profile completion" value={summary.profileCompletion ?? 0} suffix="%" note="Make your profile stand out" change="Almost there" />
          </section>

          <section className="middle-grid">
            <WeeklyProgress data={mockWeeklyProgress} />
            <SkillGap skills={skills} />
          </section>

          <section className="bottom-grid">
            <ActivityList activities={activities} />
            <Recommendations items={recommendations} />
          </section>

          <footer className="dashboard-footer"><span>© {new Date().getFullYear()} AI Career Assistant</span><span>Built to help you move forward <Sparkles size={13} /></span></footer>
          {loading && <div className="loading-note">Checking for the latest dashboard data…</div>}
        </div>
      </main>
    </div>
  );
}
