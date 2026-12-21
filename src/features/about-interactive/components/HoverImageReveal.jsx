// Hover Image Reveal — adapted from Originkit for keyboard, mouse and touch.
// The image reel uses CSS transforms so it needs no second motion library.
import React, { useRef, useState } from 'react';

function Diagram({ id }) {
  if (id === 'nvidia-dl') {
    const layers = [3, 5, 5, 2].map((size, i) =>
      Array.from({ length: size }, (_, j) => [90 + i * 80, 120 + (j - (size - 1) / 2) * 37]));
    return <>
      {layers.slice(1).map((layer, i) => layer.map(([x, y]) =>
        layers[i].map(([a, b]) =>
          <line key={x + '-' + y + '-' + b} x1={a} y1={b} x2={x} y2={y} opacity=".48" />)))}
      {layers.flat().map(([x,y]) => <circle key={x + '-' + y} cx={x} cy={y} r="6" fill="#132011" strokeWidth="2.5" />)}
    </>;
  }
  if (id === 'gcp-track') return <>
    {[2,1,0].map(i => <path key={i} d="M99 133 210 95 321 133 210 172Z"
      transform={'translate(0 ' + (i * 18) + ')'} fill="#0a1a38" strokeWidth="2" />)}
    <path d="M166 134a26 26 0 1 1 6-52 42 42 0 0 1 82-3 28 28 0 1 1 0 55Z" fill="#122a56" strokeWidth="3" />
    <path d="M210 116V75m-18 18 18-18 18 18" stroke="white" strokeWidth="3" />
  </>;
  if (id === 'kaggle-ml') return <>
    <path d="M210 49V76H142V113M210 76H278V113M142 113V149H105V187M142 149H179V187M278 113V149H241V187M278 149H315V187" strokeWidth="2"/>
    {[[210,49],[142,113],[278,113],[105,187],[179,187],[241,187],[315,187]].map(([x,y], i) =>
      <rect key={x} x={x-12} y={y-12} width="24" height="24" rx={i < 3 ? 4 : 12}
        transform={'rotate(45 ' + x + ' ' + y + ')'} fill={i < 3 ? '#082233' : 'currentColor'} strokeWidth="2"/>)}
  </>;
  return <>
    <rect x="96" y="45" width="228" height="150" fill="#191919" rx="14" strokeWidth="2"/>
    <path d="M96 75H324" opacity=".6"/>
    <path d="M112 60H138" strokeWidth="5" strokeDasharray="1 10"/>
    <path d="m126 106 9 8-9 8m17-16 9 8-9 8m17-16 9 8-9 8M187 120h20" strokeWidth="4"/>
    <path d="M126 145h61m15 0h63m-139 19h45m15 0h38" stroke="#89bcff" strokeWidth="5"/>
  </>;
}

function CourseArtwork({ item }) {
  return <svg className="course-figure" viewBox="0 0 420 240" fill="none" stroke="currentColor"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <g opacity=".3">
      <circle cx="210" cy="120" r="110" strokeDasharray="1 5"/>
      <circle cx="210" cy="120" r="86"/>
      <path d="M14 120H406M210 6V234" strokeDasharray="3 5"/>
      {[0,1,2,3].map(i => <path key={i} d="M210 6v9M210 225v9" transform={'rotate(' + i*45 + ' 210 120)'} />)}
    </g>
    <Diagram id={item.id}/>
  </svg>;
}

export default function HoverImageReveal({ items }) {
  const [active, setActive] = useState(0);
  const reel = useRef(null);

  function follow(event) {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    // Limit the cursor offset so the preview never obscures a title.
    reel.current.style.setProperty('--x', (event.clientX - rect.left) / rect.width * 24 - 12 + 'px');
    reel.current.style.setProperty('--y', (event.clientY - rect.top) / rect.height * 28 - 14 + 'px');
  }

  return (
    <div className="course-reveal">
      <div className="course-list" onPointerMove={follow}
        onPointerLeave={() => { reel.current.style.removeProperty('--x'); reel.current.style.removeProperty('--y'); }}>
        {items.map((item, i) => (
          <button key={item.id} className="course-row" type="button" aria-pressed={active === i}
            aria-controls="coursePreview" style={{ '--tint': item.accent }}
            onPointerEnter={e => { if (e.pointerType === 'mouse') setActive(i); }}
            onFocus={() => setActive(i)} onClick={() => setActive(i)}>
            <span aria-hidden="true">0{i + 1}</span>
            <span>
              <span className="course-title">
                <span>{item.title}</span><span aria-hidden="true">{item.title}</span>
              </span>
              <small>{item.subtitle}</small>
            </span>
            <span aria-hidden="true">→</span>
          </button>
        ))}
      </div>
      <div className="course-reel" ref={reel} id="coursePreview" aria-live="polite">
        {items.map((item, i) => (
          <div key={item.id} className="course-slide" aria-hidden={i !== active}
            style={{ '--tint': item.accent, transform: 'translateY(' + Math.sign(i - active) * 100 + '%)' }}>
            <span>{item.tag}</span>
            <CourseArtwork item={item}/>
            <p>{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
