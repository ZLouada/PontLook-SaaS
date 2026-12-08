'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

interface KineticShuttersProps {
  isAr?: boolean;
  lang?: string;
  dict?: any;
}

interface ShutterItem {
  index: string;
  title: string;
  sub: string;
  desc: string;
  footer: string;
}

const SHUTTERS_EN: ShutterItem[] = [
  {
    index: 'SPEC // 01 · DIAGNOSE',
    title: 'Pinpoint Your Exact Skill Gaps',
    sub: 'ROOT CAUSE SKILL DIAGNOSIS',
    desc: 'Unsure whether you need management training, technical upskilling, or cultural alignment? We help you diagnose the root cause before spending budget.',
    footer: 'PROTOCOL // DIAGNOSTIC',
  },
  {
    index: 'SPEC // 02 · VETTED',
    title: 'Handpicked Training Specialists',
    sub: 'PROOF OF TRACK RECORD OVER PITCHES',
    desc: 'Skip Google searches and cold sales pitches. We match you with pre-vetted corporate training firms with proven track records in your industry.',
    footer: 'PROTOCOL // VERIFIED',
  },
  {
    index: 'SPEC // 03 · DIRECT',
    title: 'Direct Access to Budget Owners',
    sub: 'SKIP GATEKEEPERS. DIRECT CONNECTION.',
    desc: 'Training providers connect directly with CHROs and L&D leaders who have active, funded requirements - not gatekeepers or interns.',
    footer: 'PROTOCOL // DIRECT ACCESS',
  },
  {
    index: 'SPEC // 04 · SCOPED',
    title: 'Pre-Scoped, Funded Engagements',
    sub: 'REAL CLIENT NEEDS, NOT COLD LEADS',
    desc: 'Every corporate request is verified for budget, timeline, and decision-maker buy-in before reaching a training partner.',
    footer: 'PROTOCOL // VERIFIED',
  },
  {
    index: 'SPEC // 05 · TOOLKITS',
    title: 'Free Regional L&D Toolkits',
    sub: 'FREE FRAMEWORKS & BENCHMARKS',
    desc: 'Practical guides, Saudization/Emiratization workforce benchmarks, and corporate training ROI templates - completely free on our blog.',
    footer: 'PROTOCOL // OPEN ACCESS',
  },
];

const SHUTTERS_AR: ShutterItem[] = [
  {
    index: 'مواصفة // 01 · تشخيص',
    title: 'شخّص فجواتك المهارية بدقة',
    sub: 'تشخيص السبب الجذري للفجوات',
    desc: 'متردد بين التدريب الإداري، أو التقني، أو تطوير ثقافة العمل؟ نساعدك على تشخيص السبب الجذري قبل إنفاق الميزانية.',
    footer: 'بروتوكول // تشخيصي',
  },
  {
    index: 'مواصفة // 02 · اعتماد',
    title: 'خبراء تدريب تم اختيارهم بعناية',
    sub: 'سجل إنجاز موثق بدلاً من الوعود',
    desc: 'تجاوز البحث العشوائي وعروض المبيعات المزعجة. نطابقك مع جهات تدريب معتمدة تمتلك سجلاً حافلاً بالنتائج المثبتة في قطاعك.',
    footer: 'بروتوكول // معتمد',
  },
  {
    index: 'مواصفة // 03 · وصول مباشر',
    title: 'وصول مباشر لأصحاب الميزانيات',
    sub: 'تجاوز الوسطاء. تواصل مباشر.',
    desc: 'يتواصل مزودو التدريب مباشرة مع رؤساء قطاع الموارد البشرية والتدريب أصحاب الميزانيات المعتمدة، وليس مع وسطاء.',
    footer: 'بروتوكول // وصول مباشر',
  },
  {
    index: 'مواصفة // 04 · جاهزية',
    title: 'فرص محددة النطاق وبميزانيات مؤكدة',
    sub: 'احتياجات حقيقية، وليست اتصالات باردة',
    desc: 'يتم التحقق من ميزانية وجدية كل طلب مؤسسي وموافقة صاحب القرار قبل ربطه بأي شريك تدريبي.',
    footer: 'بروتوكول // معتمد',
  },
  {
    index: 'مواصفة // 05 · أدلة مجانية',
    title: 'حقائب وأدلة تطويرية مجانية',
    sub: 'أطر عمل ومؤشرات مجانية',
    desc: 'أدلة عملية، ومؤشرات فجوات التوطين الخليجية، ونماذج قياس عائد الاستثمار على التدريب - مجاناً بالكامل على مدونتنا.',
    footer: 'بروتوكول // وصول مفتوح',
  },
];

