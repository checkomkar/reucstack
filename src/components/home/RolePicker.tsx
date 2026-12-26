"use client";

import { useState } from "react";

const roles = [
  { name: "Backend engineer", weights: [40, 25, 20, 15], skills: ["System design", "Debugging", "Code quality", "Communication"], ask: "Design a queue that must never lose an order. What do you give up to get that?" },
  { name: "Product manager", weights: [35, 30, 20, 15], skills: ["Prioritisation", "User insight", "Communication", "Data sense"], ask: "Tell me about a feature you argued against. What evidence did you bring?" },
  { name: "Data analyst", weights: [35, 25, 25, 15], skills: ["SQL and modelling", "Interpretation", "Communication", "Curiosity"], ask: "Sign-ups rose and revenue fell in the same week. What do you check first?" },
  { name: "Sales lead", weights: [35, 30, 20, 15], skills: ["Discovery", "Negotiation", "Coaching", "Forecasting"], ask: "Walk me through a deal you chose to walk away from." },
];

export default function RolePicker() {
  const [active, setActive] = useState(0);
  const role = roles[active];

  return (
    <div className="picker">
      <div className="picker-roles" role="group" aria-label="Example roles">
        {roles.map((r, i) => (
          <button key={r.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{r.name}</button>
        ))}
      </div>
      <div aria-live="polite">
        <ul className="picker-weights">
          {role.skills.map((skill, i) => (
            <li key={i}>
              <span>{skill}</span>
              <span>{role.weights[i]}%</span>
              <span className="weight-bar" aria-hidden="true"><span style={{ transform: `scaleX(${role.weights[i] / 100})` }} /></span>
            </li>
          ))}
        </ul>
        <p className="picker-ask">“{role.ask}”</p>
      </div>
    </div>
  );
}
