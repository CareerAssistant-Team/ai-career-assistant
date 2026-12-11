import { ArrowRight, BookOpen, Clock3, Sparkles } from "lucide-react";

export default function Recommendations({ items }) {
  return (
    <section className="panel recommendation-panel">
      <div className="panel-heading compact">
        <div><span className="eyebrow">POWERED BY CAREER AI</span><h2>Recommended for you</h2></div>
        <span className="ai-tag"><Sparkles size={12} /> AI PICKS</span>
      </div>
      <div className="recommendation-list">
        {items.map(item => <article className="recommendation" key={item.id}>
          <div className="recommendation-icon"><BookOpen size={18} /></div>
          <div className="recommendation-main">
            <div className="recommendation-title"><strong>{item.title}</strong><span>{item.level}</span></div>
            <p>{item.reason}</p>
            <div className="recommendation-progress"><div><span style={{ width: `${item.progress}%` }} /></div><small>{item.progress}% complete</small></div>
          </div>
          <button className="round-arrow" aria-label={`Open ${item.title}`}><ArrowRight size={16} /></button>
        </article>)}
      </div>
      <button className="browse-button">Explore learning paths <ArrowRight size={15} /></button>
    </section>
  );
}
