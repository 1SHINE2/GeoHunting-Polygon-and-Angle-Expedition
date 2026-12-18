import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import { POLYGON_CATALOG } from '../../data/curriculum';

const TILE_PALETTE = [
  { fill: '#FACC15', stroke: '#A16207', name: 'Solar Yellow' },
  { fill: '#38BDF8', stroke: '#0369A1', name: 'Sky Cyan' },
  { fill: '#F43F5E', stroke: '#9F1239', name: 'Ruby Red' },
  { fill: '#FB923C', stroke: '#9A3412', name: 'Tangerine' },
  { fill: '#A78BFA', stroke: '#5B21B6', name: 'Iris Violet' },
  { fill: '#34D399', stroke: '#065F46', name: 'Emerald' },
];

const BOARD_SIZE = 340;
const CX = 170;
const CY = 170;
const RADIUS = 128;

function getPolygonVertices(n) {
  const verts = [];
  for (let i = 0; i < n; i += 1) {
    // Rotate square nicely to match upright square frame; others start at top vertex
    const offset = n === 4 ? -Math.PI * 0.75 : -Math.PI / 2;
    const angle = offset + (i * 2 * Math.PI) / n;
    verts.push({
      x: CX + RADIUS * Math.cos(angle),
      y: CY + RADIUS * Math.sin(angle),
    });
  }
  return verts;
}

function getTriangleSlots(verts) {
  const slots = [];
  for (let i = 1; i < verts.length - 1; i += 1) {
    const p0 = verts[0];
    const p1 = verts[i];
    const p2 = verts[i + 1];
    slots.push({
      index: i - 1,
      p0,
      p1,
      p2,
      centroid: {
        x: (p0.x + p1.x + p2.x) / 3,
        y: (p0.y + p1.y + p2.y) / 3,
      },
      points: `${p0.x.toFixed(1)},${p0.y.toFixed(1)} ${p1.x.toFixed(1)},${p1.y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`,
      palette: TILE_PALETTE[(i - 1) % TILE_PALETTE.length],
    });
  }
  return slots;
}

