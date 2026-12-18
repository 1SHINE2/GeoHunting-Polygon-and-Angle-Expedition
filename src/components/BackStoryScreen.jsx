import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import backstoryBackdropUrl from '../assets/backstory-backdrop.jpg';
import titleLogoUrl from '../assets/title-logo.png';
import panel1Url from '../assets/panel-1.png';
import panel2Url from '../assets/panel-2.png';
import panel3Url from '../assets/panel-3.png';
import btnContinueUrl from '../assets/btn-continue.png';

export default function BackStoryScreen({ student, onContinueToLearning }) {
  // Progressive comic panel reveal: starts with Panel 1 sliding in from right; Enter/Click reveals 2 -> 3
  const [revealedCount, setRevealedCount] = useState(1);

  // Auto-hiding Fullscreen HUD ('F')
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showFsPill, setShowFsPill] = useState(false);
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

  const handleAdvanceStory = () => {
    if (revealedCount < 3) {
      setRevealedCount((c) => Math.min(3, c + 1));
    } else {
      onContinueToLearning();
    }
  };

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
      setShowFsPill(true);
      scheduleHideFsPill(2000);
    };

    const onKeyDown = (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        setRevealedCount((c) => {
          if (c < 3) return c + 1;
          onContinueToLearning();
          return c;
        });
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
  }, [onContinueToLearning]);

  return (
    <div
      className="relative w-screen h-screen overflow-hidden select-none bg-[#0f4c97]"
      style={{ containerType: 'inline-size' }}
    >
      {/* LAYER 0: Sunlit UCLM Campus Backdrop (Boy & Girl Explorers + University of Cebu Lapu-Lapu and Mandaue) */}
      <img
        src={backstoryBackdropUrl}
        alt="University of Cebu Lapu-Lapu and Mandaue GeoHunting Back Story"
        className="absolute inset-0 w-full h-full object-cover object-[center_35%] pointer-events-none"
        draggable={false}
      />

      {/* Top-Left Cursor Hot-Zone for Auto-Hiding Fullscreen Shortcut Pill ('F') */}
      <div
        className="absolute top-0 left-0 z-40 w-44 h-16 flex items-start justify-start p-3"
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

      {/* ELEMENT 1 (Top-Left): Title Logo + "Explore • Measure • Discover" + Golden Swash */}
      <div
        className="absolute z-20 flex flex-col items-center text-center pointer-events-none"
        style={{
          left: '2.6%',
          top: 'clamp(16px, 5.5vh, 56px)',
          width: 'clamp(250px, 38vw, 600px)',
        }}
      >
        <img
          src={titleLogoUrl}
          alt="GeoHunting: Polygon & Angle Expedition"
          className="w-full h-auto block drop-shadow-[0_10px_18px_rgba(7,26,64,0.42)]"
          draggable={false}
        />
        <div className="mt-1 flex flex-col items-center">
          <div
            className="font-black italic tracking-wide text-[#0d2754]"
            style={{
              fontSize: 'clamp(13px, 1.55vw, 24px)',
              textShadow:
                '0 0 10px rgba(255,255,255,0.96), 0 0 5px rgba(255,255,255,0.94)',
            }}
          >
            Explore • Measure • Discover
          </div>
          <svg
            viewBox="0 0 320 12"
            className="mt-0.5"
            style={{ width: 'clamp(170px, 24vw, 360px)', height: 'auto' }}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="swashGold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0" />
                <stop offset="25%" stopColor="#F59E0B" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#FDE047" stopOpacity="1" />
                <stop offset="75%" stopColor="#F59E0B" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M 8 6 Q 160 1 312 6 Q 160 11 8 6 Z" fill="url(#swashGold)" />
          </svg>
        </div>
      </div>

      {/* ELEMENT 2 (Right Side, z-20 BELOW Continue Button): 3-Panel Slanted Trapezoidal Comic Stack */}
      <div
        onClick={handleAdvanceStory}
        title={revealedCount < 3 ? 'Click or press Enter for next panel' : 'Click Continue Learning to start'}
        className="absolute z-20 flex flex-col items-end cursor-pointer"
        style={{
          right: '0.8%',
          top: '1.2%',
          width: 'clamp(340px, 53vw, 860px)',
        }}
      >
        {/* Panel 1 (Topmost — UCLM Gate 2 & Student Lounge Mission) */}
        <div className="w-full animate-comic-slide">
          <img
            src={panel1Url}
            alt="Panel 1: Headed to the UCLM Student Lounge — no map! Pass Gate 2, climb the Stairs & Elevator, and explore the CTE Rooms to make your own!"
            className="w-full h-auto block drop-shadow-[0_10px_18px_rgba(15,23,42,0.42)]"
            draggable={false}
          />
        </div>

        {/* Panel 2 (Middle — Explorer Girl in UCLM Hallway explaining Angles -> Polygons -> Triangles) */}
        {revealedCount >= 2 && (
          <div className="w-[97.5%] -mt-[2.2%] animate-comic-slide">
            <img
              src={panel2Url}
              alt="Panel 2: To map the Student Lounge, get the angles first, find each polygon, then draw triangles! Are you ready to help?"
              className="w-full h-auto block drop-shadow-[0_10px_18px_rgba(15,23,42,0.42)]"
              draggable={false}
            />
          </div>
        )}

        {/* Panel 3 (Bottom — Master the 3 Tools, CTE Office to BE 707, Student Lounge) */}
        {revealedCount >= 3 && (
          <div className="w-[99%] -mt-[0.8%] animate-comic-slide">
            <img
              src={panel3Url}
              alt="Panel 3: Master the Angle Measurement Wheel, Poly-Sticks, and Polygon Board to map CTE Office to BE 707 and reach the Student Lounge!"
              className="w-full h-auto block drop-shadow-[0_12px_22px_rgba(15,23,42,0.45)]"
              draggable={false}
            />
          </div>
        )}

        {/* Interactive prompt until all 3 panels are shown */}
        {revealedCount < 3 && (
          <div className="mt-3 mr-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950/75 text-amber-300 text-xs sm:text-sm font-extrabold border border-amber-400/50 shadow-lg backdrop-blur-sm animate-pulse">
            <span>Press Enter or Click to continue story ({revealedCount}/3) →</span>
          </div>
        )}
      </div>

      {/* ELEMENT 3 (Bottom-Right, z-30 ABOVE Comic Panels): Ornate Golden Continue Learning Button */}
      <div
        className="absolute z-30"
        style={{
          right: '2.8%',
          bottom: 'clamp(10px, 2.2vh, 26px)',
          width: 'clamp(210px, 27vw, 415px)',
        }}
      >
        <button
          type="button"
          onClick={onContinueToLearning}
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
