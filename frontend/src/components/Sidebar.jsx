import {
  LayoutDashboard, UserRound, FileText, BrainCircuit, MessagesSquare,
  BriefcaseBusiness, Settings, LogOut, GraduationCap, Sparkles, X
} from "lucide-react";

const links = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "My Profile", icon: UserRound, route: "profile" },
  { label: "Resume Analyzer", icon: FileText, route: "resume" },
  { label: "Skill Gap Analysis", icon: BrainCircuit, route: "skills" },
  { label: "Interview Practice", icon: MessagesSquare, route: "interview" },
  { label: "Job Recommendations", icon: BriefcaseBusiness, route: "jobs" }
];

export default function Sidebar({ open, onClose, onNavigate }) {
  return (
    <>
      {open && <button className="sidebar-backdrop" aria-label="Close menu" onClick={onClose} />}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><GraduationCap size={22} /></div>
          <div><strong>Career<span>AI</span></strong><small>STUDENT WORKSPACE</small></div>
          <button className="mobile-close" onClick={onClose} aria-label="Close menu"><X size={19} /></button>
        </div>

        <div className="workspace-label">WORKSPACE</div>
        <nav className="side-nav">
          {links.map(({ label, icon: Icon, active, route }) => (
            <button key={label} className={`nav-link ${active ? "active" : ""}`}
              onClick={() => route && onNavigate(route)}>
              <Icon size={18} strokeWidth={1.9} /><span>{label}</span>
              {label === "Interview Practice" && <span className="nav-badge">NEW</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-promo">
          <div className="promo-icon"><Sparkles size={17} /></div>
          <strong>Your next opportunity starts here.</strong>
          <p>Small, consistent practice makes a big difference.</p>
          <div className="promo-line"><span /></div>
          <small>Keep learning every day</small>
        </div>

        <div className="sidebar-bottom">
          <button className="nav-link" onClick={() => onNavigate("settings")}><Settings size={18} /><span>Settings</span></button>
          <button className="nav-link" onClick={() => onNavigate("logout")}><LogOut size={18} /><span>Log out</span></button>
          <div className="sidebar-foot">AI Career Assistant <span>•</span> v1.0</div>
        </div>
      </aside>
    </>
  );
}
