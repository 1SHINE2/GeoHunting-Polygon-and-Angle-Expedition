import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles, XCircle } from 'lucide-react';
import { POLYGON_CATALOG } from '../data/curriculum';
import UnrolledScroll from './StorybookScroll';
import mascotBoyUrl from '../assets/mascot-boy.png';
import mascotGirlUrl from '../assets/mascot-girl.png';
import ch1WheelBlankUrl from '../assets/ch1-wheel-blank.png';
import ch1ToolIconUrl from '../assets/pillar-2-icon.png';
import ch2ToolIconUrl from '../assets/ch2-pillar-2-icon.png';
import ch3ToolIconUrl from '../assets/ch3-pillar-2-icon.png';

const CHAPTER_DIALOGUE = {
  1: {
    toolIcon: ch1ToolIconUrl,
    toolAlt: 'Angle Measurement Wheel',
    objectivesSpeech:
      "Hey UCLM Explorer! Your first stop on the way to the Student Lounge is Gate 2. To get past Gate 2, we'll learn how to measure turns from 0° to 360° with the Angle Measurement Wheel:",
    overviewSpeech:
      'Here is our Expedition Plan! Step through three bite-sized visual lessons before launching the interactive wheel lab.',
    overviewSteps: [
      { title: '1. What Is an Angle?', desc: 'Vertex, rays, and degree measure of turn' },
      { title: '2. Inside the Wheel Tool', desc: 'Master all 5 dials, ticks, and indicator pins' },
      { title: '3. Five Types of Angles', desc: 'Acute, Right, Obtuse, Straight & Reflex (0°–359°)' },
      { title: '4. Lab, Mastery & Quiz', desc: 'Hands-on building and angle classification' },
    ],
    slideTitles: [
      'Learning Objectives',
      'Course Overview',
      'Lesson 1: Anatomy of an Angle',
      'Lesson 2: Inside the Angle Wheel',
      'Lesson 3: Types of Angles',
    ],
  },
  2: {
    toolIcon: ch2ToolIconUrl,
    toolAlt: 'Poly-Sticks',
    objectivesSpeech:
      "Past Gate 2! Next up: the UCLM Staircase (left) and Elevator (right). With magnetic Poly-Sticks, you'll construct closed 2D shapes and identify their Greek prefix names to climb onward:",
    overviewSpeech:
      'Follow our 4-step Poly-Sticks trail from basic closed shapes all the way up to 8-sided Octagons!',
    overviewSteps: [
      { title: '1. Polygon Rules', desc: 'Closed loop + straight sides meeting at corners' },
      { title: '2. Sides & Early Polygons', desc: 'Triangles (3), Quadrilaterals (4) & Pentagons (5)' },
      { title: '3. Larger Greek Prefixes', desc: 'Hexagons (6), Heptagons (7) & Octagons (8)' },
      { title: '4. Build, Master & Quiz', desc: 'Snap live magnetic rods in the Manipulative Lab' },
    ],
    slideTitles: [
      'Learning Objectives',
      'Course Overview',
      'Lesson 1: What Makes a Polygon?',
      'Lesson 2: Triangle to Pentagon (3–5)',
      'Lesson 3: Hexagon to Octagon (6–8)',
    ],
  },
  3: {
    toolIcon: ch3ToolIconUrl,
    toolAlt: 'Polygon Board',
    objectivesSpeech:
      "Welcome to the CTE Office & Rooms wing! Here, CTE Office is a Triangle, BE 705 is a Quadrilateral, BE 706 is a Pentagon, and BE 707 is a Hexagon. Let's use the Polygon Board to prove every room's angle sum:",
    overviewSpeech:
      'Here is our roadmap to proving the Interior Angle Sum Theorem and mastering regular corners.',
    overviewSteps: [
      { title: '1. Splitting into Triangles', desc: 'Draw diagonals from 1 vertex to count (n − 2) triangles' },
      { title: '2. Interior Angle Sum', desc: 'Prove Sum = (n − 2) × 180° across shapes' },
      { title: '3. Regular vs. Irregular', desc: 'Equal sides & equal corners (One Angle = Sum ÷ n)' },
      { title: '4. Tile, Master & Quiz', desc: 'Snap magnetic triangle tiles onto metallic frames' },
    ],
    slideTitles: [
      'Learning Objectives',
      'Course Overview',
      'Lesson 1: Triangulation Idea',
      'Lesson 2: Interior Angle Sum Formula',
      'Lesson 3: Regular vs. Irregular Polygons',
    ],
  },
};

