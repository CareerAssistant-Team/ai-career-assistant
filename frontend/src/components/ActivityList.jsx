import { FileText, MessagesSquare, Brain, CheckCircle2, Clock3 } from "lucide-react";

const icons = { resume: FileText, interview: MessagesSquare, skill: Brain, practice: CheckCircle2 };

export default function ActivityList({ activities }) {
  return (
    <section className="panel activity-panel">
      <div className="panel-heading compact">
        <div><span className="eyebrow">STAY IN THE LOOP</span><h2>Recent activity</h2></div>
        <button className="text-button">View all</button>
      </div>
      <div className="activity-list">
        {activities.map(item => {
          const Icon = icons[item.icon] || CheckCircle2;
          return <div className="activity-item" key={item.id}>
            <div className={`activity-icon ${item.tone || "blue"}`}><Icon size={17} /></div>
            <div className="activity-copy"><strong>{item.title}</strong><span>{item.detail}</span></div>
            <div className="activity-time"><Clock3 size={12} />{item.time}</div>
          </div>;
        })}
      </div>
    </section>
  );
}
