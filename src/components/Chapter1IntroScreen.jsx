import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import ch1BgUrl from '../assets/ch1-intro-bg.jpg';
import ch1BannerUrl from '../assets/ch1-banner.png';
import ch1WheelBlankUrl from '../assets/ch1-wheel-blank.png';
import ch1ScrollBannerUrl from '../assets/ch1-scroll-banner.png';
import btnContinueUrl from '../assets/btn-continue.png';

function buildSectorPath(cx, cy, r, deg) {
  const clamped = ((deg % 360) + 360) % 360;
  if (clamped < 0.5) return '';
  if (clamped > 359.5) {
    return `M ${cx} ${cy} m -${r}, 0 a ${r},${r} 0 1,0 ${r * 2},0 a ${r},${r} 0 1,0 -${r * 2},0`;
  }
  const rad = (clamped * Math.PI) / 180;
  const endX = cx + r * Math.cos(rad);
  const endY = cy - r * Math.sin(rad); // counter-clockwise from 3 o'clock (0°)
  const largeArc = clamped > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${cx + r} ${cy} A ${r} ${r} 0 ${largeArc} 0 ${endX.toFixed(2)} ${endY.toFixed(2)} Z`;
}

function AnimatedWheelShowcase({ angleDeg, variant = 'golden' }) {
  const cx = 200;
  const cy = 200;
  const sectorR = 148;
  const arrowLen = 122;
  const rad = (angleDeg * Math.PI) / 180;
  const tipX = cx + arrowLen * Math.cos(rad);
  const tipY = cy - arrowLen * Math.sin(rad);

  const sectorPath = buildSectorPath(cx, cy, sectorR, angleDeg);
  const isGolden = variant === 'golden';

  return (
    <div className="relative flex items-center justify-center" style={{ width: 'clamp(165px, 20.5vw, 290px)', aspectRatio: '1 / 1' }}>
      {/* LAYER 1 (z-10): Distinct Animated Aura Behind Each Wheel */}
      <div className="absolute -inset-[26%] z-10 flex items-center justify-center pointer-events-none">
        {isGolden ? (
          <>
            {/* Aura 1: Warm Golden Sunburst Pulse + Rotating Rays */}
            <div
              className="absolute inset-[10%] rounded-full animate-aura-pulse"
              style={{
                background:
                  'radial-gradient(circle, rgba(254, 240, 138, 0.9) 34%, rgba(250, 204, 21, 0.54) 56%, rgba(245, 158, 11, 0.16) 74%, rgba(245, 158, 11, 0) 88%)',
              }}
            />
            <svg viewBox="0 0 400 400" className="w-full h-full animate-aura-spin opacity-90" aria-hidden="true">
              <defs>
                <radialGradient id="goldenRay" cx="50%" cy="50%" r="50%">
                  <stop offset="38%" stopColor="#FEF9C3" stopOpacity="0.85" />
                  <stop offset="72%" stopColor="#FACC15" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                </radialGradient>
              </defs>
              {Array.from({ length: 12 }, (_, idx) => (
                <polygon
                  key={idx}
                  points="200,200 185,16 215,16"
                  fill="url(#goldenRay)"
                  transform={`rotate(${idx * 30} 200 200)`}
                />
              ))}
              <circle
                cx="200"
                cy="200"
                r="146"
                fill="none"
                stroke="#FEF08A"
                strokeWidth="4"
                strokeDasharray="46 18 20 14"
                strokeLinecap="round"
                opacity="0.9"
              />
            </svg>
            {[
              { top: '10%', left: '16%', delay: '0s' },
              { top: '14%', right: '13%', delay: '0.7s' },
              { bottom: '15%', left: '13%', delay: '1.2s' },
            ].map((sp, idx) => (
              <svg
                key={idx}
                viewBox="0 0 24 24"
                className="absolute animate-sparkle-twinkle"
                style={{
                  ...sp,
                  width: 'clamp(12px, 1.35vw, 22px)',
                  height: 'clamp(12px, 1.35vw, 22px)',
                  animationDelay: sp.delay,
                }}
                aria-hidden="true"
              >
                <path
                  d="M12 1 L14.5 9.5 L23 12 L14.5 14.5 L12 23 L9.5 14.5 L1 12 L9.5 9.5 Z"
                  fill="#FEF9C3"
                  stroke="#F59E0B"
                  strokeWidth="0.9"
                />
              </svg>
            ))}
          </>
        ) : (
          <>
            {/* Aura 2: Cool Celestial Cyan-Emerald Blueprint Geometric Orbit */}
            <div
              className="absolute inset-[10%] rounded-full animate-aura-pulse"
              style={{
                animationDelay: '1.1s',
                background:
                  'radial-gradient(circle, rgba(167, 243, 208, 0.85) 32%, rgba(56, 189, 248, 0.52) 56%, rgba(14, 165, 233, 0.16) 75%, rgba(14, 165, 233, 0) 88%)',
              }}
            />
            <svg
              viewBox="0 0 400 400"
              className="w-full h-full animate-aura-spin opacity-90"
              style={{ animationDirection: 'reverse', animationDuration: '20s' }}
              aria-hidden="true"
            >
              {/* Rotating Octagon & Square Blueprint Halo */}
              <polygon
                points="200,26 323,77 374,200 323,323 200,374 77,323 26,200 77,77"
                fill="none"
                stroke="#A5F3FC"
                strokeWidth="3"
                strokeDasharray="20 12"
                opacity="0.88"
              />
              <circle
                cx="200"
                cy="200"
                r="156"
                fill="none"
                stroke="#6EE7B7"
                strokeWidth="3.5"
                strokeDasharray="10 16 32 16"
                strokeLinecap="round"
                opacity="0.85"
              />
              {Array.from({ length: 8 }, (_, idx) => (
                <circle
                  key={idx}
                  cx={200 + 174 * Math.cos((idx * Math.PI) / 4)}
                  cy={200 + 174 * Math.sin((idx * Math.PI) / 4)}
                  r="4.5"
                  fill="#E0F2FE"
                />
              ))}
            </svg>
            {[
              { top: '12%', right: '14%', delay: '0.3s' },
              { bottom: '12%', right: '16%', delay: '0.9s' },
              { bottom: '16%', left: '14%', delay: '1.5s' },
            ].map((sp, idx) => (
              <svg
                key={idx}
                viewBox="0 0 24 24"
                className="absolute animate-sparkle-twinkle"
                style={{
                  ...sp,
                  width: 'clamp(12px, 1.35vw, 22px)',
                  height: 'clamp(12px, 1.35vw, 22px)',
                  animationDelay: sp.delay,
                }}
                aria-hidden="true"
              >
                <polygon
                  points="12,2 22,12 12,22 2,12"
                  fill="#CFFAFE"
                  stroke="#0284C7"
                  strokeWidth="1.2"
                />
              </svg>
            ))}
          </>
        )}
      </div>

      {/* LAYER 2 (z-20): Blank Angle Measurement Wheel Dial Image */}
      <img
        src={ch1WheelBlankUrl}
        alt="Angle Measurement Wheel"
        className="relative z-20 w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(15,23,42,0.38)] pointer-events-none"
        draggable={false}
      />

      {/* LAYER 3 (z-30): Independent Counter-Clockwise Green Sector + Moving Arrowhead */}
      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 z-30 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`arrowGrad-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>

        {/* Translucent Counter-Clockwise Sector Wedge */}
        {sectorPath && (
          <path
            d={sectorPath}
            fill={isGolden ? '#22C55E' : '#10B981'}
            fillOpacity="0.42"
            style={{ mixBlendMode: 'multiply' }}
          />
        )}

        {/* 0° Baseline Guide */}
        <line x1={cx} y1={cy} x2={cx + sectorR} y2={cy} stroke="#0F172A" strokeWidth="2.2" opacity="0.7" />

        {/* Rotating Counter-Clockwise Arrowhead Indicator */}
        <g transform={`rotate(${-angleDeg} ${cx} ${cy})`}>
          {/* Arrow shaft */}
          <line
            x1={cx}
            y1={cy}
            x2={cx + arrowLen - 18}
            y2={cy}
            stroke="#451A03"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <line
            x1={cx}
            y1={cy}
            x2={cx + arrowLen - 18}
            y2={cy}
            stroke={`url(#arrowGrad-${variant})`}
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Arrowhead tip */}
          <polygon
            points={`${cx + arrowLen},${cy} ${cx + arrowLen - 22},${cy - 10} ${cx + arrowLen - 18},${cy} ${cx + arrowLen - 22},${cy + 10}`}
            fill={`url(#arrowGrad-${variant})`}
            stroke="#451A03"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </g>

        {/* Glossy Red Center Pivot Cap matching the Wheel's Red Sphere */}
        <circle cx={cx} cy={cy} r="17" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.5" />
        <circle cx={cx - 5} cy={cy - 5} r="4.5" fill="#FECACA" opacity="0.9" />
      </svg>
    </div>
  );
}

