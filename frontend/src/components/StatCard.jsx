import { ArrowUpRight, FileCheck2, Target, MessagesSquare, UserRoundCheck } from "lucide-react";

const iconMap = {
  resume: FileCheck2, skills: Target, interviews: MessagesSquare, profile: UserRoundCheck
};

export default function StatCard({ type, label, value, suffix, note, change }) {
  const Icon = iconMap[type] || Target;
  return (
    <article className="stat-card">
      <div className={`stat-icon ${type}`}><Icon size={20} /></div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}<span>{suffix}</span></div>
      <div className="stat-foot"><span className="stat-note">{note}</span>{change && <span className="stat-change"><ArrowUpRight size={13} />{change}</span>}</div>
    </article>
  );
}
