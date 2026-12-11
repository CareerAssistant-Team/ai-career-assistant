import { Bell, Menu, Search, ChevronDown } from "lucide-react";

export default function Topbar({ name, onMenu }) {
  const initials = (name || "Student").split(" ").map(x => x[0]).slice(0, 2).join("").toUpperCase();
  return (
    <header className="topbar">
      <button className="menu-button" onClick={onMenu} aria-label="Open menu"><Menu size={21} /></button>
      <div className="breadcrumb">Workspace <span>/</span> <strong>Dashboard</strong></div>
      <div className="topbar-actions">
        <label className="search-box"><Search size={17} /><input placeholder="Search anything..." aria-label="Search" /><kbd>⌘ K</kbd></label>
        <button className="icon-button notification" aria-label="Notifications"><Bell size={19} /><i /></button>
        <div className="top-profile">
          <div className="avatar">{initials}</div>
          <div className="top-profile-text"><strong>{name || "Student"}</strong><small>Student</small></div>
          <ChevronDown size={16} className="muted-icon" />
        </div>
      </div>
    </header>
  );
}
