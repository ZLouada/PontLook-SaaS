import { useEffect, useRef, useState } from 'react';
import type { TrainingProps } from './TrainingExperience';

type Props = { ar: boolean; receive: TrainingProps['copy']['receive']; heading: string };
const stops = [150, 450, 750, 1050];

// All bridge geometry shares a 1200-unit baseline with the four text columns.
const range = (count: number) => Array.from({ length: count }, (_, i) => i);
const cables = range(24)
  .map((i) => {
    const y = 42 + i * 6;
    return `M${710 + i * 2.4} ${y}L${330 + i * 19} 320M${720 + i * 2.4} ${y}L${1184 - i * 14} 320`;
  })
  .join('');
const buildings = range(62)
  .map((i) => {
    const x = i * 20;
    const h = 12 + ((i * 37) % 47) + (i > 47 ? (i * 17) % 73 : i > 20 ? (i * 13) % 32 : 0);
    return `M${x} 349v-${h}h13v${h}M${x + 9} 349v-${h}`;
  })
  .join('');
const waves = range(110)
  .map((i) => `M${(i * 173) % 1190} ${359 + ((i * 29) % 52)}h${5 + ((i * 23) % 57)}`)
  .join('');
const rail = range(151)
  .map((i) => `M${i * 8} 312v9`)
  .join('');

function Bridge() {
  return (
    <svg className="ft-bridge" aria-hidden="true" viewBox="0 0 1200 420" fill="none" stroke="currentColor">
      <defs>
        <linearGradient id="pl-sunset" x2="0" y2="1">
          <stop stopColor="#ff5c00" />
          <stop offset="1" stopColor="#ffb77b" />
        </linearGradient>
        <linearGradient id="pl-haze" x2="0" y2="1">
          <stop stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
      </defs>
      <circle className="ft-sun" cx="901" cy="185" r="132" fill="url(#pl-sunset)" stroke="none" />
      <g strokeWidth=".9" stroke="#b7b5ae" fill="#fff">
        <path d={buildings} />
        <path d="M527 350V231l9-7v-22l10-12v-35h3v52l7 7v25l6 5v106M541 210v140m10-122v122M968 350V223l14-22 11 22v127M977 211v139M1070 350V188l23-24v186M1077 350V192l11-12v170M1114 350V216h23v134M1120 216v-10h11v10" />
        <path d="M170 350v-73l18-13v86M176 350v-72m142 72v-83h24v83M323 267v-9h13v9M620 350V246l18-9v113" />
      </g>
      <path d="M0 265H1200V353H0Z" fill="url(#pl-haze)" stroke="none" />
      <g opacity=".55" strokeWidth=".9">
        <path d="M0 353H1200M0 357H1200" />
        <path d={waves} stroke="#99958d" />
      </g>
      <g className="ft-ripples" stroke="#ff7934" strokeWidth="1.4">
        <path d="M815 362h165m-140 6h36m5 0h96m-149 6h105m9 0h20m-96 7h65m-49 6h54m-68 7h40m8 0h14m-33 8h21" />
      </g>
      <path d="M0 336H1200M0 332H1200" strokeWidth="1.3" />
      <path d="M0 351Q75 313 150 351Q225 313 300 351M900 351Q975 313 1050 351Q1125 313 1200 351" strokeWidth="2" />
      {[150, 300, 900, 1050].map((x) => (
        <path key={x} transform={`translate(${x} 0)`} fill="currentColor" d="M-16 331H16L5 344V357H-5V344Z" />
      ))}
      <path d="M686 33L816 351H799L682 33Z" fill="#dedcd5" />
      <path d={cables} strokeWidth=".85" className="ft-cables" />
      <path d="M710 26L850 357H819L704 26Z" fill="white" strokeWidth="2" />
      <path d="M710 26L850 357H834Z" fill="currentColor" />
      <path d="M801 360h60l-5-10h-49ZM310 358h-20v-5h20ZM890 358h20v-5h-20Z" fill="currentColor" />
      <path d={rail} strokeWidth=".8" />
      <path d="M0 312H1200M0 315H1200" strokeWidth="1" />
      <path d="M0 321H1200V330H0Z" fill="white" />
      <path d="M0 329H1200" strokeWidth="4" />
      <path d="M0 322H1200" stroke="#ff5c00" strokeWidth="5" className="ft-crossing" />
      {stops.map((x, i) => (
        <g key={x} transform={`translate(${x} 322)`}>
          <g className="ft-beacon" style={{ animationDelay: `${1.25 + i * 0.8}s` }}>
            <circle r="13" fill="#fff" strokeWidth="2" />
            <circle r="7" fill="#ff5c00" stroke="none" />
          </g>
        </g>
      ))}
    </svg>
  );
}

export function Screening({ ar, receive, heading }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  useEffect(() => {
    const node = root.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setRun((n) => n || 1);
        observer.disconnect();
      }
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="ft-screen">
      <div className="ft-panorama">
        <div className="ft-screen-head">
          <p className="ft-label">{ar ? 'مراجعة مزودي التدريب' : 'Provider screening'}</p>
          <h2>{heading}</h2>
          <p>{receive.intro}</p>
        </div>
        <div ref={root}>
          <div key={run} className={run ? 'ft-draw' : ''}>
            <Bridge />
          </div>
        </div>
        <button
          className="ft-replay"
          type="button"
          onClick={() => setRun((n) => n + 1)}
          aria-label={ar ? 'إعادة تشغيل الحركة' : 'Replay bridge animation'}
        >
          <svg
            width="21"
            height="21"
            viewBox="0 0 24 24"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 10a9 9 0 1 1 1.5 7M3 4v6h6" />
          </svg>
        </button>
      </div>
      <ol className={run ? 'ft-review-lines ft-draw' : 'ft-review-lines'} key={`lines-${run}`}>
        {receive.items.map(({ title, desc }, i) => (
          <li key={title} style={{ animationDelay: `${1.25 + i * 0.8}s` }}>
            <span aria-hidden>0{i + 1}</span>
            <h3>{title}</h3>
            <p>{desc}</p>
          </li>
        ))}
      </ol>
      <p className="ft-note">{receive.note}</p>
    </div>
  );
}
