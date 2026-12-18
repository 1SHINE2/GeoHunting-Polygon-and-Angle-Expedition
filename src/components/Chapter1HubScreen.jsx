import React, { useEffect, useRef, useState } from 'react';
import { Lock, Maximize2, Minimize2 } from 'lucide-react';
import ch1HubBgUrl from '../assets/ch1-hub-bg.jpg';
import ch1BannerUrl from '../assets/ch1-banner.png';
import ch2BannerUrl from '../assets/ch2-banner.png';
import ch3BannerUrl from '../assets/ch3-banner.png';
import pillar1FrameUrl from '../assets/pillar-1-frame.png';
import pillar2FrameUrl from '../assets/pillar-2-frame.png';
import pillar3FrameUrl from '../assets/pillar-3-frame.png';
import pillar4FrameUrl from '../assets/pillar-4-frame.png';
import pillar1IconUrl from '../assets/pillar-1-icon.png';
import pillar2IconUrl from '../assets/pillar-2-icon.png';
import ch2Pillar2IconUrl from '../assets/ch2-pillar-2-icon.png';
import ch3Pillar2IconUrl from '../assets/ch3-pillar-2-icon.png';
import pillar3IconUrl from '../assets/pillar-3-icon.png';
import pillar4IconUrl from '../assets/pillar-4-icon.png';
import pillar1TextUrl from '../assets/pillar-1-text.png';
import pillar2TextUrl from '../assets/pillar-2-text.png';
import ch2Pillar2TextUrl from '../assets/ch2-pillar-2-text.png';
import ch3Pillar2TextUrl from '../assets/ch3-pillar-2-text.png';
import pillar3TextUrl from '../assets/pillar-3-text.png';
import pillar4TextUrl from '../assets/pillar-4-text.png';
import btnSignBackUrl from '../assets/btn-sign-back.png';
import btnSignHomeUrl from '../assets/btn-sign-home.png';

const CHAPTER_HUB_ASSETS = {
  1: {
    bannerUrl: ch1BannerUrl,
    bannerAlt: 'Chapter 1: Angle Measurement Wheel',
    toolIconUrl: pillar2IconUrl,
    toolTextUrl: pillar2TextUrl,
    toolIconTop: '16.5%',
    toolIconWidth: '51%',
  },
  2: {
    bannerUrl: ch2BannerUrl,
    bannerAlt: 'Chapter 2: Poly-Sticks',
    toolIconUrl: ch2Pillar2IconUrl,
    toolTextUrl: ch2Pillar2TextUrl,
    toolIconTop: '17%',
    toolIconWidth: '52%',
  },
  3: {
    bannerUrl: ch3BannerUrl,
    bannerAlt: 'Chapter 3: Polygon Board',
    toolIconUrl: ch3Pillar2IconUrl,
    toolTextUrl: ch3Pillar2TextUrl,
    toolIconTop: '17%',
    toolIconWidth: '54%',
  },
};

const PILLARS = [
  {
    stageId: 'intro',
    num: 1,
    label: 'Content Introduction',
    frameUrl: pillar1FrameUrl,
    iconUrl: pillar1IconUrl,
    textUrl: pillar1TextUrl,
    glow: 'rgba(56, 189, 248, 0.45)',
    iconTop: '18.5%',
    iconWidth: '53%',
  },
  {
    stageId: 'sandbox',
    num: 2,
    label: 'Geometric Tool',
    frameUrl: pillar2FrameUrl,
    iconUrl: pillar2IconUrl,
    textUrl: pillar2TextUrl,
    glow: 'rgba(74, 222, 128, 0.45)',
    iconTop: '16.5%',
    iconWidth: '51%',
  },
  {
    stageId: 'mastery',
    num: 3,
    label: 'Mastery',
    frameUrl: pillar3FrameUrl,
    iconUrl: pillar3IconUrl,
    textUrl: pillar3TextUrl,
    glow: 'rgba(192, 132, 252, 0.45)',
    iconTop: '17%',
    iconWidth: '53%',
  },
  {
    stageId: 'assessment',
    num: 4,
    label: 'Assessment',
    frameUrl: pillar4FrameUrl,
    iconUrl: pillar4IconUrl,
    textUrl: pillar4TextUrl,
    glow: 'rgba(251, 146, 60, 0.45)',
    iconTop: '16.5%',
    iconWidth: '43%',
  },
];

