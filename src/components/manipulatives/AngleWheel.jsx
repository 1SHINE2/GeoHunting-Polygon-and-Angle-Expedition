import React, { useId, useMemo, useRef, useState } from 'react';
import { HelpCircle, RotateCcw } from 'lucide-react';
import { classifyAngle } from '../../data/curriculum';

const TOUR_ITEMS = [
  {
    num: 1,
    title: 'Movable Indicator',
    desc: 'Points to the active degree mark to show the direction and opening of the angle.',
    pin: (cx, cy, rad) => ({
      x: cx + Math.cos(rad) * 108,
      y: cy - Math.sin(rad) * 108,
    }),
  },
  {
    num: 2,
    title: 'Center of Rotation',
    desc: 'Fixed red pivot point in the middle where the angle vertex sits.',
    pin: (cx, cy) => ({ x: cx, y: cy }),
  },
  {
    num: 3,
    title: 'Degree Markings',
    desc: 'Fine tick marks around the rim showing every 1°, 5°, and 10° step.',
    pin: (cx, cy) => ({ x: cx + 156, y: cy - 36 }),
  },
  {
    num: 4,
    title: 'Degree Numbers',
    desc: 'Printed degree scale (0°–350°) around the wheel for quick reading.',
    pin: (cx, cy) => ({ x: cx - 134, y: cy - 36 }),
  },
  {
    num: 5,
    title: 'Rotating Wheel',
    desc: 'Green sector wedge showing how wide or narrow the angle opens.',
    pin: (cx, cy, rad) => {
      const mid = rad > 0.25 ? rad / 2 : 0.35;
      return { x: cx + Math.cos(mid) * 76, y: cy - Math.sin(mid) * 76 };
    },
  },
];

const QUICK_PRESETS = [0, 30, 45, 60, 90, 135, 180, 240, 270, 360];

