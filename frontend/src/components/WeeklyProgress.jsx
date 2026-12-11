import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function WeeklyProgress({ data }) {
  return (
    <section className="panel progress-panel">
      <div className="panel-heading">
        <div><span className="eyebrow">YOUR CONSISTENCY</span><h2>Weekly progress</h2><p>Practice activity over the last 7 days.</p></div>
        <span className="period-pill">Last 7 days</span>
      </div>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 5, left: -22, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f5" />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#8b93a5", fontSize: 12 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: "#a0a7b5", fontSize: 11 }} tickFormatter={v => `${v}%`} />
            <Tooltip cursor={{ fill: "#f5f6fb" }} contentStyle={{ border: "1px solid #edf0f5", borderRadius: 12, boxShadow: "0 8px 24px #18213a12" }} formatter={v => [`${v}%`, "Activity"]} />
            <Bar dataKey="practice" fill="#6958e8" radius={[6, 6, 0, 0]} maxBarSize={34} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="chart-caption"><span><i /> Daily learning activity</span><strong>+18.4% <small>vs last week</small></strong></div>
    </section>
  );
}
