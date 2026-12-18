import React, { useEffect, useState } from 'react';
import { BookOpen, Lock, Maximize2, Minimize2, UserCheck, X } from 'lucide-react';
import { CHAPTERS } from '../data/curriculum';
import mapBgUrl from '../assets/map-bg.jpg';
import mapTitleBannerUrl from '../assets/map-title-banner.png';
import mapExplorerPillUrl from '../assets/map-explorer-pill.png';
import mapSignLeftUrl from '../assets/map-sign-left.png';
import mapGoalScrollUrl from '../assets/map-goal-scroll.png';
import mapBtnSettingsUrl from '../assets/map-btn-settings.png';
import mapBtnHomeUrl from '../assets/map-btn-home.png';
import mapNodeCh1Url from '../assets/map-node-ch1.png';
import mapNodeCh2Url from '../assets/map-node-ch2.png';
import mapNodeCh3Url from '../assets/map-node-ch3.png';
import mapNodeLoungeUrl from '../assets/map-node-lounge.png';

const MAP_ASPECT_NUM = 1344;
const MAP_ASPECT_DEN = 756;

const SEGMENT_NAMES = [
  '1. Content Introduction',
  '2. Geometric Tool',
  '3. Mastery',
  '4. Assessment',
];

const MAP_NODES = [
  {
    id: 1,
    kind: 'chapter',
    label: 'Chapter 1: UCLM Gate 2 — Angle Measurement Wheel',
    imageUrl: mapNodeCh1Url,
    left: '28.5%',
    top: '65.5%',
    width: '10.0%',
    lockTop: '59%',
  },
  {
    id: 2,
    kind: 'chapter',
    label: 'Chapter 2: Stairs & Elevator — Poly-Sticks',
    imageUrl: mapNodeCh2Url,
    left: '41.8%',
    top: '43.0%',
    width: '9.4%',
    lockTop: '62%',
  },
  {
    id: 3,
    kind: 'chapter',
    label: 'Chapter 3: CTE Office & Rooms — Polygon Board',
    imageUrl: mapNodeCh3Url,
    left: '69.8%',
    top: '55.2%',
    width: '9.4%',
    lockTop: '62%',
  },
  {
    id: 'lounge',
    kind: 'lounge',
    label: 'UCLM Student Lounge: The Final Challenge',
    imageUrl: mapNodeLoungeUrl,
    left: '83.2%',
    top: '24.5%',
    width: '11.6%',
    lockTop: '58%',
  },
];

// Pixel-verified 1000 x 562.5 coordinates traced directly along the sunlit yellow tiled walkway of map-bg.jpg
const TRAIL_LEGS = [
  {
    chapterId: 1,
    pathD: 'M 326 364 C 366 349 418 330 454 304',
    dots: [
      { x: 352, y: 354 },
      { x: 382, y: 343 },
      { x: 412, y: 330 },
      { x: 440, y: 314 },
    ],
  },
  {
    chapterId: 2,
    pathD: 'M 458 312 C 495 324 545 322 584 310 C 610 300 632 285 658 276',
    dots: [
      { x: 488, y: 319 },
      { x: 526, y: 320 },
      { x: 564, y: 315 },
      { x: 606, y: 299 },
    ],
  },
  {
    chapterId: 3,
    pathD: 'M 658 276 C 694 267 728 263 762 254 C 790 245 810 226 822 198',
    dots: [
      { x: 684, y: 270 },
      { x: 722, y: 263 },
      { x: 762, y: 253 },
      { x: 798, y: 234 },
    ],
  },
];

