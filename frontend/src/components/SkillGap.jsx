import { ArrowUpRight } from "lucide-react";

export default function SkillGap({ skills }) {
  return (
    <section className="panel skill-panel">
      <div className="panel-heading">
        <div><span className="eyebrow">YOUR DEVELOPMENT</span><h2>Skill gap overview</h2><p>Compare your current level with your target.</p></div>
        <button className="text-button">View analysis <ArrowUpRight size={15} /></button>
      </div>
      <div className="skill-legend"><span><i className="legend-current" /> Current level</span><span><i className="legend-target" /> Target level</span></div>
      <div className="skill-list">
        {skills.map(item => (
          <div className="skill-row" key={item.skill}>
            <div className="skill-row-top"><strong>{item.skill}</strong><span>{item.current}% <em>/ {item.target}% target</em></span></div>
            <div className="skill-track"><div className="skill-target" style={{ width: `${item.target}%` }} /><div className="skill-current" style={{ width: `${item.current}%` }} /></div>
          </div>
        ))}
      </div>
    </section>
  );
}