export default function Chapter1IntroScreen({ onContinueToChapter1 }) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showFsPill, setShowFsPill] = useState(false);
  const [wheelAngle, setWheelAngle] = useState(30);
  const hideTimerRef = useRef(null);

  const scheduleHideFsPill = (delay = 2200) => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => setShowFsPill(false), delay);
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
      else await document.exitFullscreen();
    } catch {
      // Ignore if blocked
    }
  };

  // Smooth 60fps counter-clockwise sweep animation for both wheels
  useEffect(() => {
    let rafId;
    let startTime = null;
    const tick = (ts) => {
      if (startTime === null) startTime = ts;
      const elapsedSec = (ts - startTime) / 1000;
      setWheelAngle((30 + elapsedSec * 34) % 360);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
      setShowFsPill(true);
      scheduleHideFsPill(2000);
    };

    const onKeyDown = (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        onContinueToChapter1();
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      }
    };

    document.addEventListener('fullscreenchange', onFsChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      document.removeEventListener('fullscreenchange', onFsChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onContinueToChapter1]);

  // Center axis for Banner, Dual Wheels, Scroll, and Continue Button
  const centerX = '50%';
  const wheelsCenterX = '50%';

  return (
    <div
      className="relative w-screen h-screen overflow-hidden select-none bg-[#0f4c97]"
      style={{ containerType: 'inline-size' }}
    >
      {/* LAYER 0: Clean 16:9 Chapter 1 Backdrop (Sunlit Pavilion + Explorer Boy on Bottom-Left) */}
      <img
        src={ch1BgUrl}
        alt="Chapter 1 Botanical Conservatory Backdrop"
        className="absolute inset-0 w-full h-full object-cover object-[center_35%] pointer-events-none"
        draggable={false}
      />

      {/* Top-Right Cursor Hot-Zone for Auto-Hiding Fullscreen Shortcut Pill ('F') */}
      <div
        className="absolute top-0 right-0 z-50 w-44 h-16 flex items-start justify-end p-3"
        onMouseEnter={() => {
          if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
          setShowFsPill(true);
        }}
        onMouseLeave={() => scheduleHideFsPill(1400)}
      >
        <button
          type="button"
          onClick={toggleFullscreen}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/65 hover:bg-slate-950/85 text-white text-xs font-bold border border-white/35 backdrop-blur-sm shadow-lg transition-all duration-300 cursor-pointer ${
            showFsPill ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'
          }`}
        >
          {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          <span>{isFullscreen ? 'Exit Full Screen (F)' : 'Full Screen (F)'}</span>
        </button>
      </div>

      {/* ELEMENT 1 (Top-Center, z-30): Chapter 1 Banner — animate-pop-in on inner child so translateX(-50%) stays dead-center */}
      <div
        className="absolute z-30 pointer-events-none"
        style={{
          left: centerX,
          top: 'clamp(6px, 1.5vh, 16px)',
          width: 'clamp(250px, 34vw, 480px)',
          transform: 'translateX(-50%)',
        }}
      >
        <div className="animate-pop-in">
          <img
            src={ch1BannerUrl}
            alt="Chapter 1: Angle Measurement Wheel — Explore, Measure, and Classify Angles!"
            className="w-full h-auto block drop-shadow-[0_12px_22px_rgba(7,26,64,0.42)]"
            draggable={false}
          />
        </div>
      </div>

      {/* ELEMENT 2 (Center-Right Courtyard): TWO Slightly Larger Animated Counter-Clockwise Wheels with Wider Gap */}
      <div
        className="absolute flex items-center justify-center pointer-events-none"
        style={{
          left: wheelsCenterX,
          top: 'clamp(46%, 50vh, 52%)',
          transform: 'translate(-50%, -50%)',
          gap: 'clamp(44px, 6.2vw, 96px)',
        }}
      >
        {/* Left Wheel: Golden Sunburst Aura + Green Counter-Clockwise Sweep */}
        <AnimatedWheelShowcase angleDeg={wheelAngle} variant="golden" />

        {/* Right Wheel: Celestial Cyan-Emerald Blueprint Aura + Offset Counter-Clockwise Sweep */}
        <AnimatedWheelShowcase angleDeg={(wheelAngle + 145) % 360} variant="celestial" />
      </div>

      {/* ELEMENT 3 (z-40, Centered Above Continue Button): Parchment Banner */}
      <div
        className="absolute z-40 pointer-events-none"
        style={{
          left: centerX,
          bottom: 'clamp(58px, 10.2vh, 108px)',
          width: 'clamp(260px, 36vw, 520px)',
          transform: 'translateX(-50%)',
        }}
      >
        <div className="animate-pop-in" style={{ animationDelay: '90ms' }}>
          <img
            src={ch1ScrollBannerUrl}
            alt="Let's begin our journey with the Angle Measurement Wheel!"
            className="w-full h-auto block drop-shadow-[0_10px_18px_rgba(15,23,42,0.42)]"
            draggable={false}
          />
        </div>
      </div>

      {/* ELEMENT 4 (z-50, Centered Bottom): Continue Learning Button */}
      <div
        className="absolute z-50"
        style={{
          left: centerX,
          bottom: 'clamp(8px, 1.8vh, 22px)',
          width: 'clamp(195px, 22vw, 335px)',
          transform: 'translateX(-50%)',
        }}
      >
        <button
          type="button"
          onClick={onContinueToChapter1}
          className="sprite-btn relative w-full cursor-pointer focus:outline-none"
          style={{ containerType: 'inline-size' }}
        >
          <img
            src={btnContinueUrl}
            alt=""
            className="w-full h-auto block drop-shadow-[0_10px_18px_rgba(15,23,42,0.5)] pointer-events-none"
            draggable={false}
          />
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ paddingLeft: '26%', paddingRight: '10%', paddingBottom: '2.2%' }}
          >
            <svg viewBox="0 0 320 56" className="w-full h-auto overflow-visible" aria-label="Continue Learning">
              <text
                x="160"
                y="38"
                textAnchor="middle"
                fontSize="29"
                fontWeight="900"
                fontStyle="italic"
                fill="#3b1903"
                stroke="#3b1903"
                strokeWidth="1.2"
                strokeLinejoin="round"
                style={{
                  fontFamily: "'Arial Rounded MT Bold', 'Trebuchet MS', 'Segoe UI', sans-serif",
                  letterSpacing: '-0.4px',
                  filter: 'drop-shadow(0px 1.5px 0px rgba(255, 248, 200, 0.72))',
                }}
              >
                Continue Learning
              </text>
            </svg>
          </div>
        </button>
      </div>
    </div>
  );
}