export default function LessonIntroSlides({ chapter, onFinishIntro }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeWheelPin, setActiveWheelPin] = useState(1);
  const [activeAngleIdx, setActiveAngleIdx] = useState(0);
  const [triSides, setTriSides] = useState(5);

  const meta = CHAPTER_DIALOGUE[chapter.id] || CHAPTER_DIALOGUE[1];
  const totalSlides = meta.slideTitles.length; // 5 slides per chapter

  const handleNext = () => {
    if (slideIdx + 1 < totalSlides) {
      setSlideIdx((i) => i + 1);
    } else {
      onFinishIntro();
    }
  };

  const handlePrev = () => {
    if (slideIdx > 0) setSlideIdx((i) => i - 1);
  };

  const angleTypes = [
    {
      name: 'Acute Angle',
      range: '1° – 89°',
      tagline: 'Sharper and narrower than a square corner!',
      accent: '#15803D',
      bg: '#DCFCE7',
      deg: 45,
      example: 'A slice of pizza or opened scissors.',
    },
    {
      name: 'Right Angle',
      range: 'Exactly 90°',
      tagline: 'A crisp square L-corner formed by perpendicular lines.',
      accent: '#1D4ED8',
      bg: '#DBEAFE',
      deg: 90,
      example: 'The corner of a notebook or classroom door.',
    },
    {
      name: 'Obtuse Angle',
      range: '91° – 179°',
      tagline: 'Wider than a 90° square corner, narrower than a flat line.',
      accent: '#B45309',
      bg: '#FEF3C7',
      deg: 135,
      example: 'A reclined beach chair or open fan.',
    },
    {
      name: 'Straight Angle',
      range: 'Exactly 180°',
      tagline: 'Two opposite rays forming a completely flat straight line!',
      accent: '#7C3AED',
      bg: '#EDE9FE',
      deg: 180,
      example: 'A flat ruler edge or clock hands at 6:00.',
    },
    {
      name: 'Reflex Angle',
      range: '181° – 359°',
      tagline: 'Sweeps wide all the way past a straight 180° line!',
      accent: '#BE123C',
      bg: '#FFE4E6',
      deg: 240,
      example: 'The outer swing around a wide-open door hinge.',
    },
  ];

  const activeType = angleTypes[activeAngleIdx];

  return (
    <div className="space-y-3.5 animate-pop-in">
      {/* Slide Title & Pill Trail */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-b from-[#1D4ED8] to-[#0F2B66] border-2 border-[#FDE047] text-white shadow-md">
          <Sparkles className="w-3.5 h-3.5 text-[#FEF08A]" />
          <span className="text-xs sm:text-sm font-black tracking-tight">
            Slide {slideIdx + 1} of {totalSlides}: {meta.slideTitles[slideIdx]}
          </span>
        </div>

        <div
          className="flex items-center gap-1.5 bg-[#FFFDF5]/90 backdrop-blur-xs px-3 py-1.5 rounded-full border-2 border-[#C59B5F] shadow-sm"
          role="tablist"
          aria-label="Lesson slides"
        >
          {meta.slideTitles.map((title, idx) => (
            <button
              key={title}
              type="button"
              role="tab"
              aria-selected={idx === slideIdx}
              onClick={() => setSlideIdx(idx)}
              title={`Slide ${idx + 1}: ${title}`}
              className={`h-2.5 rounded-full transition-all smooth-expo cursor-pointer ${
                idx === slideIdx
                  ? 'w-7 bg-gradient-to-r from-[#F59E0B] to-[#D97706] shadow-xs'
                  : idx < slideIdx
                  ? 'w-2.5 bg-emerald-500 hover:scale-125'
                  : 'w-2.5 bg-[#D6BE8E] hover:bg-[#B48246]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* ================================================================= */}
      {/* SLIDE 1: LEARNING OBJECTIVES (Boy Explorer Dialogue + Gilded Card)*/}
      {/* ================================================================= */}
      {slideIdx === 0 && (
        <section key="slide-obj" className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center animate-pop-in">
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
            <div className="storybook-bubble rounded-3xl p-4 sm:p-5 relative mb-3">
              <div className="text-[11px] font-black uppercase tracking-wider text-[#B45309] mb-1">
                Explorer Briefing • Chapter {chapter.id}
              </div>
              <p className="text-sm sm:text-[15px] font-bold text-[#0F2B66] leading-relaxed">
                {meta.objectivesSpeech}
              </p>
              <div
                className="hidden lg:block absolute -bottom-3.5 left-18 w-6 h-6 bg-[#FAEFD6] border-r-[3px] border-b-[3px] border-[#B08952] rotate-45"
                aria-hidden="true"
              />
            </div>

            <div className="flex items-end gap-3 pl-1">
              <img
                src={mascotBoyUrl}
                alt="Explorer Boy"
                className="w-32 sm:w-40 h-auto drop-shadow-[0_12px_20px_rgba(15,23,42,0.36)] pointer-events-none"
                draggable={false}
              />
              <img
                src={meta.toolIcon}
                alt={meta.toolAlt}
                className="w-22 sm:w-26 h-auto mb-3 animate-icon-float drop-shadow-xl pointer-events-none"
                draggable={false}
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <UnrolledScroll title="What You Will Learn" badge={`${chapter.intro.objectives.length} Goals`}>
              <ul className="space-y-3">
                {chapter.intro.objectives.map((obj, idx) => (
                  <li
                    key={idx}
                    className="parchment-inset rounded-2xl px-4 py-3 flex items-start gap-3"
                  >
                    <span className="w-8 h-8 rounded-full bg-gradient-to-b from-[#FEF08A] via-[#FACC15] to-[#D97706] border-2 border-[#78350F] text-[#451A03] font-black text-sm flex items-center justify-center shrink-0 shadow-xs">
                      {idx + 1}
                    </span>
                    <p className="text-sm sm:text-base font-extrabold text-[#0F2B66] leading-snug pt-0.5">
                      {obj}
                    </p>
                  </li>
                ))}
              </ul>
            </UnrolledScroll>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* SLIDE 2: COURSE OVERVIEW (Hero Tool + Flowing Lesson Roadmap)    */}
      {/* ================================================================= */}
      {slideIdx === 1 && (
        <section key="slide-ov" className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center animate-pop-in">
          <div className="lg:col-span-5 flex flex-col items-center text-center space-y-3">
            <div className="relative flex items-center justify-center w-46 h-46 sm:w-52 sm:h-52">
              <div
                className="animate-map-gold-aura absolute inset-0 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(254,240,138,0.88) 0%, rgba(250,204,21,0.45) 50%, rgba(245,158,11,0) 75%)',
                }}
              />
              <img
                src={meta.toolIcon}
                alt={meta.toolAlt}
                className="relative z-10 w-36 sm:w-44 h-auto drop-shadow-[0_14px_24px_rgba(15,23,42,0.4)] animate-icon-float pointer-events-none"
                draggable={false}
              />
            </div>

            <div className="storybook-bubble rounded-3xl px-5 py-3 max-w-sm">
              <p className="text-sm font-bold text-[#0F2B66] leading-snug">{meta.overviewSpeech}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <UnrolledScroll title="Expedition Roadmap" badge="4 Stages">
              <div className="relative pl-8 space-y-3">
                <div
                  className="absolute left-3 top-4 bottom-4 w-1.5 rounded-full bg-gradient-to-b from-[#FDE047] via-[#F59E0B] to-[#10B981] shadow-xs"
                  aria-hidden="true"
                />

                {meta.overviewSteps.map((st, idx) => (
                  <div key={st.title} className="relative flex items-center">
                    <span className="absolute -left-8 w-7 h-7 rounded-full bg-gradient-to-b from-[#FEF08A] to-[#F59E0B] border-[2.5px] border-[#78350F] text-[#451A03] font-black text-xs flex items-center justify-center shadow-xs">
                      {idx + 1}
                    </span>

                    <div className="parchment-inset flex-1 rounded-2xl px-4 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <span className="font-black text-[#0F2B66] text-sm sm:text-base">{st.title}</span>
                      <span className="text-xs sm:text-sm font-bold text-[#784719]">{st.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </UnrolledScroll>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* CHAPTER 1 — SLIDE 3: WHAT IS AN ANGLE? (Anatomy Open Diagram)     */}
      {/* ================================================================= */}
      {chapter.id === 1 && slideIdx === 2 && (
        <section key="c1-s3" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center animate-pop-in">
          <div className="lg:col-span-6 flex justify-center">
            <UnrolledScroll title="Parts of an Angle">
              <svg viewBox="0 0 360 250" className="w-full max-w-md mx-auto">
                {/* Angle green turn wedge */}
                <path d="M 90 190 L 300 190 A 130 130 0 0 0 185 95 Z" fill="#86EFAC" fillOpacity="0.55" />
                <path
                  d="M 190 190 A 100 100 0 0 0 163 117"
                  fill="none"
                  stroke="#15803D"
                  strokeWidth="3.5"
                  strokeDasharray="6 4"
                />
                {/* Initial Ray */}
                <line x1="90" y1="190" x2="310" y2="190" stroke="#0F2B66" strokeWidth="5" strokeLinecap="round" />
                <polygon points="322,190 304,181 304,199" fill="#0F2B66" />
                {/* Terminal Ray */}
                <line x1="90" y1="190" x2="225" y2="55" stroke="#D97706" strokeWidth="5" strokeLinecap="round" />
                <polygon points="234,46 214,53 227,66" fill="#D97706" />
                {/* Red Vertex */}
                <circle cx="90" cy="190" r="10" fill="#DC2626" stroke="#FFFFFF" strokeWidth="3" />

                {/* Clean Floating Callouts */}
                <text x="36" y="222" className="fill-[#B91C1C] font-black text-[13px]">Vertex (Center Point)</text>
                <text x="195" y="218" className="fill-[#0F2B66] font-black text-[13px]">Initial Ray (0° Start)</text>
                <text x="195" y="42" className="fill-[#B45309] font-black text-[13px]">Terminal Ray</text>
                <text x="182" y="156" className="fill-[#14532D] font-black text-[13px]">Amount of Turn (°)</text>
              </svg>
            </UnrolledScroll>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="storybook-bubble rounded-3xl p-5 space-y-3">
              <h2 className="text-xl sm:text-2xl font-black text-[#0F2B66]">
                An angle measures how much a ray turns!
              </h2>
              <p className="text-sm sm:text-base text-slate-700 font-semibold leading-relaxed">
                When two straight rays meet at a shared starting point called a{' '}
                <strong className="text-rose-700">Vertex</strong>, the space between them creates an angle measured in{' '}
                <strong className="text-emerald-700">degrees (°)</strong>.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="px-3 py-1 rounded-full bg-rose-100 border border-rose-300 text-rose-900 text-xs font-extrabold">
                  Red Dot = Vertex
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-extrabold">
                  1 Full Circle Turn = 360°
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 pl-2">
              <img src={mascotBoyUrl} alt="Guide" className="w-24 sm:w-28 h-auto pointer-events-none" draggable={false} />
              <p className="text-xs sm:text-sm font-extrabold text-[#0F2B66] bg-white/80 px-4 py-2.5 rounded-2xl border-2 border-[#B48246] shadow">
                Counter-clockwise turn grows from 0° up to 90°, 180°, and all the way to 360°!
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* CHAPTER 1 — SLIDE 4: INSIDE THE ANGLE MEASUREMENT WHEEL           */}
      {/* ================================================================= */}
      {chapter.id === 1 && slideIdx === 3 && (
        <section key="c1-s4" className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center animate-pop-in">
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-64 h-64 sm:w-76 sm:h-76">
              <img
                src={ch1WheelBlankUrl}
                alt="Angle Measurement Wheel Parts"
                className="w-full h-full object-contain drop-shadow-xl pointer-events-none"
                draggable={false}
              />
              {/* Sample 55° green sector overlay + arrow */}
              <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full pointer-events-none">
                <path d="M 100 100 L 172 100 A 72 72 0 0 0 141 41 Z" fill="#22C55E" fillOpacity="0.45" />
                <line x1="100" y1="100" x2="142" y2="40" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
                <circle cx="100" cy="100" r="6" fill="#DC2626" />
              </svg>

              {/* Interactive Numbered Callout Pins 1..5 */}
              {[
                { num: 1, left: '68%', top: '26%' },
                { num: 2, left: '50%', top: '50%' },
                { num: 3, left: '84%', top: '38%' },
                { num: 4, left: '22%', top: '35%' },
                { num: 5, left: '61%', top: '42%' },
              ].map((pin) => (
                <button
                  key={pin.num}
                  type="button"
                  onClick={() => setActiveWheelPin(pin.num)}
                  aria-label={`Highlight wheel part ${pin.num}`}
                  style={{ left: pin.left, top: pin.top, transform: 'translate(-50%, -50%)' }}
                  className={`absolute w-8 h-8 rounded-full font-black text-xs transition-all cursor-pointer border-2 ${
                    activeWheelPin === pin.num
                      ? 'bg-[#FACC15] text-[#451A03] border-[#451A03] scale-125 shadow-[0_0_14px_rgba(250,204,21,0.95)]'
                      : 'bg-[#0F2B66] text-white border-[#FDE047] hover:scale-110'
                  }`}
                >
                  {pin.num}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <UnrolledScroll title="5 Parts of the Angle Wheel" badge="Tap 1–5">
              <div className="space-y-2">
                {chapter.intro.wheelParts.map((part) => {
                  const isSel = activeWheelPin === part.num;
                  return (
                    <button
                      key={part.num}
                      type="button"
                      onClick={() => setActiveWheelPin(part.num)}
                      className={`w-full text-left rounded-2xl px-4 py-2.5 transition-all cursor-pointer flex items-center gap-3 border-2 ${
                        isSel
                          ? 'bg-gradient-to-r from-[#FEF9C3] to-[#FDE68A] border-[#B45309] shadow-sm scale-[1.01]'
                          : 'parchment-inset hover:border-[#B45309]'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-full font-black text-xs flex items-center justify-center shrink-0 ${
                          isSel
                            ? 'bg-[#B45309] text-white'
                            : 'bg-[#0F2B66] text-[#FEF08A]'
                        }`}
                      >
                        {part.num}
                      </span>
                      <div className="leading-snug">
                        <span className="font-black text-[#0F2B66] text-sm mr-1.5">{part.title}:</span>
                        <span className="text-xs sm:text-sm font-semibold text-[#5C3A18]">{part.desc}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </UnrolledScroll>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* CHAPTER 1 — SLIDE 5: FIVE TYPES OF ANGLES (Interactive Showcase)  */}
      {/* ================================================================= */}
      {chapter.id === 1 && slideIdx === 4 && (
        <section key="c1-s5" className="space-y-3.5 animate-pop-in">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {angleTypes.map((t, idx) => {
              const rad = (t.deg * Math.PI) / 180;
              const ex = 55 + 36 * Math.cos(rad);
              const ey = 55 - 36 * Math.sin(rad);
              const largeArc = t.deg > 180 ? 1 : 0;
              const isSel = activeAngleIdx === idx;
              return (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setActiveAngleIdx(idx)}
                  className={`rounded-[22px] px-3 py-2.5 transition-all smooth-expo cursor-pointer flex flex-col items-center border-[2.5px] ${
                    isSel
                      ? 'storybook-parchment border-[#B45309] shadow-[0_12px_22px_rgba(180,83,9,0.28)] -translate-y-1 scale-[1.03]'
                      : 'bg-[#FFFDF5]/92 border-[#C59B5F] hover:bg-[#FFFDF8] hover:-translate-y-0.5'
                  }`}
                >
                  <svg viewBox="0 0 110 110" className="w-18 h-18 sm:w-20 sm:h-20">
                    <circle cx="55" cy="55" r="42" fill={t.bg} fillOpacity="0.65" />
                    {t.deg === 90 ? (
                      <rect
                        x="55"
                        y="39"
                        width="16"
                        height="16"
                        fill={t.accent}
                        fillOpacity="0.32"
                        stroke={t.accent}
                        strokeWidth="2.2"
                      />
                    ) : (
                      <path
                        d={`M 55 55 L 91 55 A 36 36 0 ${largeArc} 0 ${ex.toFixed(1)} ${ey.toFixed(1)} Z`}
                        fill={t.accent}
                        fillOpacity="0.38"
                      />
                    )}
                    <line x1="55" y1="55" x2="94" y2="55" stroke="#0F2B66" strokeWidth="3.2" strokeLinecap="round" />
                    <line x1="55" y1="55" x2={ex} y2={ey} stroke={t.accent} strokeWidth="3.5" strokeLinecap="round" />
                    <circle cx="55" cy="55" r="4.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />
                  </svg>
                  <div className="font-black text-xs sm:text-sm text-[#0F2B66]">{t.name}</div>
                  <div className="text-[11px] font-extrabold" style={{ color: t.accent }}>
                    {t.range}
                  </div>
                </button>
              );
            })}
          </div>

          <UnrolledScroll title={activeType.name} badge={activeType.range} compact>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <p className="text-base sm:text-lg font-black text-[#0F2B66]">{activeType.tagline}</p>
                <p className="text-xs sm:text-sm font-bold text-[#784719]">
                  <strong className="text-[#451A03]">Real-World Example:</strong> {activeType.example}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <img
                  src={mascotGirlUrl}
                  alt="Girl Explorer"
                  className="w-18 h-auto drop-shadow-md pointer-events-none"
                  draggable={false}
                />
              </div>
            </div>
          </UnrolledScroll>
        </section>
      )}

      {/* ================================================================= */}
      {/* CHAPTER 2 — SLIDE 3: WHAT MAKES A POLYGON?                        */}
      {/* ================================================================= */}
      {chapter.id === 2 && slideIdx === 2 && (
        <section key="c2-s3" className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-pop-in">
          <UnrolledScroll title="YES: Valid Polygon" badge="Closed + Straight">
            <div className="flex flex-col items-center space-y-3 text-center">
              <svg viewBox="0 0 220 140" className="w-56 h-36">
                <polygon
                  points="110,18 188,68 158,125 62,125 32,68"
                  fill="#FDE68A"
                  fillOpacity="0.65"
                  stroke="#0F2B66"
                  strokeWidth="6"
                  strokeLinejoin="round"
                />
                {[
                  [110, 18],
                  [188, 68],
                  [158, 125],
                  [62, 125],
                  [32, 68],
                ].map(([cx, cy], idx) => (
                  <circle key={idx} cx={cx} cy={cy} r="7" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2.5" />
                ))}
              </svg>
              <div className="inline-flex items-center gap-1.5 text-emerald-800 font-black text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Every Poly-Stick connects end-to-end with zero gaps!</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-700">
                Each straight rod is a <strong>Side</strong> and each red corner pin where two sticks meet is a{' '}
                <strong>Vertex</strong>.
              </p>
            </div>
          </UnrolledScroll>

          <UnrolledScroll title="NO: Not a Polygon" badge="Open or Curved">
            <div className="flex flex-col items-center space-y-3 text-center">
              <svg viewBox="0 0 240 140" className="w-60 h-36">
                {/* Open shape on left */}
                <polyline
                  points="20,115 55,28 105,68 85,115"
                  fill="none"
                  stroke="#B91C1C"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text x="58" y="134" textAnchor="middle" className="fill-[#991B1B] font-black text-[11px]">
                  Open Gap!
                </text>
                {/* Curved shape on right */}
                <path
                  d="M 140 115 L 140 35 Q 205 18 215 115 Z"
                  fill="#FECDD3"
                  fillOpacity="0.55"
                  stroke="#B91C1C"
                  strokeWidth="6"
                  strokeLinejoin="round"
                />
                <text x="178" y="134" textAnchor="middle" className="fill-[#991B1B] font-black text-[11px]">
                  Curved Edge!
                </text>
              </svg>
              <div className="inline-flex items-center gap-1.5 text-rose-800 font-black text-sm">
                <XCircle className="w-5 h-5 text-rose-600" />
                <span>Open gaps or curved lines are NOT polygons.</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-700">
                Remember the golden rule: <strong>Closed 2D figure + straight line segments only</strong>.
              </p>
            </div>
          </UnrolledScroll>
        </section>
      )}

      {/* ================================================================= */}
      {/* CHAPTER 2 — SLIDE 4 & 5: GREEK PREFIX GROUPS (3–5 & 6–8 SIDES)    */}
      {/* ================================================================= */}
      {chapter.id === 2 && (slideIdx === 3 || slideIdx === 4) && (
        <section key={`c2-s-${slideIdx}`} className="space-y-4 animate-pop-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {(slideIdx === 3 ? POLYGON_CATALOG.slice(0, 3) : POLYGON_CATALOG.slice(3, 6)).map((poly) => {
              const pts = Array.from({ length: poly.sides }, (_, i) => {
                const th = -Math.PI / 2 + (i * 2 * Math.PI) / poly.sides;
                return { x: 80 + 54 * Math.cos(th), y: 80 + 54 * Math.sin(th) };
              });
              return (
                <UnrolledScroll
                  key={poly.prefix}
                  title={`${poly.prefix}- (${poly.sides} Sides)`}
                  badge={poly.name}
                >
                  <div className="flex flex-col items-center text-center space-y-2">
                    <svg viewBox="0 0 160 160" className="w-36 h-36">
                      <polygon
                        points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
                        fill={poly.tileColor}
                        fillOpacity="0.45"
                        stroke="#0F2B66"
                        strokeWidth="6"
                        strokeLinejoin="round"
                      />
                      {pts.map((p, i) => (
                        <circle key={i} cx={p.x} cy={p.y} r="6.5" fill="#FFFFFF" stroke="#B45309" strokeWidth="3" />
                      ))}
                    </svg>
                    <div className="text-base font-black text-[#0F2B66]">
                      {poly.prefix}- = {poly.sides} Poly-Sticks
                    </div>
                    <p className="text-xs font-bold text-amber-900">
                      A closed {poly.sides}-sided {poly.name} has {poly.sides} vertices!
                    </p>
                  </div>
                </UnrolledScroll>
              );
            })}
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* CHAPTER 3 — SLIDE 3: TRIANGULATION IDEA ((n-2) TRIANGLES)         */}
      {/* ================================================================= */}
      {chapter.id === 3 && slideIdx === 2 && (
        <section key="c3-s3" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center animate-pop-in">
          <div className="lg:col-span-6">
            <UnrolledScroll title={`Splitting a ${POLYGON_CATALOG.find((p) => p.sides === triSides)?.name}`}>
              <div className="flex flex-col items-center space-y-3">
                <div className="flex gap-2">
                  {[4, 5, 6].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setTriSides(n)}
                      className={`px-3.5 py-1 rounded-full text-xs font-black border-2 cursor-pointer transition-all ${
                        triSides === n
                          ? 'bg-[#0F2B66] text-[#FEF08A] border-[#F59E0B]'
                          : 'bg-white text-slate-700 border-amber-300 hover:bg-amber-50'
                      }`}
                    >
                      {n} Sides
                    </button>
                  ))}
                </div>

                <svg viewBox="0 0 240 210" className="w-60 h-52">
                  {(() => {
                    const cx = 120;
                    const cy = 105;
                    const r = 82;
                    const verts = Array.from({ length: triSides }, (_, i) => {
                      const th = -Math.PI / 2 + (i * 2 * Math.PI) / triSides;
                      return { x: cx + r * Math.cos(th), y: cy + r * Math.sin(th) };
                    });
                    const fills = ['#FDE68A', '#BAE6FD', '#BBF7D0', '#DDD6FE'];
                    return (
                      <>
                        {Array.from({ length: triSides - 2 }, (_, idx) => {
                          const p0 = verts[0];
                          const p1 = verts[idx + 1];
                          const p2 = verts[idx + 2];
                          const mx = (p0.x + p1.x + p2.x) / 3;
                          const my = (p0.y + p1.y + p2.y) / 3;
                          return (
                            <g key={idx}>
                              <polygon
                                points={`${p0.x},${p0.y} ${p1.x},${p1.y} ${p2.x},${p2.y}`}
                                fill={fills[idx % fills.length]}
                                stroke="#0F2B66"
                                strokeWidth="3.5"
                                strokeLinejoin="round"
                              />
                              <text x={mx} y={my + 4} textAnchor="middle" className="fill-[#0F2B66] font-black text-[12px]">
                                180°
                              </text>
                            </g>
                          );
                        })}
                        <circle cx={verts[0].x} cy={verts[0].y} r="7" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2.5" />
                      </>
                    );
                  })()}
                </svg>
              </div>
            </UnrolledScroll>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="storybook-bubble rounded-3xl p-5 space-y-2.5">
              <h2 className="text-xl font-black text-[#0F2B66]">
                Every polygon splits into (n − 2) triangles!
              </h2>
              <p className="text-sm sm:text-base font-semibold text-slate-700 leading-relaxed">
                Pick one red corner vertex and draw straight diagonals to the other non-adjacent corners. A{' '}
                <strong>{triSides}-sided polygon</strong> divides cleanly into{' '}
                <strong className="text-emerald-700">{triSides - 2} triangles</strong>, and every triangle always holds{' '}
                <strong>180°</strong>!
              </p>
              <div className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 border border-emerald-400 text-emerald-950 font-black text-sm">
                {triSides - 2} triangles × 180° = {(triSides - 2) * 180}°
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* CHAPTER 3 — SLIDE 4: INTERIOR ANGLE SUM FORMULA                   */}
      {/* ================================================================= */}
      {chapter.id === 3 && slideIdx === 3 && (
        <section key="c3-s4" className="space-y-4 animate-pop-in">
          <UnrolledScroll title="Interior Angle Sum Theorem" badge="Sum = (n − 2) × 180°">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-center">
              {POLYGON_CATALOG.map((p) => {
                const pts = Array.from({ length: p.sides }, (_, i) => {
                  const th = -Math.PI / 2 + (i * 2 * Math.PI) / p.sides;
                  return `${40 + 26 * Math.cos(th)},${40 + 26 * Math.sin(th)}`;
                }).join(' ');
                return (
                  <div key={p.sides} className="flex flex-col items-center p-2">
                    <svg viewBox="0 0 80 80" className="w-16 h-16">
                      <polygon
                        points={pts}
                        fill={p.tileColor}
                        fillOpacity="0.45"
                        stroke="#0F2B66"
                        strokeWidth="3.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className="font-black text-xs text-[#0F2B66]">{p.name}</div>
                    <div className="text-[10px] font-black text-[#B45309]">{p.roomLabel}</div>
                    <div className="text-[11px] font-bold text-slate-600">{p.triangles} △ × 180°</div>
                    <div className="mt-1 px-2.5 py-0.5 rounded-full bg-emerald-100 border border-emerald-400 text-emerald-800 font-black text-xs tabular-nums">
                      {p.sum}°
                    </div>
                  </div>
                );
              })}
            </div>
          </UnrolledScroll>
        </section>
      )}

      {/* ================================================================= */}
      {/* CHAPTER 3 — SLIDE 5: REGULAR VS. IRREGULAR POLYGONS               */}
      {/* ================================================================= */}
      {chapter.id === 3 && slideIdx === 4 && (
        <section key="c3-s5" className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-pop-in">
          <UnrolledScroll title="Regular Polygon" badge="Equal Sides & Angles">
            <div className="space-y-3 text-center">
              <svg viewBox="0 0 180 130" className="w-44 h-32 mx-auto">
                <polygon
                  points="90,14 148,54 126,118 54,118 32,54"
                  fill="#BAE6FD"
                  fillOpacity="0.65"
                  stroke="#0369A1"
                  strokeWidth="4.5"
                  strokeLinejoin="round"
                />
                <text x="90" y="75" textAnchor="middle" className="fill-[#0F2B66] font-black text-[14px]">
                  108° each
                </text>
              </svg>
              <p className="text-sm font-bold text-[#0F2B66]">
                One Corner = Total Sum ÷ n
              </p>
              <div className="flex flex-wrap justify-center gap-2 text-xs font-extrabold">
                <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-900">Triangle: 60°</span>
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900">Square: 90°</span>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900">Pentagon: 108°</span>
              </div>
            </div>
          </UnrolledScroll>

          <UnrolledScroll title="Irregular Polygon" badge="Same Total Sum!">
            <div className="space-y-3 text-center">
              <svg viewBox="0 0 180 130" className="w-44 h-32 mx-auto">
                <polygon
                  points="40,22 155,36 164,105 90,118 22,82"
                  fill="#FDE68A"
                  fillOpacity="0.65"
                  stroke="#B45309"
                  strokeWidth="4.5"
                  strokeLinejoin="round"
                />
                <text x="95" y="76" textAnchor="middle" className="fill-[#78350F] font-black text-[13px]">
                  Still sums to 540°!
                </text>
              </svg>
              <p className="text-sm font-bold text-slate-700">
                Sides and individual corners are unequal, yet all 5 corners still add up to the exact same{' '}
                <strong className="text-emerald-700">(n − 2) × 180°</strong> total!
              </p>
            </div>
          </UnrolledScroll>
        </section>
      )}

      {/* ================================================================= */}
      {/* SLIDE NAVIGATION CONTROLS (Previous Slide / Next Slide or Lab)    */}
      {/* ================================================================= */}
      <div className="flex items-center justify-between pt-1">
        <div>
          {slideIdx > 0 && (
            <button
              type="button"
              onClick={handlePrev}
              className="parchment-chip inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full font-black text-sm shadow-md cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={handleNext}
          className="adventure-pill pill-gold inline-flex items-center gap-2 px-8 py-2.5 rounded-full font-black text-base cursor-pointer"
        >
          <span>{slideIdx + 1 < totalSlides ? 'Next' : 'Launch Tool Lab'}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