function easeSwiss(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return 1 - Math.pow(1 - t, 4.2);
}

function getPolylineLength(points: { x: number; y: number }[]): number {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
  }
  return total;
}

function pointsToPathD(points: { x: number; y: number }[]): string {
  return points
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
    .join(' ');
}

export default function KineticShutters({ isAr = false }: KineticShuttersProps) {
  const BRIDGE_HEIGHT = 116;
  const APEX_Y = 6;
  const ACTIVE_DRAW_DURATION = 460;
  const FRAME_PULSE_DURATION = 560;

  const shutters = isAr ? SHUTTERS_AR : SHUTTERS_EN;

  // Default to Shutter 03 active (index 2)
  const [activeShutter, setActiveShutter] = useState(2);
  const activeShutterRef = useRef(2);
  activeShutterRef.current = activeShutter;

  const hasEnteredViewportRef = useRef(false);
  const baseDrawStartTimeRef = useRef<number | null>(null);
  const activeDrawStartTimeRef = useRef<number | null>(null);
  const activePathCompleteRef = useRef(false);
  const terminalLockStartTimeRef = useRef<number | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const bridgeWrapRef = useRef<HTMLDivElement>(null);
  const bridgeSvgRef = useRef<SVGSVGElement>(null);
  const bridgeDatumRef = useRef<SVGLineElement>(null);
  const bridgeApexHubRef = useRef<SVGRectElement>(null);
  const bridgeActivePathRef = useRef<SVGPathElement>(null);
  const bridgeTerminalNodeRef = useRef<SVGRectElement>(null);
  const bridgeTerminalFrameRef = useRef<SVGRectElement>(null);

  const basePathsRef = useRef<(SVGPathElement | null)[]>([]);
  const draftPathsRef = useRef<(SVGPathElement | null)[]>([]);

  const shuttersRowRef = useRef<HTMLDivElement>(null);
  const shutterBladesRef = useRef<(HTMLDivElement | null)[]>([]);

  const triggerActiveVectorDraw = useCallback(() => {
    activeDrawStartTimeRef.current = performance.now();
    activePathCompleteRef.current = false;
    terminalLockStartTimeRef.current = null;

    if (bridgeTerminalNodeRef.current) {
      bridgeTerminalNodeRef.current.setAttribute('opacity', '0');
    }
    if (bridgeTerminalFrameRef.current) {
      bridgeTerminalFrameRef.current.setAttribute('opacity', '0');
    }
  }, []);

  const activateShutter = useCallback(
    (index: number) => {
      if (index === activeShutterRef.current) return;
      setActiveShutter(index);
      activeShutterRef.current = index;

      if (hasEnteredViewportRef.current) {
        triggerActiveVectorDraw();
      }
    },
    [triggerActiveVectorDraw]
  );

  useEffect(() => {
    let rafId: number;

    const renderBridgeFrame = (now: number) => {
      const wrap = bridgeWrapRef.current;
      const svg = bridgeSvgRef.current;
      const datum = bridgeDatumRef.current;
      const apexHub = bridgeApexHubRef.current;
      const activePath = bridgeActivePathRef.current;
      const terminalNode = bridgeTerminalNodeRef.current;
      const terminalFrame = bridgeTerminalFrameRef.current;

      if (wrap && svg && datum && apexHub && activePath && terminalNode && terminalFrame) {
        const wrapRect = wrap.getBoundingClientRect();
        const width = wrapRect.width;

        if (width > 0) {
          svg.setAttribute('viewBox', `0 0 ${width.toFixed(1)} ${BRIDGE_HEIGHT}`);

          // 1. Datum Line & Apex Hub at (50%, 6px)
          const apexX = width * 0.5;
          datum.setAttribute('x1', '0');
          datum.setAttribute('y1', String(APEX_Y));
          datum.setAttribute('x2', width.toFixed(1));
          datum.setAttribute('y2', String(APEX_Y));

          apexHub.setAttribute('x', (apexX - 4).toFixed(2));
          apexHub.setAttribute('y', String(APEX_Y - 4));

          // 2. Measure top-center coordinates of all 5 shutters
          const isStacked = window.innerWidth <= 1024;
          const shutterCenters = shutterBladesRef.current.map((blade, idx) => {
            if (isStacked || !blade) {
              return ((idx + 0.5) / shutters.length) * width;
            }
            const rect = blade.getBoundingClientRect();
            return rect.left - wrapRect.left + rect.width * 0.5;
          });

          // 3. Base Structural Paths & Secondary Dashed Drafting Lines
          shutterCenters.forEach((targetX, idx) => {
            const basePoints = [
              { x: apexX, y: APEX_Y },
              { x: apexX, y: 40 },
              { x: targetX, y: 82 },
              { x: targetX, y: BRIDGE_HEIGHT },
            ];
            const baseD = pointsToPathD(basePoints);
            const baseEl = basePathsRef.current[idx];

            if (baseEl) {
              baseEl.setAttribute('d', baseD);
              const len = getPolylineLength(basePoints);
              baseEl.style.strokeDasharray = `${len.toFixed(2)}`;

              if (!hasEnteredViewportRef.current) {
                baseEl.style.transition = 'none';
                baseEl.style.strokeDashoffset = `${len.toFixed(2)}`;
              } else if (baseDrawStartTimeRef.current !== null) {
                const staggerDelay = idx * 55;
                const elapsed = now - baseDrawStartTimeRef.current - staggerDelay;
                if (elapsed <= 0) {
                  baseEl.style.strokeDashoffset = `${len.toFixed(2)}`;
                } else {
                  const t = Math.min(elapsed / 540, 1);
                  const offset = len * (1 - easeSwiss(t));
                  baseEl.style.strokeDashoffset = `${offset.toFixed(2)}`;
                }
              } else {
                baseEl.style.strokeDashoffset = '0';
              }
            }

            const draftPoints = [
              { x: apexX, y: APEX_Y },
              { x: apexX, y: 44 },
              { x: targetX, y: 86 },
              { x: targetX, y: BRIDGE_HEIGHT },
            ];
            const draftEl = draftPathsRef.current[idx];
            if (draftEl) {
              draftEl.setAttribute('d', pointsToPathD(draftPoints));
            }
          });

          // 4. Active Vector Path & Terminal Square Lock-In
          const currentActiveIdx = activeShutterRef.current;
          const activeTargetX = shutterCenters[currentActiveIdx] ?? apexX;
          const activePoints = [
            { x: apexX, y: APEX_Y },
            { x: apexX, y: 40 },
            { x: activeTargetX, y: 82 },
            { x: activeTargetX, y: BRIDGE_HEIGHT },
          ];
          const activeLen = getPolylineLength(activePoints);
          activePath.setAttribute('d', pointsToPathD(activePoints));
          activePath.style.strokeDasharray = `${activeLen.toFixed(2)}`;

          if (!hasEnteredViewportRef.current || activeDrawStartTimeRef.current === null) {
            activePath.style.strokeDashoffset = `${activeLen.toFixed(2)}`;
          } else {
            const elapsed = now - activeDrawStartTimeRef.current;
            const rawT = Math.min(Math.max(elapsed / ACTIVE_DRAW_DURATION, 0), 1);
            const easedT = easeSwiss(rawT);
            const offset = activeLen * (1 - easedT);
            activePath.style.strokeDashoffset = `${offset.toFixed(2)}`;

            if (rawT >= 0.94 && !activePathCompleteRef.current) {
              activePathCompleteRef.current = true;
              terminalLockStartTimeRef.current = now;
            }
          }

          // 5. Terminal Node & Expanding Hairline Frame
          if (activePathCompleteRef.current) {
            const nodeSize = 6;
            const nodeX = activeTargetX - nodeSize * 0.5;
            const nodeY = BRIDGE_HEIGHT - nodeSize;
            terminalNode.setAttribute('x', nodeX.toFixed(2));
            terminalNode.setAttribute('y', nodeY.toFixed(2));
            terminalNode.setAttribute('opacity', '1');

            if (terminalLockStartTimeRef.current !== null) {
              const frameElapsed = now - terminalLockStartTimeRef.current;
              if (frameElapsed <= FRAME_PULSE_DURATION) {
                const ft = easeSwiss(frameElapsed / FRAME_PULSE_DURATION);
                const expandedSize = 6 + ft * 18;
                const frameX = activeTargetX - expandedSize * 0.5;
                const frameY = BRIDGE_HEIGHT - nodeSize * 0.5 - expandedSize * 0.5;
                const frameOpacity = Math.max(0, 1 - ft);

                terminalFrame.setAttribute('x', frameX.toFixed(2));
                terminalFrame.setAttribute('y', frameY.toFixed(2));
                terminalFrame.setAttribute('width', expandedSize.toFixed(2));
                terminalFrame.setAttribute('height', expandedSize.toFixed(2));
                terminalFrame.setAttribute('opacity', frameOpacity.toFixed(3));
              } else {
                terminalFrame.setAttribute('opacity', '0');
              }
            }
          }
        }
      }

      rafId = requestAnimationFrame(renderBridgeFrame);
    };

    rafId = requestAnimationFrame(renderBridgeFrame);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [shutters.length, ACTIVE_DRAW_DURATION, FRAME_PULSE_DURATION]);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    const startEntrance = () => {
      if (hasEnteredViewportRef.current) return;
      hasEnteredViewportRef.current = true;
      if (bridgeWrapRef.current) {
        bridgeWrapRef.current.classList.add('is-entered');
      }
      baseDrawStartTimeRef.current = performance.now();

      timer = setTimeout(() => {
        triggerActiveVectorDraw();
      }, 290);
    };

    const section = sectionRef.current;
    if (!section) return;

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              startEntrance();
              observer.disconnect();
            }
          });
        },
        { threshold: 0.15 }
      );
      observer.observe(section);

      return () => {
        observer.disconnect();
        if (timer) clearTimeout(timer);
      };
    } else {
      startEntrance();
      return () => {
        if (timer) clearTimeout(timer);
      };
    }
  }, [triggerActiveVectorDraw]);

  return (
    <section
      ref={sectionRef}
      className="capabilities-section kinetic-swiss-container"
      id="capabilitiesSection"
      aria-label="Platform Architecture"
    >
      {/* Top Architectural SVG Bridge */}
      <div ref={bridgeWrapRef} className="bridge-wrap" id="bridgeWrap" aria-hidden="true">
        <svg ref={bridgeSvgRef} className="bridge-svg" id="bridgeSvg" width="100%" height="116">
          {/* Horizontal Datum Line */}
          <line ref={bridgeDatumRef} className="bridge-datum" id="bridgeDatum" x1="0" y1="6" x2="1200" y2="6" />

          {/* 5 Base Structural Vector Tracks */}
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={`base-${i}`}
              ref={(el) => {
                basePathsRef.current[i] = el;
              }}
              className="bridge-base-path"
              id={`bridgeBase${i}`}
            />
          ))}

          {/* 5 Secondary Dashed Drafting Lines */}
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={`draft-${i}`}
              ref={(el) => {
                draftPathsRef.current[i] = el;
              }}
              className="bridge-draft-path"
              id={`bridgeDraft${i}`}
            />
          ))}

          {/* Active 1.5px Solid #FFFFFF Vector Path */}
          <path ref={bridgeActivePathRef} className="bridge-active-path" id="bridgeActivePath" />

          {/* Top Apex Hub: 8px x 8px #FFFFFF Square Node at (50%, 6px) */}
          <rect ref={bridgeApexHubRef} className="bridge-apex-hub" id="bridgeApexHub" x="596" y="2" width="8" height="8" />

          {/* Expanding Hairline Square Frame */}
          <rect
            ref={bridgeTerminalFrameRef}
            className="bridge-terminal-frame"
            id="bridgeTerminalFrame"
            x="597"
            y="110"
            width="6"
            height="6"
            opacity="0"
          />

          {/* 6px x 6px #FFFFFF Square Terminal Node */}
          <rect
            ref={bridgeTerminalNodeRef}
            className="bridge-terminal-node"
            id="bridgeTerminalNode"
            x="597"
            y="110"
            width="6"
            height="6"
            opacity="0"
          />
        </svg>
      </div>

      {/* 5 Expanding Kinetic Shutters */}
      <div className="shutters-frame" id="shuttersFrame">
        <div ref={shuttersRowRef} className="shutters-row" id="shuttersRow">
          {shutters.map((shutter, idx) => {
            const isSelected = idx === activeShutter;
            return (
              <div
                key={idx}
                ref={(el) => {
                  shutterBladesRef.current[idx] = el;
                }}
                className={`shutter-blade ${isSelected ? 'is-active' : ''}`}
                role="button"
                tabIndex={0}
                aria-expanded={isSelected}
                data-shutter={idx}
                onMouseEnter={() => activateShutter(idx)}
                onClick={() => activateShutter(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    activateShutter(idx);
                  }
                }}
              >
                <div className="shutter-header">
                  <span className="shutter-index" data-index={shutter.index}>
                    {shutter.index}
                  </span>
                </div>

                <div className="shutter-body">
                  <h3 className="shutter-title">{shutter.title}</h3>
                  <div className="shutter-reveal-wrap">
                    <div className="shutter-reveal-inner">
                      <div className="shutter-sub-mask">
                        <p className="shutter-sub">{shutter.sub}</p>
                      </div>
                      <div className="shutter-desc-mask">
                        <p className="shutter-desc">{shutter.desc}</p>
                      </div>
                      <div className="shutter-footer-mask">
                        <div className="shutter-footer">{shutter.footer}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