function NodeAura({ variant }) {
  const isGold = variant === 'gold';
  const rayAngles = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const innerAngles = Array.from({ length: 12 }, (_, i) => i * 30 + 15);
  const gradId = isGold ? 'auraGoldGrad' : 'auraGreenGrad';
  const ringGradId = isGold ? 'auraGoldRing' : 'auraGreenRing';

  return (
    <div className="pointer-events-none absolute -inset-[28%] z-0 flex items-center justify-center opacity-85">
      <div
        className={`absolute inset-[4%] rounded-full ${
          isGold ? 'animate-map-gold-aura' : 'animate-map-green-aura'
        }`}
        style={{
          background: isGold
            ? 'radial-gradient(circle, rgba(254,249,195,0.82) 0%, rgba(250,204,21,0.52) 42%, rgba(245,158,11,0.22) 64%, rgba(245,158,11,0) 78%)'
            : 'radial-gradient(circle, rgba(209,250,229,0.80) 0%, rgba(52,211,153,0.50) 42%, rgba(16,185,129,0.20) 64%, rgba(16,185,129,0) 78%)',
        }}
      />

      <svg viewBox="0 0 240 240" className="animate-aura-spin absolute inset-0 w-full h-full opacity-95" aria-hidden="true">
        <defs>
          <radialGradient id={gradId} cx="50%" cy="50%" r="50%">
            <stop offset="15%" stopColor={isGold ? '#FEF9C3' : '#D1FAE5'} stopOpacity="0.95" />
            <stop offset="58%" stopColor={isGold ? '#FACC15' : '#34D399'} stopOpacity="0.48" />
            <stop offset="100%" stopColor={isGold ? '#F59E0B' : '#10B981'} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={ringGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isGold ? '#FEF08A' : '#A7F3D0'} stopOpacity="0.9" />
            <stop offset="50%" stopColor={isGold ? '#F59E0B' : '#10B981'} stopOpacity="0.55" />
            <stop offset="100%" stopColor={isGold ? '#FEF08A' : '#6EE7B7'} stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {rayAngles.map((deg) => (
          <polygon
            key={deg}
            points="120,118 112,12 120,4 128,12"
            fill={`url(#${gradId})`}
            transform={`rotate(${deg} 120 120)`}
            opacity="0.72"
          />
        ))}

        <circle
          cx="120"
          cy="120"
          r="84"
          fill="none"
          stroke={`url(#${ringGradId})`}
          strokeWidth="3.5"
          opacity="0.88"
        />
      </svg>

      <svg viewBox="0 0 240 240" className="animate-aura-spin-reverse absolute inset-[8%] w-[84%] h-[84%]" aria-hidden="true">
        {innerAngles.map((deg) => (
          <polygon
            key={deg}
            points="120,120 114,28 120,20 126,28"
            fill={isGold ? '#FEF08A' : '#A7F3D0'}
            transform={`rotate(${deg} 120 120)`}
            opacity="0.34"
          />
        ))}
        <circle
          cx="120"
          cy="120"
          r="76"
          fill="none"
          stroke={isGold ? '#FDE047' : '#6EE7B7'}
          strokeWidth="2.5"
          opacity="0.65"
        />
      </svg>

      {[
        { top: '6%', right: '14%', size: 15, delay: '0.1s' },
        { top: '18%', left: '8%', size: 12, delay: '0.8s' },
        { bottom: '12%', right: '10%', size: 13, delay: '1.4s' },
        { bottom: '18%', left: '12%', size: 14, delay: '0.45s' },
      ].map((star, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          className="animate-sparkle-twinkle absolute drop-shadow"
          style={{
            top: star.top,
            right: star.right,
            bottom: star.bottom,
            left: star.left,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
          }}
          aria-hidden="true"
        >
          <path
            d="M12 1 L14.8 9.2 L23 12 L14.8 14.8 L12 23 L9.2 14.8 L1 12 L9.2 9.2 Z"
            fill={isGold ? '#FEF9C3' : '#ECFDF5'}
            stroke={isGold ? '#F59E0B' : '#10B981'}
            strokeWidth="1.2"
          />
        </svg>
      ))}
    </div>
  );
}