export default function PolygonBoard({
  forcedSides = null,
  readOnlySides = null,
  compact = false,
  stacked = false,
  onBoardTiled,
  gradientId,
}) {
  const uid = useId().replace(/:/g, '');
  const resolvedGradientId = gradientId || `metallic-sheet-${uid}`;
  const [selectedSides, setSelectedSides] = useState(readOnlySides || forcedSides || 5);
  const activeSides = readOnlySides || forcedSides || selectedSides;

  const verts = useMemo(() => getPolygonVertices(activeSides), [activeSides]);
  const slots = useMemo(() => getTriangleSlots(verts), [verts]);

  const [placedSlots, setPlacedSlots] = useState(() =>
    readOnlySides ? slots.map((s) => s.index) : []
  );
  const [draggingTile, setDraggingTile] = useState(null); // { slotIndex, clientX, clientY, boardPt }
  const [hoveredSlotIndex, setHoveredSlotIndex] = useState(null);

  const boardSvgRef = useRef(null);

  useEffect(() => {
    if (readOnlySides) {
      setPlacedSlots(slots.map((s) => s.index));
    } else {
      setPlacedSlots([]);
    }
    setDraggingTile(null);
    setHoveredSlotIndex(null);
  }, [activeSides, readOnlySides, slots.length]);

  const polyMeta = POLYGON_CATALOG.find((p) => p.sides === activeSides) || POLYGON_CATALOG[2];
  const requiredTriangles = activeSides - 2;
  const isComplete = placedSlots.length === requiredTriangles;

  const clientToBoard = (clientX, clientY) => {
    const svg = boardSvgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * BOARD_SIZE,
      y: ((clientY - rect.top) / rect.height) * BOARD_SIZE,
      inside:
        clientX >= rect.left - 24 &&
        clientX <= rect.right + 24 &&
        clientY >= rect.top - 24 &&
        clientY <= rect.bottom + 24,
    };
  };

  const snapSlot = useCallback(
    (slotIdx) => {
      setPlacedSlots((prev) => {
        if (prev.includes(slotIdx)) return prev;
        const next = [...prev, slotIdx];
        if (next.length === requiredTriangles) {
          Promise.resolve().then(() =>
            onBoardTiled?.({
              sides: activeSides,
              triangles: requiredTriangles,
              angleSum: requiredTriangles * 180,
              name: polyMeta.name,
            })
          );
        }
        return next;
      });
    },
    [activeSides, requiredTriangles, polyMeta.name, onBoardTiled]
  );

  // Stable refs for window pointer listeners so switching polygon shapes never uses a stale snapSlot closure
  const draggingTileRef = useRef(null);
  const slotsRef = useRef(slots);
  const snapSlotRef = useRef(snapSlot);
  draggingTileRef.current = draggingTile;
  slotsRef.current = slots;
  snapSlotRef.current = snapSlot;

  useEffect(() => {
    const handleMove = (e) => {
      const tile = draggingTileRef.current;
      if (!tile) return;
      const mapped = clientToBoard(e.clientX, e.clientY);
      setDraggingTile((prev) =>
        prev ? { ...prev, clientX: e.clientX, clientY: e.clientY, boardPt: mapped } : null
      );
      if (mapped?.inside) {
        const targetSlot = slotsRef.current[tile.slotIndex];
        if (!targetSlot) return;
        const distToTarget = Math.hypot(mapped.x - targetSlot.centroid.x, mapped.y - targetSlot.centroid.y);
        setHoveredSlotIndex(distToTarget < 95 ? targetSlot.index : null);
      } else {
        setHoveredSlotIndex(null);
      }
    };

    const handleUp = (e) => {
      const tile = draggingTileRef.current;
      if (!tile) return;
      const mapped = clientToBoard(e.clientX, e.clientY);
      const targetSlot = slotsRef.current[tile.slotIndex];
      const distToTarget =
        mapped && targetSlot
          ? Math.hypot(mapped.x - targetSlot.centroid.x, mapped.y - targetSlot.centroid.y)
          : Infinity;
      const distToCenter = mapped ? Math.hypot(mapped.x - CX, mapped.y - CY) : Infinity;
      const movedDistance = Math.hypot(e.clientX - tile.startClientX, e.clientY - tile.startClientY);

      if (
        (mapped?.inside && (distToTarget < 95 || distToCenter < RADIUS * 0.95)) ||
        movedDistance < 6
      ) {
        snapSlotRef.current(tile.slotIndex);
      }

      setDraggingTile(null);
      setHoveredSlotIndex(null);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };
  }, []);

  const handleStartTileDrag = (e, slotIndex) => {
    if (readOnlySides || placedSlots.includes(slotIndex)) return;
    e.preventDefault();
    setDraggingTile({
      slotIndex,
      startClientX: e.clientX,
      startClientY: e.clientY,
      clientX: e.clientX,
      clientY: e.clientY,
      boardPt: clientToBoard(e.clientX, e.clientY),
    });
  };

  const polyPointsAttr = verts.map((v) => `${v.x.toFixed(1)},${v.y.toFixed(1)}`).join(' ');

  return (
    <div
      className={`w-full min-w-0 flex flex-col ${
        compact || stacked
          ? 'items-center gap-3.5'
          : 'md:flex-row items-center justify-center gap-4 lg:gap-6'
      }`}
    >
      {/* Left: Metallic Polygon Frame + Black Electrical Tape Border */}
      <div
        className={`w-full min-w-0 space-y-2.5 flex flex-col items-center shrink-0 ${
          compact ? 'max-w-[220px]' : stacked ? 'max-w-[270px]' : 'md:w-[45%] max-w-[300px]'
        }`}
      >
        {!readOnlySides && !forcedSides && (
          <div className="flex flex-wrap justify-center gap-1.5">
            {POLYGON_CATALOG.map((p) => (
              <button
                key={p.sides}
                type="button"
                onClick={() => setSelectedSides(p.sides)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-black transition-all cursor-pointer ${
                  activeSides === p.sides
                    ? 'bg-gradient-to-b from-[#1D4ED8] to-[#0F2B66] text-[#FEF08A] border-2 border-[#FACC15] shadow-sm scale-[1.03]'
                    : 'parchment-chip'
                }`}
              >
                {p.roomLabel ? `${p.roomLabel}: ${p.name} (${p.sides})` : `${p.name} (${p.sides})`}
              </button>
            ))}
          </div>
        )}

        <div className="relative select-none w-full">
          <svg
            ref={boardSvgRef}
            viewBox={`0 0 ${BOARD_SIZE} ${BOARD_SIZE}`}
            className="w-full h-auto aspect-square touch-none drop-shadow-[0_10px_18px_rgba(15,23,42,0.22)]"
          >
            <defs>
              {/* Metallic sheet steel texture gradient — ID is unique per board instance */}
              <linearGradient id={resolvedGradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E2E8F0" />
                <stop offset="35%" stopColor="#CBD5E1" />
                <stop offset="65%" stopColor="#F1F5F9" />
                <stop offset="100%" stopColor="#94A3B8" />
              </linearGradient>
            </defs>

            {/* Protective Black Electrical Tape Border + Metallic Sheet Base */}
            <polygon
              points={polyPointsAttr}
              fill={`url(#${resolvedGradientId})`}
              stroke="#111827"
              strokeWidth="14"
              strokeLinejoin="round"
            />
            <polygon
              points={polyPointsAttr}
              fill="none"
              stroke="#334155"
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* Dashed diagonal triangulation guides on metallic sheet */}
            {slots.map((slot) => {
              const isPlaced = placedSlots.includes(slot.index);
              const isHover = hoveredSlotIndex === slot.index;
              return (
                <g key={slot.index}>
                  <polygon
                    points={slot.points}
                    fill={isPlaced ? slot.palette.fill : isHover ? slot.palette.fill : 'transparent'}
                    fillOpacity={isPlaced ? 0.88 : isHover ? 0.32 : 0}
                    stroke={isPlaced ? '#0F172A' : '#475569'}
                    strokeWidth={isPlaced ? 2.5 : 1.5}
                    strokeDasharray={isPlaced ? undefined : '5 5'}
                    strokeLinejoin="round"
                    className={isPlaced ? 'animate-snap-pulse' : ''}
                  />

                  {/* Placed Triangle Magnet Center + 180° Badge */}
                  {isPlaced && (
                    <g className="pointer-events-none">
                      <circle cx={slot.centroid.x} cy={slot.centroid.y} r="14" fill="rgba(255,255,255,0.85)" />
                      <text
                        x={slot.centroid.x}
                        y={slot.centroid.y}
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="fill-slate-900 font-black text-[10px]"
                      >
                        180°
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Anchor vertex highlight dot (Vertex V0 where diagonals fan out) */}
            <circle cx={verts[0].x} cy={verts[0].y} r="7" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />
          </svg>
        </div>

        {!readOnlySides && (
          <div className="text-[11px] sm:text-xs font-bold text-[#784719] text-center">
            Drag (or tap) each magnetic triangle tile into the{' '}
            <strong className="text-[#0F2B66]">
              {polyMeta.roomLabel ? `${polyMeta.roomLabel} (${polyMeta.name})` : polyMeta.name}
            </strong>{' '}
            frame.
          </div>
        )}
      </div>

      {/* Right: Magnetic Triangle Tray & Live Angle Sum Theorem Builder */}
      {!readOnlySides && (
        <div className={`w-full min-w-0 space-y-3 ${stacked ? '' : 'md:flex-1 max-w-md'}`}>
          {/* Magnetic Triangle Tray */}
          <div className="parchment-inset rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-[#8B5A2B]">
                Magnetic Triangle Tray ({requiredTriangles - placedSlots.length} left)
              </span>
              <button
                type="button"
                onClick={() => setPlacedSlots([])}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold text-[#78350F] hover:bg-amber-200/60 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Tiles</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2.5 min-h-[68px] items-center">
              {slots.map((slot) => {
                const isUsed = placedSlots.includes(slot.index);
                // Normalize triangle bounds to fit cleanly inside a 64x64 tray tile SVG
                const minX = Math.min(slot.p0.x, slot.p1.x, slot.p2.x);
                const maxX = Math.max(slot.p0.x, slot.p1.x, slot.p2.x);
                const minY = Math.min(slot.p0.y, slot.p1.y, slot.p2.y);
                const maxY = Math.max(slot.p0.y, slot.p1.y, slot.p2.y);
                const w = Math.max(1, maxX - minX);
                const h = Math.max(1, maxY - minY);
                const scale = Math.min(44 / w, 44 / h);
                const mapPt = (p) =>
                  `${((p.x - minX) * scale + (60 - w * scale) / 2).toFixed(1)},${((p.y - minY) * scale + (60 - h * scale) / 2).toFixed(1)}`;

                return (
                  <button
                    key={slot.index}
                    type="button"
                    disabled={isUsed}
                    onPointerDown={(e) => handleStartTileDrag(e, slot.index)}
                    className={`w-15 h-15 rounded-2xl border-2 flex items-center justify-center transition-all smooth-expo touch-none ${
                      isUsed
                        ? 'bg-[#EFE3C4]/60 border-[#D9C08B] opacity-35 cursor-default'
                        : 'bg-[#FFFDF8] border-[#C9A263] hover:border-[#1D4ED8] hover:scale-105 shadow-xs cursor-grab active:cursor-grabbing'
                    }`}
                    title={isUsed ? 'Placed on board' : `Drag Triangle #${slot.index + 1}`}
                  >
                    <svg width="60" height="60" viewBox="0 0 60 60">
                      <polygon
                        points={`${mapPt(slot.p0)} ${mapPt(slot.p1)} ${mapPt(slot.p2)}`}
                        fill={slot.palette.fill}
                        stroke={slot.palette.stroke}
                        strokeWidth="2.2"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Interior Angle Sum Theorem Readout */}
          <div className="space-y-2.5">
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="parchment-inset rounded-2xl p-2.5">
                <div className="text-[10px] font-black uppercase tracking-wider text-[#8B5A2B]">Sides (n)</div>
                <div className="text-2xl font-black text-[#0F2B66] tabular-nums">{activeSides}</div>
              </div>
              <div className="parchment-inset rounded-2xl p-2.5">
                <div className="text-[10px] font-black uppercase tracking-wider text-[#8B5A2B]">Triangles</div>
                <div className="text-2xl font-black text-[#1D4ED8] tabular-nums">
                  {placedSlots.length} / {requiredTriangles}
                </div>
              </div>
              <div className="parchment-inset rounded-2xl p-2.5">
                <div className="text-[10px] font-black uppercase tracking-wider text-[#8B5A2B]">Active Sum</div>
                <div className="text-2xl font-black text-emerald-700 tabular-nums">
                  {placedSlots.length * 180}°
                </div>
              </div>
            </div>

            {/* Live Formula Builder */}
            <div
              className={`rounded-2xl p-3.5 transition-all smooth-expo border-2 ${
                isComplete
                  ? 'bg-gradient-to-b from-[#ECFDF5] to-[#D1FAE5] border-emerald-500 text-emerald-950 shadow-sm'
                  : 'bg-gradient-to-b from-[#0F2B66] to-[#172554] text-white border-[#C59B5F] shadow-md'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span
                  className={`text-[10px] font-black uppercase tracking-wider ${
                    isComplete ? 'text-emerald-800' : 'text-[#FDE047]'
                  }`}
                >
                  Interior Angle Sum Theorem
                </span>
                {isComplete && (
                  <span className="inline-flex items-center gap-1 text-xs font-black text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Proven!</span>
                  </span>
                )}
              </div>

              <div className="text-sm sm:text-base font-black tabular-nums flex flex-wrap items-center gap-1.5">
                <span>({activeSides} − 2) × 180°</span>
                <span>=</span>
                <span className={isComplete ? 'text-emerald-700' : 'text-sky-300'}>
                  {placedSlots.length} {placedSlots.length === 1 ? 'triangle' : 'triangles'} × 180°
                </span>
                <span>=</span>
                <span className={isComplete ? 'text-emerald-700 text-lg' : 'text-[#FEF08A]'}>
                  {isComplete ? `${requiredTriangles * 180}°` : `${placedSlots.length * 180}° so far`}
                </span>
              </div>

              {isComplete && (
                <p className="text-xs font-bold text-emerald-800 mt-1.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    Every {polyMeta.name} splits into {requiredTriangles} non-overlapping triangles, totaling {requiredTriangles * 180}°!
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Floating Full-Scale Dragged Triangle Overlay */}
      {draggingTile && (() => {
        const slot = slots[draggingTile.slotIndex];
        const minX = Math.min(slot.p0.x, slot.p1.x, slot.p2.x);
        const minY = Math.min(slot.p0.y, slot.p1.y, slot.p2.y);
        const maxX = Math.max(slot.p0.x, slot.p1.x, slot.p2.x);
        const maxY = Math.max(slot.p0.y, slot.p1.y, slot.p2.y);
        const w = maxX - minX + 16;
        const h = maxY - minY + 16;
        const pts = [slot.p0, slot.p1, slot.p2]
          .map((p) => `${(p.x - minX + 8).toFixed(1)},${(p.y - minY + 8).toFixed(1)}`)
          .join(' ');
        return (
          <div
            className="fixed pointer-events-none z-50 drop-shadow-xl opacity-90"
            style={{
              left: draggingTile.clientX - w / 2,
              top: draggingTile.clientY - h / 2,
              width: w,
              height: h,
            }}
          >
            <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
              <polygon
                points={pts}
                fill={slot.palette.fill}
                stroke={slot.palette.stroke}
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        );
      })()}
    </div>
  );
}