export default function AngleWheel({
  angle = 45,
  onChange,
  readOnly = false,
  compact = false,
  showTour = true,
  hideClassification = false,
  hidePresets = false,
  actions = null,
}) {
  const uid = useId().replace(/:/g, '');
  const svgRef = useRef(null);
  const pullStartRef = useRef({ clientX: 0, angle: 0 });
  const [draggingMode, setDraggingMode] = useState(null); // 'wheel' | 'pullRight' | 'pullLeft'
  const [activeTourStep, setActiveTourStep] = useState(null);

  const clampedAngle = Math.max(0, Math.min(360, Math.round(angle)));
  const info = classifyAngle(clampedAngle);

  const cx = 220;
  const cy = 220;
  const R = 166;
  const labelRadius = R - 28;
  const rayLength = R - 44;
  const handleRadius = R - 62;

  // Counter-clockwise angle from 3 o'clock (0°)
  const rad = (clampedAngle * Math.PI) / 180;
  const endX = cx + R * Math.cos(rad);
  const endY = cy - R * Math.sin(rad);

  const sectorPath = useMemo(() => {
    if (clampedAngle <= 0) return '';
    if (clampedAngle >= 360) {
      return `M ${cx} ${cy} m -${R}, 0 a ${R},${R} 0 1,0 ${R * 2},0 a ${R},${R} 0 1,0 -${R * 2},0`;
    }
    const largeArc = clampedAngle > 180 ? 1 : 0;
    return `M ${cx} ${cy} L ${cx + R} ${cy} A ${R} ${R} 0 ${largeArc} 0 ${endX.toFixed(2)} ${endY.toFixed(2)} Z`;
  }, [clampedAngle, endX, endY, R]);

  // Precompute 1° ticks & 10° labels once
  const ticks = useMemo(() => {
    const items = [];
    for (let deg = 0; deg < 360; deg += 1) {
      const r = (deg * Math.PI) / 180;
      const isThirty = deg % 30 === 0;
      const isTen = deg % 10 === 0;
      const isFive = deg % 5 === 0 && !isTen;
      const outer = R;
      const inner = isThirty ? R - 15 : isTen ? R - 12 : isFive ? R - 8 : R - 4.5;
      items.push({
        deg,
        isThirty,
        isTen,
        isFive,
        x1: cx + inner * Math.cos(r),
        y1: cy - inner * Math.sin(r),
        x2: cx + outer * Math.cos(r),
        y2: cy - outer * Math.sin(r),
        lx: cx + labelRadius * Math.cos(r),
        ly: cy - labelRadius * Math.sin(r),
      });
    }
    return items;
  }, [R, labelRadius]);

  const computeAngleFromPointer = (clientX, clientY) => {
    const svg = svgRef.current;
    if (!svg) return clampedAngle;
    const ctm = svg.getScreenCTM();
    let svgX;
    let svgY;
    if (ctm) {
      const pt = svg.createSVGPoint();
      pt.x = clientX;
      pt.y = clientY;
      const transformed = pt.matrixTransform(ctm.inverse());
      svgX = transformed.x;
      svgY = transformed.y;
    } else {
      const rect = svg.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return clampedAngle;
      svgX = ((clientX - rect.left) / rect.width) * 504 - 32;
      svgY = ((clientY - rect.top) / rect.height) * 440;
    }
    const x = svgX - cx;
    const y = cy - svgY;
    let deg = (Math.atan2(y, x) * 180) / Math.PI;
    if (deg < 0) deg += 360;
    return Math.round(deg);
  };

  const safeCapture = (target, pointerId) => {
    try {
      target.setPointerCapture(pointerId);
    } catch {
      // Ignore synthetic events without active pointer capture
    }
  };

  const handleWheelPointerDown = (e) => {
    if (readOnly) return;
    safeCapture(e.currentTarget, e.pointerId);
    setDraggingMode('wheel');
    onChange?.(computeAngleFromPointer(e.clientX, e.clientY));
  };

  const handleWheelPointerMove = (e) => {
    if (readOnly || draggingMode !== 'wheel') return;
    onChange?.(computeAngleFromPointer(e.clientX, e.clientY));
  };

  const handlePointerUp = () => {
    setDraggingMode(null);
  };

  const handlePullArrowMove = (e) => {
    if (readOnly || !draggingMode || draggingMode === 'wheel') return;
    const dx = e.clientX - pullStartRef.current.clientX;
    const deltaDeg = draggingMode === 'pullRight' ? dx * 1.5 : -dx * 1.5;
    const next = Math.max(0, Math.min(360, Math.round(pullStartRef.current.angle + deltaDeg)));
    onChange?.(next);
  };

  const handleKeyDown = (e) => {
    if (readOnly) return;
    const step = e.shiftKey ? 5 : 1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      onChange?.(Math.min(360, clampedAngle + step));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      onChange?.(Math.max(0, clampedAngle - step));
    } else if (e.key === 'Home') {
      e.preventDefault();
      onChange?.(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      onChange?.(360);
    }
  };

  // Side pull-arrow slide offset (bounded safely inside viewBox)
  const pullSlide = (clampedAngle / 360) * 18;
  const activeTourItem = activeTourStep !== null ? TOUR_ITEMS.find((t) => t.num === activeTourStep) : null;

  // Arrowhead tip geometry along movable indicator ray
  const tipX = cx + (rayLength + 5) * Math.cos(rad);
  const tipY = cy - (rayLength + 5) * Math.sin(rad);
  const baseL = {
    x: cx + (rayLength - 7) * Math.cos(rad) - 5.5 * Math.sin(rad),
    y: cy - (rayLength - 7) * Math.sin(rad) - 5.5 * Math.cos(rad),
  };
  const baseR = {
    x: cx + (rayLength - 7) * Math.cos(rad) + 5.5 * Math.sin(rad),
    y: cy - (rayLength - 7) * Math.sin(rad) + 5.5 * Math.cos(rad),
  };

  return (
    <div
      className={`w-full min-w-0 flex flex-col ${
        compact ? 'items-center gap-3' : 'md:flex-row items-center justify-center gap-4 lg:gap-6'
      }`}
    >
      {/* Physical Replica SVG Stage */}
      <div
        className={`relative select-none w-full min-w-0 flex flex-col items-center shrink-0 ${
          compact ? 'max-w-[250px]' : 'md:w-[46%] max-w-[340px]'
        }`}
      >
        <svg
          ref={svgRef}
          viewBox="-32 0 504 440"
          role={readOnly ? 'img' : 'slider'}
          aria-label={`Angle Measurement Wheel set to ${clampedAngle} degrees`}
          aria-valuemin={0}
          aria-valuemax={360}
          aria-valuenow={clampedAngle}
          tabIndex={readOnly ? undefined : 0}
          onKeyDown={handleKeyDown}
          className="w-full h-auto aspect-[504/440] touch-none drop-shadow-[0_8px_16px_rgba(69,26,3,0.18)] focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400/70 rounded-2xl"
          onPointerMove={(e) => {
            handleWheelPointerMove(e);
            handlePullArrowMove(e);
          }}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <defs>
            <linearGradient id={`${uid}-plate`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5E8BF" />
              <stop offset="55%" stopColor="#E7D49D" />
              <stop offset="100%" stopColor="#D6BC79" />
            </linearGradient>
            <radialGradient id={`${uid}-face`} cx="45%" cy="38%" r="65%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="72%" stopColor="#FFFBF0" />
              <stop offset="100%" stopColor="#F4E7C8" />
            </radialGradient>
            <linearGradient id={`${uid}-sector`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.82" />
              <stop offset="55%" stopColor="#22C55E" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#15803D" stopOpacity="0.86" />
            </linearGradient>
            <linearGradient id={`${uid}-arrow`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="55%" stopColor="#16A34A" />
              <stop offset="100%" stopColor="#14532D" />
            </linearGradient>
            <radialGradient id={`${uid}-pivot`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FCA5A5" />
              <stop offset="35%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#991B1B" />
            </radialGradient>
          </defs>

          {/* Left Pull-Arrow Handle */}
          <g
            transform={`translate(${-pullSlide}, 0)`}
            className={readOnly ? '' : 'cursor-ew-resize'}
            onPointerDown={(e) => {
              if (readOnly) return;
              e.stopPropagation();
              safeCapture(e.currentTarget, e.pointerId);
              pullStartRef.current = { clientX: e.clientX, angle: clampedAngle };
              setDraggingMode('pullLeft');
            }}
          >
            <rect
              x="28"
              y="207"
              width="52"
              height="26"
              rx="4"
              fill="#DFC98E"
              stroke="#78350F"
              strokeWidth="2"
            />
            <polygon
              points="0,220 34,193 34,247"
              fill={`url(#${uid}-arrow)`}
              stroke="#0F2B66"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <polygon points="10,220 30,203 30,218" fill="#FFFFFF" fillOpacity="0.28" />
          </g>

          {/* Right Pull-Arrow Handle */}
          <g
            transform={`translate(${pullSlide}, 0)`}
            className={readOnly ? '' : 'cursor-ew-resize'}
            onPointerDown={(e) => {
              if (readOnly) return;
              e.stopPropagation();
              safeCapture(e.currentTarget, e.pointerId);
              pullStartRef.current = { clientX: e.clientX, angle: clampedAngle };
              setDraggingMode('pullRight');
            }}
          >
            <rect
              x="360"
              y="207"
              width="52"
              height="26"
              rx="4"
              fill="#DFC98E"
              stroke="#78350F"
              strokeWidth="2"
            />
            <polygon
              points="440,220 406,193 406,247"
              fill={`url(#${uid}-arrow)`}
              stroke="#0F2B66"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <polygon points="430,220 410,203 410,218" fill="#FFFFFF" fillOpacity="0.28" />
          </g>

          {/* Warm Brass-Wood Backing Plate */}
          <rect
            x="40"
            y="40"
            width="360"
            height="360"
            rx="22"
            fill={`url(#${uid}-plate)`}
            stroke="#78350F"
            strokeWidth="3.2"
          />
          <rect
            x="48"
            y="48"
            width="344"
            height="344"
            rx="16"
            fill="none"
            stroke="#FFFDF7"
            strokeOpacity="0.65"
            strokeWidth="1.5"
          />
          {/* Corner brass pins */}
          {[
            [62, 62],
            [378, 62],
            [62, 378],
            [378, 378],
          ].map(([bx, by], i) => (
            <circle key={i} cx={bx} cy={by} r="4.5" fill="#C49A52" stroke="#78350F" strokeWidth="1.5" />
          ))}

          {/* Interactive Dial Circle */}
          <g
            onPointerDown={handleWheelPointerDown}
            className={readOnly ? '' : 'cursor-grab active:cursor-grabbing'}
          >
            <circle
              cx={cx}
              cy={cy}
              r={R}
              fill={`url(#${uid}-face)`}
              stroke="#0F2B66"
              strokeWidth="2.8"
            />

            {/* Subtle 30° radial guide spokes */}
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((d) => {
              const r = (d * Math.PI) / 180;
              return (
                <line
                  key={d}
                  x1={cx}
                  y1={cy}
                  x2={cx + (R - 42) * Math.cos(r)}
                  y2={cy - (R - 42) * Math.sin(r)}
                  stroke="#E5D8B3"
                  strokeWidth={d % 90 === 0 ? '1.4' : '0.9'}
                />
              );
            })}

            {/* Subtle inner reference ring separating degree numbers from sweep rays */}
            <circle
              cx={cx}
              cy={cy}
              r={R - 42}
              fill="none"
              stroke="#DFCFA2"
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            {/* Vibrant Green Rotating Sector Wedge */}
            {sectorPath && <path d={sectorPath} fill={`url(#${uid}-sector)`} />}

            {/* Crisp Right-Angle Square Marker at exactly 90° */}
            {clampedAngle === 90 && (
              <path
                d={`M ${cx + 22} ${cy} L ${cx + 22} ${cy - 22} L ${cx} ${cy - 22}`}
                fill="#DBEAFE"
                fillOpacity="0.65"
                stroke="#1D4ED8"
                strokeWidth="2.5"
              />
            )}

            {/* 0° Fixed Baseline Ray (stops cleanly before 0° label) */}
            <line
              x1={cx}
              y1={cy}
              x2={cx + rayLength}
              y2={cy}
              stroke="#0F2B66"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* 1°, 5°, 10° Degree Markings + Crisp Non-Overlapping Numbers */}
            {ticks.map((t) => (
              <g key={t.deg}>
                <line
                  x1={t.x1}
                  y1={t.y1}
                  x2={t.x2}
                  y2={t.y2}
                  stroke={t.isThirty ? '#0F2B66' : t.isTen ? '#1E293B' : '#475569'}
                  strokeWidth={t.isThirty ? 2.2 : t.isTen ? 1.5 : 0.85}
                />
                {t.isTen && (
                  <text
                    x={t.lx}
                    y={t.ly}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className={`select-none pointer-events-none ${
                      t.isThirty ? 'fill-[#0F2B66] font-black' : 'fill-slate-700 font-bold'
                    }`}
                    style={{ fontSize: t.isThirty ? '11px' : '8.6px' }}
                  >
                    {t.deg}°
                  </text>
                )}
              </g>
            ))}

            {/* Movable Indicator Hand + Crisp Arrowhead */}
            <g>
              <line
                x1={cx}
                y1={cy}
                x2={cx + (rayLength - 2) * Math.cos(rad)}
                y2={cy - (rayLength - 2) * Math.sin(rad)}
                stroke="#0F2B66"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <polygon
                points={`${tipX.toFixed(1)},${tipY.toFixed(1)} ${baseL.x.toFixed(1)},${baseL.y.toFixed(1)} ${baseR.x.toFixed(1)},${baseR.y.toFixed(1)}`}
                fill="#0F2B66"
              />
              {!readOnly && (
                <g className="drop-shadow-sm">
                  <circle
                    cx={cx + handleRadius * Math.cos(rad)}
                    cy={cy - handleRadius * Math.sin(rad)}
                    r="11.5"
                    fill="#22C55E"
                    stroke="#FFFFFF"
                    strokeWidth="2.8"
                  />
                  <circle
                    cx={cx + handleRadius * Math.cos(rad)}
                    cy={cy - handleRadius * Math.sin(rad)}
                    r="4"
                    fill="#DCFCE7"
                  />
                </g>
              )}
            </g>

            {/* Glossy Ruby Red Center Pivot Dome ("Center of Rotation") */}
            <circle cx={cx} cy={cy} r="13.5" fill={`url(#${uid}-pivot)`} stroke="#7F1D1D" strokeWidth="2.2" />
            <circle cx={cx - 3.5} cy={cy - 3.5} r="3.5" fill="#FFFFFF" fillOpacity="0.65" />
          </g>

          {/* Guided Tour Numbered Callout Pins (1–5) */}
          {showTour && activeTourItem && (() => {
            const pos = activeTourItem.pin(cx, cy, rad);
            return (
              <g className="pointer-events-none animate-pop-in">
                <circle cx={pos.x} cy={pos.y} r="20" fill="#FACC15" fillOpacity="0.45" />
                <circle cx={pos.x} cy={pos.y} r="13.5" fill="#0F2B66" stroke="#FEF08A" strokeWidth="2.8" />
                <text
                  x={pos.x}
                  y={pos.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="fill-white font-black text-xs"
                >
                  {activeTourItem.num}
                </text>
              </g>
            );
          })()}
        </svg>

        {!readOnly && (
          <p className="max-w-[280px] text-center text-[11px] font-bold text-[#784719] mt-1 leading-snug">
            Drag the green handle, pull the side arrows, or use ← / → keys
          </p>
        )}
      </div>

      {/* Live Angle Readout, Warm Parchment Controls & Guided Tour */}
      {!readOnly && (
        <div className={`w-full min-w-0 space-y-3 ${compact ? 'max-w-sm' : 'md:flex-1 max-w-md'}`}>
          {/* Active Measurement Header */}
          <div className="parchment-inset rounded-2xl px-4 py-3 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-[#8B5A2B]">
                Active Measurement
              </span>
              {!hideClassification && (
                <span
                  className={`px-3 py-0.5 rounded-full text-xs font-black border border-current/20 shadow-2xs ${info.color}`}
                >
                  {info.label}
                </span>
              )}
            </div>

            <div className="flex items-baseline gap-2.5">
              <span className="text-4xl sm:text-5xl font-black text-[#0F2B66] tabular-nums leading-none">
                {clampedAngle}°
              </span>
              {!hideClassification && (
                <span className="text-xs font-extrabold text-[#8B5A2B]">({info.range})</span>
              )}
            </div>

            {!hideClassification && (
              <p className="text-xs sm:text-sm font-semibold text-[#5C3A18] leading-snug">
                {info.desc}
              </p>
            )}
          </div>

          {/* Warm Parchment Precision Controls Deck */}
          <div className="parchment-inset rounded-2xl p-3.5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-[#8B5A2B]">
                Precision Dial Controls
              </span>
              <button
                type="button"
                onClick={() => onChange?.(0)}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold text-[#78350F] hover:text-[#451A03] hover:bg-amber-200/60 transition-colors cursor-pointer"
                title="Reset wheel to 0°"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset 0°</span>
              </button>
            </div>

            {/* Fine Step Buttons + Custom Storybook Slider */}
            <div className="flex items-center gap-1 sm:gap-1.5 min-w-0">
              <button
                type="button"
                onClick={() => onChange?.(Math.max(0, clampedAngle - 5))}
                className="parchment-chip shrink-0 px-1.5 sm:px-2 py-1.5 rounded-lg text-[11px] sm:text-xs font-black tabular-nums cursor-pointer"
              >
                −5°
              </button>
              <button
                type="button"
                onClick={() => onChange?.(Math.max(0, clampedAngle - 1))}
                className="parchment-chip shrink-0 px-1.5 sm:px-2 py-1.5 rounded-lg text-[11px] sm:text-xs font-black tabular-nums cursor-pointer"
              >
                −1°
              </button>
              <input
                type="range"
                min={0}
                max={360}
                value={clampedAngle}
                onChange={(e) => onChange?.(Number(e.target.value))}
                className="storybook-slider flex-1 min-w-0 w-full cursor-pointer mx-0.5"
                aria-label="Angle degree slider"
              />
              <button
                type="button"
                onClick={() => onChange?.(Math.min(360, clampedAngle + 1))}
                className="parchment-chip shrink-0 px-1.5 sm:px-2 py-1.5 rounded-lg text-[11px] sm:text-xs font-black tabular-nums cursor-pointer"
              >
                +1°
              </button>
              <button
                type="button"
                onClick={() => onChange?.(Math.min(360, clampedAngle + 5))}
                className="parchment-chip shrink-0 px-1.5 sm:px-2 py-1.5 rounded-lg text-[11px] sm:text-xs font-black tabular-nums cursor-pointer"
              >
                +5°
              </button>
            </div>

            {/* Balanced 5x2 Quick Angle Presets (hidden in Mastery/Assessment challenges) */}
            {!hidePresets && (
              <div className="grid grid-cols-5 gap-1.5 pt-0.5">
                {QUICK_PRESETS.map((preset) => {
                  const isActive = clampedAngle === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => onChange?.(preset)}
                      className={`py-1.5 rounded-xl text-xs font-black tabular-nums transition-all cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-b from-[#22C55E] to-[#15803D] text-white border border-[#14532D] shadow-sm scale-[1.03]'
                          : 'parchment-chip'
                      }`}
                    >
                      {preset}°
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Optional Embedded Action Buttons (used by Mastery stage) */}
          {actions && <div className="pt-0.5">{actions}</div>}

          {/* 5-Part Guided Feature Tour */}
          {showTour && (
            <div className="parchment-inset rounded-2xl p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black uppercase tracking-wider text-[#0F2B66] flex items-center gap-1.5">
                  <HelpCircle className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>Wheel Parts Tour (1–5)</span>
                </span>
                {activeTourStep !== null && (
                  <button
                    type="button"
                    onClick={() => setActiveTourStep(null)}
                    className="text-[11px] font-extrabold text-[#8B5A2B] hover:text-[#451A03] cursor-pointer"
                  >
                    Clear Pin
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {TOUR_ITEMS.map((item) => {
                  const isActive = activeTourStep === item.num;
                  return (
                    <button
                      key={item.num}
                      type="button"
                      onClick={() => setActiveTourStep(isActive ? null : item.num)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-b from-[#1D4ED8] to-[#0F2B66] text-[#FEF08A] border border-[#FACC15] shadow-sm'
                          : 'parchment-chip'
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full text-[10px] font-black flex items-center justify-center ${
                          isActive
                            ? 'bg-[#FACC15] text-[#451A03]'
                            : 'bg-[#0F2B66] text-[#FEF08A]'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span>{item.title}</span>
                    </button>
                  );
                })}
              </div>

              <p className="text-xs font-semibold text-[#5C3A18] bg-[#FFFDF7]/90 border border-[#E2C992] px-3 py-1.5 rounded-xl min-h-[34px] flex items-center">
                {activeTourItem ? (
                  <span>
                    <strong className="text-[#0F2B66]">{activeTourItem.title}:</strong>{' '}
                    {activeTourItem.desc}
                  </span>
                ) : (
                  <span className="text-[#8B5A2B]">
                    Tap any numbered part above to highlight it directly on the wheel.
                  </span>
                )}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