function StatusRibbonBanner({ status }) {
  const palette = {
    in_progress: {
      top: '#FEF08A',
      mid: '#FACC15',
      bot: '#D97706',
      tail: '#B45309',
      stroke: '#5C2D0C',
      trim: '#FFFBEB',
      text: '#3F1D07',
      label: 'In Progress',
      icon: 'play',
    },
    completed: {
      top: '#BBF7D0',
      mid: '#34D399',
      bot: '#059669',
      tail: '#047857',
      stroke: '#064E3B',
      trim: '#ECFDF5',
      text: '#022C22',
      label: 'Completed',
      icon: 'check',
    },
    locked: {
      top: '#E2E8F0',
      mid: '#94A3B8',
      bot: '#64748B',
      tail: '#475569',
      stroke: '#1E293B',
      trim: '#F8FAFC',
      text: '#0F172A',
      label: 'Locked',
      icon: 'lock',
    },
  }[status];

  const gradId = `rib-${status}`;

  return (
    <svg
      viewBox="0 0 220 56"
      className="w-[92%] h-auto drop-shadow-[0_5px_8px_rgba(15,23,42,0.45)] overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={palette.top} />
          <stop offset="52%" stopColor={palette.mid} />
          <stop offset="100%" stopColor={palette.bot} />
        </linearGradient>
      </defs>

      <polygon
        points="28,15 3,11 12,26 3,41 28,37"
        fill={palette.tail}
        stroke={palette.stroke}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <polygon
        points="192,15 217,11 208,26 217,41 192,37"
        fill={palette.tail}
        stroke={palette.stroke}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <polygon points="28,37 19,43 28,45" fill={palette.stroke} opacity="0.6" />
      <polygon points="192,37 201,43 192,45" fill={palette.stroke} opacity="0.6" />

      <path
        d="M 24 10 Q 110 2 196 10 L 196 42 Q 110 50 24 42 Z"
        fill={`url(#${gradId})`}
        stroke={palette.stroke}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M 29 14 Q 110 7 191 14 L 191 38 Q 110 45 29 38 Z"
        fill="none"
        stroke={palette.trim}
        strokeWidth="1.4"
        opacity="0.65"
      />

      {palette.icon === 'play' && <polygon points="44,19 44,33 56,26" fill={palette.text} />}
      {palette.icon === 'check' && (
        <path
          d="M 41 26 L 47 32 L 57 20"
          fill="none"
          stroke={palette.text}
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {palette.icon === 'lock' && (
        <g transform="translate(46, 17)">
          <path
            d="M 3 7 V 4.5 A 3.5 3.5 0 0 1 10 4.5 V 7"
            fill="none"
            stroke={palette.text}
            strokeWidth="2.2"
          />
          <rect x="1.5" y="7" width="10" height="8.5" rx="2" fill={palette.text} />
        </g>
      )}

      <text
        x="120"
        y="31"
        textAnchor="middle"
        fill={palette.text}
        fontSize="18.5"
        fontWeight="900"
        fontFamily="system-ui, -apple-system, 'Segoe UI', sans-serif"
        letterSpacing="0.2"
      >
        {palette.label}
      </text>
    </svg>
  );
}

export default function ExpeditionMap({
  student,
  classInfo,
  onSelectChapter,
  onEnterFinale,
  onViewBackstory,
  onLogout,
}) {
  const [showSettings, setShowSettings] = useState(false);
  const [showCurrentCard, setShowCurrentCard] = useState(false);
  const [lockedNotice, setLockedNotice] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const unlockedChapter = student.unlockedChapter || 1;
  const passingThreshold = classInfo?.passingScore ?? 75;

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  useEffect(() => {
    if (!lockedNotice) return undefined;
    const t = setTimeout(() => setLockedNotice(''), 2500);
    return () => clearTimeout(t);
  }, [lockedNotice]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
      else await document.exitFullscreen();
    } catch {
      // Ignore if fullscreen is blocked
    }
  };

  const getSegmentFlags = (chapterId) => {
    const passed = (student.trials?.[chapterId] || []).some((t) => t.passed);
    const pastChapter = unlockedChapter >= chapterId + 1 || passed;
    return [
      Boolean(student.introDone?.[chapterId]) || pastChapter,
      Boolean(student.sandboxDone?.[chapterId]) || Boolean(student.masteryDone?.[chapterId]) || pastChapter,
      Boolean(student.masteryDone?.[chapterId]) || pastChapter,
      passed || unlockedChapter >= chapterId + 1,
    ];
  };

  const getNodeStatus = (node) => {
    if (node.kind === 'lounge') {
      if (student.finaleCompleted) return 'completed';
      return unlockedChapter >= 4 ? 'in_progress' : 'locked';
    }
    const trials = student.trials?.[node.id] || [];
    if (trials.some((t) => t.passed)) return 'completed';
    return unlockedChapter >= node.id ? 'in_progress' : 'locked';
  };

  const getCurrentLocationSummary = () => {
    if (student.finaleCompleted) {
      return {
        heading: 'UCLM Student Lounge — Map Completed!',
        detail: 'All 3 campus chapters and the Student Lounge Challenge are complete.',
        sub: 'Revisit Gate 2, Stairs & Elevator, CTE Office & Rooms, or replay the Lounge map anytime.',
      };
    }
    if (unlockedChapter >= 4) {
      return {
        heading: 'UCLM Student Lounge — The Final Challenge',
        detail: 'Unlocked! Create your own geometric map to reach the Student Lounge.',
        sub: 'Click the Student Lounge medallion in the upper-right to finish your expedition.',
      };
    }
    const activeChapter = Math.min(3, Math.max(1, unlockedChapter));
    const ch = CHAPTERS.find((c) => c.id === activeChapter);
    const flags = getSegmentFlags(activeChapter);
    const nextSegIdx = flags.findIndex((done) => !done);
    const segLabel = nextSegIdx === -1 ? '4. Assessment' : SEGMENT_NAMES[nextSegIdx];
    const doneCount = flags.filter(Boolean).length;

    return {
      heading: `Chapter ${activeChapter}: ${ch?.campusStop || ''} (${ch?.manipulativeName || ''})`,
      detail: `Currently at segment ${segLabel}`,
      sub: `${doneCount} of 4 segments cleared in Chapter ${activeChapter}.`,
    };
  };

  const handleNodeClick = (node, status) => {
    if (status === 'locked') {
      if (node.kind === 'lounge') {
        setLockedNotice('Complete Gate 2, Stairs & Elevator, and CTE Rooms to unlock the Student Lounge!');
      } else {
        setLockedNotice(`Pass Chapter ${node.id - 1} Assessment to unlock ${node.label}!`);
      }
      return;
    }
    if (node.kind === 'lounge') {
      onEnterFinale();
    } else {
      onSelectChapter(node.id);
    }
  };

  const currentLocation = getCurrentLocationSummary();

  return (
    <div className="relative w-screen h-screen overflow-hidden select-none bg-[#123d7a]">
      {/* COORDINATE-LOCKED 16:9 STAGE (Keeps pathway & 4 UCLM landmarks locked 1:1 with map-bg.jpg) */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: `max(100vw, calc(100vh * ${MAP_ASPECT_NUM} / ${MAP_ASPECT_DEN}))`,
          height: `max(100vh, calc(100vw * ${MAP_ASPECT_DEN} / ${MAP_ASPECT_NUM}))`,
        }}
      >
        {/* LAYER 0: Illustrated UCLM Campus Expedition Map Backdrop */}
        <img
          src={mapBgUrl}
          alt="UCLM Campus Expedition Map — Gate 2, Stairs & Elevator, CTE Office & Rooms, and Student Lounge"
          className="absolute inset-0 w-full h-full object-fill pointer-events-none"
          draggable={false}
        />

        {/* LAYER 1: Lighted Pathway Traced Exactly Along the Sunlit Yellow Tiled Campus Walkway */}
        <svg
          viewBox="0 0 1000 562.5"
          className="absolute inset-0 w-full h-full z-10 pointer-events-none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <filter id="trailGoldGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {TRAIL_LEGS.map((leg) => {
            const flags = getSegmentFlags(leg.chapterId);
            const passedCount = flags.filter(Boolean).length;
            const legReached = unlockedChapter >= leg.chapterId;
            const progressRatio = passedCount / 4;

            return (
              <g key={leg.chapterId}>
                <path
                  d={leg.pathD}
                  fill="none"
                  stroke="#94A3B8"
                  strokeOpacity={legReached ? 0.32 : 0.24}
                  strokeWidth="8"
                  strokeLinecap="round"
                />

                {progressRatio > 0 && (
                  <>
                    <path
                      d={leg.pathD}
                      fill="none"
                      stroke="#FDE047"
                      strokeOpacity="0.68"
                      strokeWidth="12"
                      strokeLinecap="round"
                      pathLength="100"
                      strokeDasharray={`${progressRatio * 100} 100`}
                      filter="url(#trailGoldGlow)"
                    />
                    <path
                      d={leg.pathD}
                      fill="none"
                      stroke="#FFFBEB"
                      strokeWidth="4.8"
                      strokeLinecap="round"
                      pathLength="100"
                      strokeDasharray={`${progressRatio * 100} 100`}
                    />
                  </>
                )}
              </g>
            );
          })}
        </svg>

        {/* LAYER 1b: 12 Interactive Segment Circles (4 per Chapter) Directly on the Yellow Tiled Walkway */}
        {TRAIL_LEGS.map((leg) => {
          const flags = getSegmentFlags(leg.chapterId);
          return leg.dots.map((dot, idx) => {
            const passed = flags[idx];
            const segTitle = SEGMENT_NAMES[idx];
            const leftPct = `${(dot.x / 1000) * 100}%`;
            const topPct = `${(dot.y / 562.5) * 100}%`;

            return (
              <div
                key={`seg-${leg.chapterId}-${idx}`}
                className="group absolute z-15 pointer-events-auto"
                style={{
                  left: leftPct,
                  top: topPct,
                  width: '1.65%',
                  aspectRatio: '1.45 / 1',
                  transform: 'translate(-50%, -50%)',
                }}
                title={`Chapter ${leg.chapterId} • ${segTitle}: ${passed ? 'Completed' : 'Not yet completed'}`}
              >
                {passed && (
                  <span
                    className="animate-map-gold-aura absolute -inset-[55%] rounded-full pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(254,240,138,0.92) 0%, rgba(250,204,21,0.45) 55%, rgba(250,204,21,0) 75%)',
                    }}
                  />
                )}
                <span
                  className={`relative block w-full h-full rounded-full transition-transform duration-200 group-hover:scale-125 ${
                    passed
                      ? 'bg-[#FFFDF5] border-[2.5px] border-[#F59E0B] shadow-[0_0_10px_rgba(250,204,21,0.95),0_2px_4px_rgba(120,53,15,0.45)]'
                      : 'bg-slate-200/80 border-2 border-slate-500/80 shadow-[0_1px_3px_rgba(15,23,42,0.35)]'
                  }`}
                />
              </div>
            );
          });
        })}

        {/* LAYER 2: 4 Illustrated Milestone Node Sprites (Gate 2, Stairs & Elevator, CTE Rooms, Student Lounge) */}
        {MAP_NODES.map((node) => {
          const status = getNodeStatus(node);
          const isInProgress = status === 'in_progress';
          const isCompleted = status === 'completed';
          const isLocked = status === 'locked';

          return (
            <div
              key={node.id}
              className="absolute z-20"
              style={{
                left: node.left,
                top: node.top,
                width: node.width,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <button
                type="button"
                onClick={() => handleNodeClick(node, status)}
                aria-label={`${node.label} — ${
                  isCompleted ? 'Completed' : isInProgress ? 'In Progress' : 'Locked'
                }`}
                title={isLocked ? `${node.label} (Locked)` : `Open ${node.label}`}
                className={`group relative w-full focus:outline-none transition-transform duration-300 smooth-expo ${
                  isLocked
                    ? 'cursor-not-allowed hover:scale-[1.02]'
                    : 'cursor-pointer hover:-translate-y-1.5 hover:scale-[1.05] active:scale-[0.97]'
                }`}
              >
                {isInProgress && <NodeAura variant="gold" />}
                {isCompleted && <NodeAura variant="green" />}

                {/* Illustrated Medallion / Crystal Orb Sprite */}
                <div className={`relative z-10 ${isLocked ? 'grayscale-[55%] brightness-90 contrast-95' : ''}`}>
                  <img
                    src={node.imageUrl}
                    alt={node.label}
                    className="w-full h-auto block drop-shadow-[0_10px_18px_rgba(15,23,42,0.48)] pointer-events-none"
                    draggable={false}
                  />

                  {isLocked && (
                    <div
                      className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[26%] aspect-square rounded-full bg-slate-100/95 border-2 border-slate-500 shadow-[0_4px_10px_rgba(15,23,42,0.45)] flex items-center justify-center text-slate-700 pointer-events-none"
                      style={{ top: node.lockTop }}
                    >
                      <Lock className="w-[58%] h-[58%]" strokeWidth={2.4} />
                    </div>
                  )}
                </div>

                {/* Storybook Swallowtail Status Ribbon */}
                <div className="relative z-20 -mt-[12%] flex justify-center pointer-events-none">
                  <StatusRibbonBanner status={status} />
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* TOP-LEFT HEADER TITLE BANNER (Illustrated Sprite) */}
      <div
        className="absolute z-30 pointer-events-none animate-pop-in"
        style={{
          left: '1.4%',
          top: '1.4%',
          width: 'clamp(225px, 29.5vw, 430px)',
        }}
      >
        <img
          src={mapTitleBannerUrl}
          alt="GeoHunting: Polygon & Angle Expedition"
          className="w-full h-auto block drop-shadow-[0_10px_18px_rgba(10,25,60,0.42)]"
          draggable={false}
        />
      </div>

      {/* LEFT-SIDE PAINTED WOODEN SIGNBOARD SPRITE (UCLM Campus Map) */}
      <div
        className="absolute z-25 pointer-events-none animate-pop-in hidden sm:block"
        style={{
          left: '0.8%',
          top: '18.5%',
          width: 'clamp(175px, 20.5vw, 295px)',
        }}
      >
        <img
          src={mapSignLeftUrl}
          alt="UCLM Campus Map: Master the geometric tools to map your way to the Student Lounge!"
          className="w-full h-auto block drop-shadow-[0_12px_20px_rgba(15,23,42,0.45)]"
          draggable={false}
        />
      </div>

      {/* TOP-CENTER INTERACTIVE EXPLORER PILL SPRITE */}
      <div
        className="absolute z-30 animate-pop-in"
        style={{
          left: '41.5%',
          top: '1.8%',
          width: 'clamp(225px, 26vw, 375px)',
        }}
      >
        <button
          type="button"
          onClick={() => setShowCurrentCard((prev) => !prev)}
          title="Click to see where you are currently on the UCLM campus"
          className="sprite-btn w-full cursor-pointer focus:outline-none rounded-full"
        >
          <img
            src={mapExplorerPillUrl}
            alt="Welcome back, Explorer! Chart your UCLM route and map the Student Lounge!"
            className="w-full h-auto block drop-shadow-[0_8px_16px_rgba(15,23,42,0.36)] pointer-events-none"
            draggable={false}
          />
        </button>

        {showCurrentCard && (
          <div className="mt-2 rounded-2xl bg-[#fff8e7]/95 border-[3px] border-[#8b5a2b] shadow-[0_14px_28px_rgba(15,23,42,0.42)] p-3.5 pr-9 text-left animate-pop-in relative backdrop-blur-xs">
            <button
              type="button"
              onClick={() => setShowCurrentCard(false)}
              aria-label="Close location status"
              title="Close"
              className="absolute top-2 right-2 w-6 h-6 rounded-full bg-amber-200/80 hover:bg-amber-300 text-amber-950 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" strokeWidth={2.8} />
            </button>

            <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
              Current UCLM Location
            </div>
            <div className="text-sm font-black text-[#0f2b66] leading-snug mt-0.5">
              {currentLocation.heading}
            </div>
            <div className="text-xs font-bold text-slate-700 mt-1">{currentLocation.detail}</div>
            <div className="text-[11px] text-slate-600 mt-0.5">{currentLocation.sub}</div>
          </div>
        )}
      </div>

      {/* TOP-RIGHT CORNER CIRCULAR BUTTONS: Settings & Home */}
      <div
        className="absolute z-30 flex items-center"
        style={{
          right: '1.4%',
          top: '2%',
          gap: 'clamp(6px, 0.7vw, 12px)',
        }}
      >
        <button
          type="button"
          onClick={() => setShowSettings((v) => !v)}
          title="Expedition Settings"
          aria-label="Settings"
          className="sprite-btn cursor-pointer focus:outline-none rounded-full"
          style={{ width: 'clamp(36px, 3.6vw, 54px)' }}
        >
          <img
            src={mapBtnSettingsUrl}
            alt="Settings"
            className="w-full h-auto block drop-shadow-[0_6px_12px_rgba(15,23,42,0.42)] pointer-events-none"
            draggable={false}
          />
        </button>

        <button
          type="button"
          onClick={onLogout}
          title="Return to Title Screen"
          aria-label="Home — Return to Title Screen"
          className="sprite-btn cursor-pointer focus:outline-none rounded-full"
          style={{ width: 'clamp(36px, 3.6vw, 54px)' }}
        >
          <img
            src={mapBtnHomeUrl}
            alt="Home"
            className="w-full h-auto block drop-shadow-[0_6px_12px_rgba(15,23,42,0.42)] pointer-events-none"
            draggable={false}
          />
        </button>
      </div>

      {/* BOTTOM-RIGHT CORNER PAINTED TREASURE SCROLL SPRITE ("Your Goal" + UCLM Student Lounge Ink Sketch) */}
      <div
        className="absolute z-25 pointer-events-none animate-pop-in"
        style={{
          right: '0.6%',
          bottom: '0.8%',
          width: 'clamp(245px, 29.5vw, 430px)',
        }}
      >
        <img
          src={mapGoalScrollUrl}
          alt="Your Goal: Complete all chapters and create your own map to the Student Lounge!"
          className="w-full h-auto block drop-shadow-[0_12px_22px_rgba(15,23,42,0.45)]"
          draggable={false}
        />
      </div>

      {/* Locked Stage Click Notice */}
      {lockedNotice && (
        <div
          className="absolute z-40 px-5 py-2 rounded-full bg-slate-950/85 text-amber-200 text-xs sm:text-sm font-extrabold border border-amber-400/50 shadow-xl backdrop-blur-sm animate-pop-in"
          style={{ left: '50%', top: '16.5%', transform: 'translateX(-50%)' }}
        >
          {lockedNotice}
        </div>
      )}

      {/* SETTINGS POPOVER MODAL */}
      {showSettings && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 backdrop-blur-xs p-4"
          onClick={() => setShowSettings(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-[#fff7e6] border-4 border-[#b45309] shadow-2xl p-6 space-y-4 text-slate-800 animate-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-amber-300/70 pb-3">
              <h2 className="text-lg font-black text-[#0f2b66]">Expedition Settings</h2>
              <button
                type="button"
                onClick={() => setShowSettings(false)}
                className="w-8 h-8 rounded-full bg-amber-100 hover:bg-amber-200 flex items-center justify-center text-amber-900 cursor-pointer"
                aria-label="Close Settings"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl bg-white/80 border border-amber-200 p-3.5 space-y-1 text-xs sm:text-sm">
              <div className="flex items-center gap-2 font-extrabold text-[#0f2b66]">
                <UserCheck className="w-4 h-4 text-emerald-600" />
                <span>Explorer: {student.fullName}</span>
              </div>
              <div className="text-slate-600">
                ID <strong>{student.studentId}</strong> • Class <strong>{student.classCode}</strong>
              </div>
              <div className="text-slate-600">
                Passing Goal: <strong className="text-emerald-700">{passingThreshold}%</strong>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setShowSettings(false);
                  onViewBackstory();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-extrabold text-sm border border-amber-300 transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Replay UCLM Back Story</span>
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-950 font-extrabold text-sm border border-sky-300 transition-colors cursor-pointer"
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                <span>{isFullscreen ? 'Exit Full Screen' : 'Enter Full Screen'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
