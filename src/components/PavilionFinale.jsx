import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Lock,
  Map as MapIcon,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import AngleWheel from './manipulatives/AngleWheel';
import PolygonBoard from './manipulatives/PolygonBoard';
import UnrolledScroll from './StorybookScroll';
import finaleBgUrl from '../assets/ch1-hub-bg.jpg';
import mapTitleBannerUrl from '../assets/map-title-banner.png';
import finaleDuoUrl from '../assets/finale-duo.png';
import finaleBannerUrl from '../assets/finale-banner.png';
import ch1WheelBlankUrl from '../assets/ch1-wheel-blank.png';
import ch2ToolIconUrl from '../assets/ch2-pillar-2-icon.png';
import ch3ToolIconUrl from '../assets/ch3-pillar-2-icon.png';
import trophyIconUrl from '../assets/pillar-3-icon.png';
import mascotBoyUrl from '../assets/mascot-boy.png';
import mascotGirlUrl from '../assets/mascot-girl.png';

export default function PavilionFinale({
  student,
  onBackToMap,
  onCompleteFinale,
}) {
  // Always greet with The Ultimate Challenge hero splash; already-finished explorers can jump straight to Results
  const [step, setStep] = useState(0); // 0 = Hero Intro, 1 = Wheel 108°, 2 = Polygon Boards, 3 = Combined Sum 1260°, 4 = Results
  const [gateAngle, setGateAngle] = useState(0);
  const [pentagonTiled, setPentagonTiled] = useState(false);
  const [hexagonTiled, setHexagonTiled] = useState(false);
  const [combinedInput, setCombinedInput] = useState('');
  const [feedback, setFeedback] = useState('');
  const [introNotice, setIntroNotice] = useState('');

  const handleBeginChallenge = () => {
    setFeedback('');
    setIntroNotice('');
    setStep(1);
  };

  const handleProceedToResults = () => {
    if (student.finaleCompleted) {
      setStep(4);
    } else {
      setIntroNotice('Complete the 3 Student Lounge Map steps first by clicking Begin Challenge!');
      setTimeout(() => setIntroNotice(''), 2800);
    }
  };

  const handleCheckStep1 = () => {
    if (Math.abs(gateAngle - 108) <= 2) {
      setFeedback('');
      setStep(2);
    } else {
      setFeedback(
        `Currently at ${gateAngle}°. Hint: A Regular Pentagon (5-sided BE 706 Study Wing) shares 540° equally across 5 corners (540° ÷ 5).`
      );
    }
  };

  const handleCheckStep3 = (e) => {
    e.preventDefault();
    const val = Number(combinedInput.replace(/[^0-9]/g, ''));
    if (val === 1260) {
      setFeedback('');
      onCompleteFinale();
      setStep(4);
    } else {
      setFeedback('Not quite! Add the BE 706 Pentagon Study Wing sum (540°) + BE 707 Hexagon Lounge Hall sum (720°).');
    }
  };

  const handleReplayChallenge = () => {
    setGateAngle(0);
    setPentagonTiled(false);
    setHexagonTiled(false);
    setCombinedInput('');
    setFeedback('');
    setStep(1);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden flex flex-col select-none">
      {/* FIXED SUNLIT BOTANICAL PAVILION BACKDROP */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <img
          src={finaleBgUrl}
          alt=""
          className="w-full h-full object-cover object-[center_35%]"
          draggable={false}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              step === 0
                ? 'linear-gradient(180deg, rgba(186,230,253,0.18) 0%, rgba(254,249,195,0.14) 55%, rgba(15,23,42,0.22) 100%)'
                : 'linear-gradient(180deg, rgba(224,242,254,0.34) 0%, rgba(255,251,235,0.26) 55%, rgba(241,245,249,0.40) 100%)',
          }}
        />
      </div>

      {/* TOP HEADER BAR (Shared across Intro, Challenge Locks, and Results) */}
      <header className="w-full max-w-6xl mx-auto px-4 sm:px-8 pt-3 sm:pt-4 flex flex-wrap items-center justify-between gap-3 z-20">
        <img
          src={mapTitleBannerUrl}
          alt="GeoHunting: Polygon & Angle Expedition"
          className="w-56 sm:w-72 h-auto drop-shadow-[0_8px_16px_rgba(10,25,60,0.38)] pointer-events-none"
          draggable={false}
        />

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onBackToMap}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFFDF5]/95 hover:bg-white text-[#5C2D0C] border-2 border-[#8B5A2B] text-xs font-extrabold shadow-md transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            <MapIcon className="w-3.5 h-3.5 text-amber-700" />
            <span>Expedition Map</span>
          </button>

          {step === 0 && (
            <button
              type="button"
              onClick={handleProceedToResults}
              className="adventure-pill pill-purple inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-white text-xs sm:text-sm font-extrabold cursor-pointer"
            >
              <span>Proceed to Results</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {step >= 1 && step <= 3 && (
            <div className="inline-flex items-center gap-1.5 bg-[#0F2B66]/65 px-3 py-1.5 rounded-full border-2 border-[#FDE047]/70 backdrop-blur-xs shadow-lg">
              {[1, 2, 3].map((n, idx) => (
                <React.Fragment key={n}>
                  {idx > 0 && (
                    <div
                      className={`w-5 h-1.5 rounded-full ${
                        step >= n ? 'bg-[#FACC15]' : 'bg-slate-400/75'
                      }`}
                    />
                  )}
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${
                      step === n
                        ? 'bg-gradient-to-b from-[#FEF08A] to-[#D97706] text-[#451A03] border-2 border-white shadow-[0_0_12px_rgba(250,204,21,0.9)] scale-110'
                        : step > n
                        ? 'bg-emerald-400 text-emerald-950 border-2 border-emerald-900'
                        : 'bg-slate-300 text-slate-700 border-2 border-slate-500'
                    }`}
                  >
                    {step > n ? '✓' : n}
                  </div>
                </React.Fragment>
              ))}
            </div>
          )}
        </div>
      </header>

      {introNotice && (
        <div
          className="fixed z-50 px-5 py-2 rounded-full bg-slate-950/85 text-amber-200 text-xs sm:text-sm font-extrabold border border-amber-400/50 shadow-xl backdrop-blur-sm animate-pop-in"
          style={{ left: '50%', top: '14%', transform: 'translateX(-50%)' }}
        >
          {introNotice}
        </div>
      )}

      {/* ================================================================ */}
      {/* SCREEN 0: THE ULTIMATE CHALLENGE HERO SPLASH (Inspo Layout)      */}
      {/* ================================================================ */}
      {step === 0 && (
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 pb-6 pt-2 flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Side: Speech Bubble + Angled Comic Duo Frame + Corner Tool Showcase */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-start relative animate-pop-in">
              {/* Speech Bubble */}
              <div className="storybook-bubble rounded-3xl px-5 py-3.5 max-w-xs text-center relative z-20 lg:ml-14 mb-3">
                <p className="text-sm sm:text-base font-extrabold text-[#0F2B66] leading-snug">
                  There&rsquo;s no campus map to the UCLM Student Lounge—so let&rsquo;s build our own!
                </p>
                <div
                  className="absolute -bottom-3 left-14 w-5 h-5 bg-[#FAEFD6] border-r-[3px] border-b-[3px] border-[#B08952] rotate-45"
                  aria-hidden="true"
                />
              </div>

              {/* Angled Storybook Comic Panel housing Boy & Girl Explorers */}
              <div className="relative w-full max-w-md -rotate-2 rounded-2xl border-[5px] border-[#4A2511] bg-gradient-to-b from-[#60A5FA]/50 via-[#BAE6FD]/70 to-[#FFFDF5]/95 shadow-[0_18px_36px_rgba(15,23,42,0.42)] overflow-hidden pt-3 px-2">
                <img
                  src={finaleDuoUrl}
                  alt="GeoHunting Explorer Duo ready for the final challenge"
                  className="w-full h-auto block relative -bottom-1.5 drop-shadow-[0_6px_12px_rgba(15,23,42,0.28)] pointer-events-none"
                  draggable={false}
                />
              </div>

              {/* Decorative Corner Tool Medley (Wheel + Poly-Sticks + Polygon Board) */}
              <div className="flex items-center -mt-10 ml-2 z-30 pointer-events-none">
                <img
                  src={ch1WheelBlankUrl}
                  alt=""
                  className="w-20 sm:w-24 h-auto -rotate-12 drop-shadow-lg"
                  draggable={false}
                />
                <img
                  src={ch2ToolIconUrl}
                  alt=""
                  className="w-16 sm:w-20 h-auto -ml-5 rotate-6 drop-shadow-lg"
                  draggable={false}
                />
                <img
                  src={ch3ToolIconUrl}
                  alt=""
                  className="w-20 sm:w-24 h-auto -ml-4 -rotate-3 drop-shadow-lg"
                  draggable={false}
                />
              </div>
            </div>

            {/* Right Side: Crowned Banner + Grand Pavilion Problem Parchment + Begin Challenge Button */}
            <div className="lg:col-span-7 flex flex-col items-center space-y-4 animate-pop-in">
              <img
                src={finaleBannerUrl}
                alt="The Ultimate Challenge — Solve the final problem and complete the GeoHunting expedition!"
                className="w-full max-w-xl h-auto block drop-shadow-[0_12px_24px_rgba(15,23,42,0.42)] pointer-events-none"
                draggable={false}
              />

              {/* Parchment Briefing Box + Glowing Regular Hexagon Blueprint Diagram */}
              <div className="w-full max-w-xl parchment-board rounded-3xl p-5 sm:p-6 relative">
                <div className="flex justify-center -mt-9 mb-3">
                  <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-xl bg-gradient-to-b from-[#1D4ED8] to-[#0F2B66] border-2 border-[#FDE047] text-[#FEF08A] text-xs sm:text-sm font-black shadow-md">
                    <span>◆</span>
                    <span>UCLM Student Lounge: Create Your Own Map</span>
                    <span>◆</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-7 space-y-2 text-sm text-slate-800 leading-relaxed">
                    <p className="font-bold text-[#0F2B66]">
                      No map exists to reach the <strong className="text-amber-800">UCLM Student Lounge</strong>! Chart it yourself across the{' '}
                      <strong className="text-amber-800">BE 706 Pentagon Wing</strong> and{' '}
                      <strong className="text-sky-800">BE 707 Hexagon Lounge Hall</strong>.
                    </p>
                    <p className="text-xs sm:text-sm text-slate-700 font-semibold">
                      <strong>1.</strong> Measure the <strong>108°</strong> corner angle first,{' '}
                      <strong>2.</strong> determine the polygons &amp; draw triangles to prove <strong>540°</strong> and <strong>720°</strong>, then{' '}
                      <strong>3.</strong> combine them to complete your Student Lounge map!
                    </p>
                  </div>

                  {/* Glowing Hexagon Central-Point Blueprint Diagram matching Inspo */}
                  <div className="sm:col-span-5 flex justify-center">
                    <svg viewBox="0 0 180 160" className="w-40 h-36 drop-shadow-[0_0_12px_rgba(250,204,21,0.75)]">
                      {(() => {
                        const cx = 90;
                        const cy = 80;
                        const r = 64;
                        const pts = Array.from({ length: 6 }, (_, i) => {
                          const th = (i * Math.PI) / 3;
                          return { x: cx + r * Math.cos(th), y: cy + r * Math.sin(th) };
                        });
                        return (
                          <>
                            <polygon
                              points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
                              fill="#FEF9C3"
                              fillOpacity="0.65"
                              stroke="#F59E0B"
                              strokeWidth="3.5"
                              strokeLinejoin="round"
                            />
                            {pts.map((p, idx) => (
                              <line
                                key={idx}
                                x1={cx}
                                y1={cy}
                                x2={p.x}
                                y2={p.y}
                                stroke="#D97706"
                                strokeWidth="2"
                                strokeDasharray="5 4"
                              />
                            ))}
                            {pts.map((p, idx) => (
                              <circle
                                key={`v-${idx}`}
                                cx={p.x}
                                cy={p.y}
                                r="4.5"
                                fill="#FFFFFF"
                                stroke="#D97706"
                                strokeWidth="2"
                              />
                            ))}
                            <circle cx={cx} cy={cy} r="5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
                          </>
                        );
                      })()}
                    </svg>
                  </div>
                </div>
              </div>

              {/* Golden Begin Challenge Button */}
              <button
                type="button"
                onClick={handleBeginChallenge}
                className="adventure-pill pill-gold inline-flex items-center gap-3 px-10 py-3.5 rounded-full font-black text-lg sm:text-xl shadow-2xl cursor-pointer"
              >
                <Trophy className="w-6 h-6 text-[#92400E]" />
                <span>Begin Challenge</span>
              </button>
            </div>
          </div>
        </main>
      )}

      {/* ================================================================ */}
      {/* LOCK 1 OF 3: ANGLE WHEEL CALIBRATION (108° PENTAGON CORNER)      */}
      {/* ================================================================ */}
      {step === 1 && (
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 py-4 flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end animate-pop-in">
            <div className="lg:col-span-4 flex flex-col justify-end space-y-3">
              <div className="storybook-bubble rounded-3xl p-5 space-y-2.5 relative">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-purple-800 bg-purple-100 px-2.5 py-0.5 rounded-full">
                  <Lock className="w-3 h-3" />
                  <span>Map Step 1 of 3 • Get the Angles First</span>
                </span>
                <h2 className="text-base sm:text-lg font-black text-[#0F2B66] leading-snug">
                  Measure the exact interior corner angle of the 5-sided BE 706 Study Wing (540° ÷ 5) to start mapping the Student Lounge!
                </h2>
                <div
                  className="hidden lg:block absolute -bottom-3.5 left-16 w-6 h-6 bg-[#FEF9EC] border-r-[3px] border-b-[3px] border-[#9E7B4F] rotate-45"
                  aria-hidden="true"
                />
              </div>

              <div className="flex items-end gap-3">
                <img
                  src={mascotBoyUrl}
                  alt="Explorer Guide"
                  className="w-32 sm:w-40 h-auto drop-shadow-[0_12px_18px_rgba(15,23,42,0.35)] pointer-events-none shrink-0"
                  draggable={false}
                />
                <button
                  type="button"
                  onClick={() => setStep(0)}
                  className="mb-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFFDF5]/95 border-2 border-[#8B5A2B] text-[#5C2D0C] text-xs font-extrabold cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Briefing</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 min-w-0">
              <UnrolledScroll title="Map Step 1: Angle Measurement Wheel" badge="Target: 108°" compact>
                <div className="space-y-4">
                  {feedback && (
                    <div className="px-4 py-2.5 rounded-2xl bg-rose-50 border-2 border-rose-400 text-rose-950 text-xs sm:text-sm font-bold flex items-center gap-2 animate-pop-in">
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                      <span>{feedback}</span>
                    </div>
                  )}

                  <AngleWheel
                    angle={gateAngle}
                    onChange={setGateAngle}
                    showTour={false}
                    hidePresets
                    actions={
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            setGateAngle(0);
                            setFeedback('');
                          }}
                          className="adventure-pill pill-purple inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-white text-xs sm:text-sm font-extrabold cursor-pointer"
                        >
                          <RotateCcw className="w-4 h-4" />
                          <span>Reset</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleCheckStep1}
                          className="adventure-pill pill-gold flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-black text-xs sm:text-sm cursor-pointer"
                        >
                          <span>Lock Corner Angle ({gateAngle}°)</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    }
                  />
                </div>
              </UnrolledScroll>
            </div>
          </div>
        </main>
      )}

      {/* ================================================================ */}
      {/* LOCK 2 OF 3: PENTAGON & HEXAGON TRIANGULATION VERIFICATION       */}
      {/* ================================================================ */}
      {step === 2 && (
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 py-4 space-y-4 animate-pop-in">
          <div className="storybook-bubble rounded-3xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <img
                src={mascotGirlUrl}
                alt="Explorer Partner"
                className="w-16 sm:w-20 h-auto rounded-2xl shrink-0 pointer-events-none"
                draggable={false}
              />
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-sky-800 bg-sky-100 px-2.5 py-0.5 rounded-full">
                  <Lock className="w-3 h-3" />
                  <span>Map Step 2 of 3 • Determine Polygons &amp; Draw Triangles</span>
                </span>
                <h2 className="text-base sm:text-xl font-black text-[#0F2B66] mt-1">
                  Draw triangles inside the BE 706 Pentagon Wing (540°) and BE 707 Hexagon Lounge Hall (720°) to map their angle sums!
                </h2>
              </div>
            </div>

            {pentagonTiled && hexagonTiled && (
              <button
                type="button"
                onClick={() => setStep(3)}
                className="adventure-pill pill-gold inline-flex items-center gap-2 px-7 py-3 rounded-full font-black text-sm sm:text-base cursor-pointer animate-pop-in"
              >
                <span>Proceed to Final Sum</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <UnrolledScroll
              title="1. BE 706 • Pentagon Study Wing (5 sides)"
              badge={pentagonTiled ? 'Verified • 540°' : 'Tile 3 Triangles'}
              compact
            >
              <PolygonBoard
                forcedSides={5}
                stacked
                onBoardTiled={() => setPentagonTiled(true)}
                gradientId="metallic-penta"
              />
            </UnrolledScroll>

            <UnrolledScroll
              title="2. BE 707 • Hexagon Lounge Hall (6 sides)"
              badge={hexagonTiled ? 'Verified • 720°' : 'Tile 4 Triangles'}
              compact
            >
              <PolygonBoard
                forcedSides={6}
                stacked
                onBoardTiled={() => setHexagonTiled(true)}
                gradientId="metallic-hexa"
              />
            </UnrolledScroll>
          </div>
        </main>
      )}

      {/* ================================================================ */}
      {/* LOCK 3 OF 3: MASTER COMBINED BLUEPRINT CALCULATION (1,260°)      */}
      {/* ================================================================ */}
      {step === 3 && (
        <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-8 py-6 flex items-center justify-center">
          <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-end animate-pop-in">
            <div className="md:col-span-5 flex flex-col items-center">
              <div className="storybook-bubble rounded-3xl p-4 text-center mb-3 relative">
                <p className="text-sm font-extrabold text-[#0F2B66]">
                  Almost at the Student Lounge! Combine the BE 706 Pentagon Wing (540°) and BE 707 Hexagon Lounge Hall (720°)!
                </p>
                <div
                  className="hidden md:block absolute -bottom-3 left-1/2 -translate-x-1/2 w-5 h-5 bg-[#FEF9EC] border-r-[3px] border-b-[3px] border-[#9E7B4F] rotate-45"
                  aria-hidden="true"
                />
              </div>
              <img
                src={mascotGirlUrl}
                alt="Cheering Explorer"
                className="w-44 sm:w-52 h-auto drop-shadow-[0_12px_20px_rgba(15,23,42,0.35)] pointer-events-none"
                draggable={false}
              />
            </div>

            <div className="md:col-span-7 parchment-board rounded-3xl p-6 sm:p-8 space-y-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-purple-800 bg-purple-100 px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Map Step 3 of 3 • Complete Your Student Lounge Map</span>
              </span>

              <h2 className="text-xl sm:text-2xl font-black text-[#0F2B66] leading-snug">
                What is the combined interior angle sum of the BE 706 Pentagon Wing (540°) plus the BE 707 Hexagon Lounge Hall (720°)?
              </h2>

              <form onSubmit={handleCheckStep3} className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={combinedInput}
                      onChange={(e) => {
                        setCombinedInput(e.target.value);
                        if (feedback) setFeedback('');
                      }}
                      placeholder="Enter degrees (e.g., 1260)"
                      className="w-full px-4 py-3.5 pr-10 rounded-2xl bg-white border-2 border-[#C59B5F] text-xl font-black text-[#0F2B66] tabular-nums focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-lg font-black text-amber-700">
                      °
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="adventure-pill pill-gold inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-black text-base cursor-pointer shrink-0"
                  >
                    <Trophy className="w-5 h-5 text-[#92400E]" />
                    <span>Complete Lounge Map</span>
                  </button>
                </div>

                {feedback && (
                  <div className="p-3 rounded-2xl bg-rose-50 border-2 border-rose-400 text-rose-950 text-xs sm:text-sm font-bold flex items-center gap-2">
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    <span>{feedback}</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </main>
      )}

      {/* ================================================================ */}
      {/* SCREEN 4: RESTORED PAVILION GRAND VICTORY RESULTS CERTIFICATE    */}
      {/* ================================================================ */}
      {step === 4 && (
        <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-8 py-5 flex items-center justify-center">
          <section className="w-full parchment-board rounded-3xl p-6 sm:p-10 space-y-6 animate-pop-in relative overflow-hidden">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="relative shrink-0 flex items-center">
                <img
                  src={trophyIconUrl}
                  alt="Champion Trophy"
                  className="w-24 sm:w-32 h-auto drop-shadow-[0_10px_18px_rgba(180,83,9,0.45)] animate-icon-float pointer-events-none"
                  draggable={false}
                />
                <div className="w-28 sm:w-36 -ml-6 rounded-2xl border-4 border-[#5C2D0C] bg-sky-100 overflow-hidden shadow-lg rotate-2">
                  <img
                    src={finaleDuoUrl}
                    alt="Celebrating Explorers"
                    className="w-full h-auto block relative -bottom-1 pointer-events-none"
                    draggable={false}
                  />
                </div>
              </div>

              <div className="space-y-2 text-center md:text-left">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-b from-[#FEF08A] to-[#F59E0B] border-2 border-[#78350F] text-[#451A03] text-xs font-black">
                  <Award className="w-4 h-4" />
                  <span>UCLM EXPEDITION COMPLETE</span>
                </span>
                <h1 className="text-2xl sm:text-4xl font-black text-[#0F2B66]">
                  You Mapped the UCLM Student Lounge!
                </h1>
                <p className="text-sm sm:text-base text-slate-700 font-semibold leading-relaxed">
                  Congratulations, <strong className="text-amber-900">{student.fullName}</strong>! From{' '}
                  <strong>Gate 2</strong> (Angle Wheel, 108° Pentagon corner) through the{' '}
                  <strong>Stairs &amp; Elevator</strong> (Poly-Sticks) and{' '}
                  <strong>CTE Office &amp; BE Rooms</strong> (Polygon Board), you drew the triangles and proved the combined{' '}
                  <strong>1,260°</strong> UCLM Student Lounge Map!
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-white/85 border-2 border-amber-300 p-4 text-center shadow-xs">
                <div className="text-xs uppercase font-black text-amber-800">BE 706 • Pentagon Wing</div>
                <div className="text-2xl font-black text-[#0F2B66] tabular-nums mt-0.5">3 × 180° = 540°</div>
                <div className="text-xs font-bold text-slate-600 mt-0.5">108° per regular corner</div>
              </div>
              <div className="rounded-2xl bg-white/85 border-2 border-sky-300 p-4 text-center shadow-xs">
                <div className="text-xs uppercase font-black text-sky-800">BE 707 • Hexagon Lounge</div>
                <div className="text-2xl font-black text-[#0F2B66] tabular-nums mt-0.5">4 × 180° = 720°</div>
                <div className="text-xs font-bold text-slate-600 mt-0.5">120° per regular corner</div>
              </div>
              <div className="rounded-2xl bg-gradient-to-b from-emerald-50 to-emerald-100/80 border-2 border-emerald-400 p-4 text-center shadow-xs">
                <div className="text-xs uppercase font-black text-emerald-800">Student Lounge Map Sum</div>
                <div className="text-2xl font-black text-emerald-700 tabular-nums mt-0.5">1,260°</div>
                <div className="text-xs font-bold text-emerald-900 mt-0.5">Grade 7 Q1 Competency 06</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-amber-300/70">
              <button
                type="button"
                onClick={handleReplayChallenge}
                className="adventure-pill pill-purple inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-white font-extrabold text-sm cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Replay Challenge</span>
              </button>

              <button
                type="button"
                onClick={onBackToMap}
                className="adventure-pill pill-gold inline-flex items-center gap-2 px-8 py-3 rounded-full font-black text-sm sm:text-base cursor-pointer"
              >
                <MapIcon className="w-5 h-5 text-[#92400E]" />
                <span>Return to Expedition Map</span>
              </button>
            </div>
          </section>
        </main>
      )}
    </div>
  );
}