export default function Chapter1HubScreen({
  chapterId = 1,
  student,
  onSelectStage,
  onGoMap,
  onGoHome,
}) {
  const chConfig = CHAPTER_HUB_ASSETS[chapterId] || CHAPTER_HUB_ASSETS[1];
  const chapterPillars = PILLARS.map((p) =>
    p.stageId === 'sandbox'
      ? {
          ...p,
          iconUrl: chConfig.toolIconUrl,
          textUrl: chConfig.toolTextUrl,
          iconTop: chConfig.toolIconTop,
          iconWidth: chConfig.toolIconWidth,
        }
      : p
  );
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showFsPill, setShowFsPill] = useState(false);
  const [lockedNotice, setLockedNotice] = useState('');
  const hideTimerRef = useRef(null);
  const noticeTimerRef = useRef(null);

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

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
      setShowFsPill(true);
      scheduleHideFsPill(2000);
    };

    const onKeyDown = (e) => {
      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      }
    };

    document.addEventListener('fullscreenchange', onFsChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
      document.removeEventListener('fullscreenchange', onFsChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Sequential segment unlock logic for the active chapter
  const chPassed = (student?.trials?.[chapterId] || []).some((t) => t.passed);
  const alreadyPastChapter = (student?.unlockedChapter || 1) >= chapterId + 1 || chPassed;
  const introDone = Boolean(student?.introDone?.[chapterId]) || alreadyPastChapter;
  const sandboxDone = Boolean(student?.sandboxDone?.[chapterId]) || Boolean(student?.masteryDone?.[chapterId]) || alreadyPastChapter;
  const masteryDone = Boolean(student?.masteryDone?.[chapterId]) || alreadyPastChapter;

  const unlockedMap = {
    intro: true,
    sandbox: introDone,
    mastery: sandboxDone,
    assessment: masteryDone,
  };

  const handleClickPillar = (pillar) => {
    if (!unlockedMap[pillar.stageId]) {
      const prevNum = pillar.num - 1;
      setLockedNotice(`Complete Stage ${prevNum} first to unlock ${pillar.label}!`);
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
      noticeTimerRef.current = setTimeout(() => setLockedNotice(''), 2800);
      return;
    }
    onSelectStage(pillar.stageId);
  };

  return (
    <div
      className="relative w-screen h-screen overflow-hidden select-none bg-[#0f4c97]"
      style={{ containerType: 'inline-size' }}
    >
      {/* LAYER 0: Clean 16:9 Botanical Courtyard Backdrop */}
      <img
        src={ch1HubBgUrl}
        alt="Chapter 1 Stage Hub Courtyard"
        className="absolute inset-0 w-full h-full object-cover object-[center_45%] pointer-events-none"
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

      {/* ELEMENT 1 (Top-Center, z-30): Reused Chapter 1 Title Banner */}
      <div
        className="absolute z-30 pointer-events-none"
        style={{
          left: '50%',
          top: 'clamp(4px, 1.1vh, 12px)',
          width: 'clamp(250px, 34vw, 480px)',
          transform: 'translateX(-50%)',
        }}
      >
        <div className="animate-pop-in">
          <img
            src={chConfig.bannerUrl}
            alt={chConfig.bannerAlt}
            className="w-full h-auto block drop-shadow-[0_12px_22px_rgba(7,26,64,0.42)]"
            draggable={false}
          />
        </div>
      </div>

      {/* Locked Stage Notice Toast */}
      {lockedNotice && (
        <div
          className="absolute z-50 px-5 py-2 rounded-full bg-slate-950/85 text-amber-300 text-xs sm:text-sm font-extrabold border border-amber-400/50 shadow-xl backdrop-blur-sm animate-pop-in flex items-center gap-2"
          style={{ left: '50%', top: '24%', transform: 'translateX(-50%)' }}
        >
          <Lock className="w-4 h-4 shrink-0" />
          <span>{lockedNotice}</span>
        </div>
      )}

      {/* ELEMENTS 2–5 (Center Courtyard, z-20): 4 Layered Animated Stage Pillars */}
      <div
        className="absolute z-20 grid grid-cols-4 items-end"
        style={{
          left: '50%',
          bottom: 'clamp(34px, 5.8vh, 70px)',
          width: 'min(92vw, clamp(580px, 75vw, 1100px), 116vh)',
          gap: 'clamp(10px, 1.5vw, 24px)',
          transform: 'translateX(-50%)',
        }}
      >
        {chapterPillars.map((pillar, idx) => {
          const isUnlocked = unlockedMap[pillar.stageId];
          return (
            <button
              key={pillar.stageId}
              type="button"
              onClick={() => handleClickPillar(pillar)}
              aria-disabled={!isUnlocked}
              className={`group relative w-full focus:outline-none transition-all duration-300 smooth-expo ${
                isUnlocked
                  ? 'cursor-pointer hover:-translate-y-2 hover:scale-[1.03] active:scale-[0.98]'
                  : 'grayscale opacity-65 cursor-not-allowed'
              }`}
              title={isUnlocked ? `Enter Stage ${pillar.num}: ${pillar.label}` : `Locked — Complete Stage ${pillar.num - 1} first`}
            >
              {/* Layer A: Animated Pillar Frame Entrance + Soft Glow (Locked Uniform 378x730 Aspect) */}
              <div
                className="animate-pillar-rise relative w-full aspect-[378/730]"
                style={{ animationDelay: `${idx * 90}ms` }}
              >
                {isUnlocked && (
                  <div
                    className="absolute inset-x-[12%] bottom-[4%] h-[22%] rounded-full blur-xl opacity-75 group-hover:opacity-100 transition-opacity pointer-events-none"
                    style={{ background: pillar.glow }}
                  />
                )}

                <img
                  src={pillar.frameUrl}
                  alt=""
                  className="relative z-10 w-full h-full object-contain block drop-shadow-[0_12px_20px_rgba(15,23,42,0.45)] pointer-events-none"
                  draggable={false}
                />

                {/* Layer B: Illustrated Text Image (Registered 378x310 Overlay for y=315..625) */}
                <img
                  src={pillar.textUrl}
                  alt={pillar.label}
                  className="absolute z-20 pointer-events-none"
                  style={{ left: 0, width: '100%', top: '43.15%', height: '42.47%', objectFit: 'contain' }}
                  draggable={false}
                />

                {/* Layer C: Animated Icon Image Inside Upper Crystal Shield */}
                <div
                  className="absolute z-30 left-0 right-0 flex items-center justify-center pointer-events-none"
                  style={{ top: pillar.iconTop }}
                >
                  <img
                    src={pillar.iconUrl}
                    alt=""
                    className={`h-auto block drop-shadow-[0_6px_10px_rgba(15,23,42,0.4)] ${
                      isUnlocked ? 'animate-icon-float' : ''
                    }`}
                    style={{
                      width: pillar.iconWidth,
                      animationDelay: `${idx * 0.45}s`,
                    }}
                    draggable={false}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* ELEMENT 6a (Bottom-Left): Wooden "Back" Signpost -> Redirects to Expedition Map */}
      <div
        className="absolute z-30"
        style={{
          left: '1.8%',
          bottom: 'clamp(8px, 1.8vh, 20px)',
          width: 'clamp(96px, 10.5vw, 158px)',
        }}
      >
        <button
          type="button"
          onClick={onGoMap}
          title="Return to Expedition Map"
          className="sprite-btn w-full cursor-pointer focus:outline-none"
        >
          <img
            src={btnSignBackUrl}
            alt="Back to Expedition Map"
            className="w-full h-auto block drop-shadow-[0_8px_14px_rgba(15,23,42,0.45)] pointer-events-none"
            draggable={false}
          />
        </button>
      </div>

      {/* ELEMENT 6b (Bottom-Right): Wooden "Home" Signpost — Functional -> Returns to Title Screen */}
      <div
        className="absolute z-30"
        style={{
          right: '1.8%',
          bottom: 'clamp(8px, 1.8vh, 20px)',
          width: 'clamp(96px, 10.5vw, 158px)',
        }}
      >
        <button
          type="button"
          onClick={onGoHome}
          title="Return to Title Screen"
          className="sprite-btn w-full cursor-pointer focus:outline-none"
        >
          <img
            src={btnSignHomeUrl}
            alt="Home — Return to Title Screen"
            className="w-full h-auto block drop-shadow-[0_8px_14px_rgba(15,23,42,0.45)] pointer-events-none"
            draggable={false}
          />
        </button>
      </div>
    </div>
  );
}
