import React, { useState } from 'react';

export default function ProcessFlow({ steps, label }) {
  const [step, select] = useState(0);
  return (
    <div className="process-flow" role="group" aria-label={label}>
      <div className="flow-steps">
        {steps.map(([title], i) => (
          <button type="button" key={title} onClick={() => select(i)} aria-pressed={step === i}>
            <span aria-hidden="true">0{i + 1}</span>{title}
          </button>
        ))}
      </div>
      <p aria-live="polite" aria-atomic="true"><span key={step}>{steps[step][1]}</span></p>
    </div>
  );
}
