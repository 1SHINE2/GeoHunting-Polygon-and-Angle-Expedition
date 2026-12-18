import React, { useId, useMemo, useRef, useState, useCallback, useEffect } from 'react';
import { CheckCircle2, Plus, RotateCcw, Sparkles, Trash2 } from 'lucide-react';
import { POLYGON_CATALOG } from '../../data/curriculum';

const CANVAS_W = 540;
const CANVAS_H = 380;
const SNAP_RADIUS = 24;
const MAX_STICKS = 8; // Polygon catalog goes up to 8 (Octagon)

function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function clampPoint(p) {
  return {
    x: Math.max(24, Math.min(CANVAS_W - 24, p.x)),
    y: Math.max(24, Math.min(CANVAS_H - 24, p.y)),
  };
}

// Detects whether the current set of sticks forms one clean closed simple polygon (3..8 sides)
export function analyzeSticksPolygon(sticks) {
  if (sticks.length < 3) {
    return {
      isClosed: false,
      sides: sticks.length,
      orderedVertices: [],
      statusText:
        sticks.length === 0
          ? 'Drag or add yellow Poly-Sticks to start building.'
          : 'Keep connecting sticks end-to-end to close the shape.',
    };
  }

  // Group endpoints within 14px into vertices (order-independent centroid merge)
  const vertices = [];
  const findOrCreateVertex = (pt) => {
    for (let i = 0; i < vertices.length; i += 1) {
      if (dist(vertices[i], pt) <= 14) {
        // Update centroid so the merge point is order-independent
        vertices[i] = {
          x: (vertices[i].x + pt.x) / 2,
          y: (vertices[i].y + pt.y) / 2,
        };
        return i;
      }
    }
    vertices.push({ x: pt.x, y: pt.y });
    return vertices.length - 1;
  };

  const adj = new Map();

  sticks.forEach((s) => {
    const u = findOrCreateVertex(s.a);
    const v = findOrCreateVertex(s.b);
    if (u === v) return; // degenerate zero-length stick
    if (!adj.has(u)) adj.set(u, []);
    if (!adj.has(v)) adj.set(v, []);
    adj.get(u).push(v);
    adj.get(v).push(u);
  });

  const activeNodes = Array.from(adj.keys());

  // Every vertex must have degree exactly 2 and total nodes must equal stick count
  if (activeNodes.length !== sticks.length) {
    return {
      isClosed: false,
      sides: sticks.length,
      orderedVertices: [],
      statusText: `Snap the open black magnetic ends together (${activeNodes.length} corners, ${sticks.length} sticks).`,
    };
  }

  const allDeg2 = activeNodes.every((n) => (adj.get(n)?.length || 0) === 2);
  if (!allDeg2) {
    return {
      isClosed: false,
      sides: sticks.length,
      orderedVertices: [],
      statusText: 'Some magnetic ends are still open or branched — connect each corner to exactly 2 sticks.',
    };
  }

  // Traverse cycle
  const visited = new Set();
  const orderedVertices = [];
  let prev = -1;
  let curr = activeNodes[0];

  while (!visited.has(curr)) {
    visited.add(curr);
    orderedVertices.push(vertices[curr]);
    const neighbors = adj.get(curr);
    const next = neighbors[0] === prev ? neighbors[1] : neighbors[0];
    prev = curr;
    curr = next;
  }

  if (visited.size !== activeNodes.length) {
    return {
      isClosed: false,
      sides: sticks.length,
      orderedVertices: [],
      statusText: 'Combine separate loops into one single closed polygon.',
    };
  }

  // Basic convexity/self-intersection check using cross-product sign consistency
  const n = orderedVertices.length;
  let signSum = 0;
  for (let i = 0; i < n; i += 1) {
    const a = orderedVertices[i];
    const b = orderedVertices[(i + 1) % n];
    const c = orderedVertices[(i + 2) % n];
    const cross = (b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x);
    signSum += cross > 0 ? 1 : cross < 0 ? -1 : 0;
  }
  // If all cross-products are not the same sign, shape is non-convex (self-intersecting)
  // Allow concave polygons but flag crossed/star shapes where |signSum| < n/2
  if (Math.abs(signSum) < Math.floor(n / 2)) {
    return {
      isClosed: false,
      sides: sticks.length,
      orderedVertices,
      statusText: 'The shape appears self-intersecting. Rearrange sticks so edges do not cross each other.',
    };
  }

  return {
    isClosed: true,
    sides: sticks.length,
    orderedVertices,
    statusText: `Closed ${sticks.length}-sided polygon formed! Now name it using the Greek prefix chart.`,
  };
}

function buildRegularPolygonSticks(n) {
  const cx = CANVAS_W / 2;
  const cy = CANVAS_H / 2;
  const r = n >= 7 ? 128 : 118;
  const pts = [];
  for (let i = 0; i < n; i += 1) {
    const theta = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    pts.push({ x: cx + r * Math.cos(theta), y: cy + r * Math.sin(theta) });
  }
  return pts.map((p, idx) => ({
    id: `preset-${n}-${idx}`,
    a: p,
    b: pts[(idx + 1) % n],
  }));
}

export default function PolySticks({
  readOnlySides = null,
  onPolygonNamed,
  compact = false,
  showReferenceChart = true,
}) {
  const uid = useId().replace(/:/g, '');
  const gridPatternId = `polystick-grid-${uid}`;
  const svgRef = useRef(null);
  const snapTimerRef = useRef(null);
  const [sticks, setSticks] = useState(() =>
    readOnlySides ? buildRegularPolygonSticks(readOnlySides) : buildRegularPolygonSticks(3).slice(0, 2)
  );
  const [dragState, setDragState] = useState(null);
  const [selectedPrefix, setSelectedPrefix] = useState(null);
  const [nameFeedback, setNameFeedback] = useState(null);
  const [justSnappedId, setJustSnappedId] = useState(null);

  // Cleanup snap timer on unmount
  useEffect(() => {
    return () => {
      if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
    };
  }, []);

  const displayedSticks = useMemo(
    () => (readOnlySides ? buildRegularPolygonSticks(readOnlySides) : sticks),
    [readOnlySides, sticks]
  );

  const analysis = useMemo(() => analyzeSticksPolygon(displayedSticks), [displayedSticks]);

  // Use SVG matrix transform for accurate pointer coords regardless of aspect-ratio letterboxing
  const toCanvasCoords = useCallback((clientX, clientY) => {
    const svg = svgRef.current;
    if (!svg) return { x: CANVAS_W / 2, y: CANVAS_H / 2 };
    const ctm = svg.getScreenCTM();
    if (ctm) {
      const pt = svg.createSVGPoint();
      pt.x = clientX;
      pt.y = clientY;
      const t = pt.matrixTransform(ctm.inverse());
      return clampPoint({ x: t.x, y: t.y });
    }
    // Fallback for hidden/zero-size SVG
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return { x: CANVAS_W / 2, y: CANVAS_H / 2 };
    return clampPoint({
      x: ((clientX - rect.left) / rect.width) * CANVAS_W,
      y: ((clientY - rect.top) / rect.height) * CANVAS_H,
    });
  }, []);

  // Find nearest endpoint on OTHER sticks within SNAP_RADIUS — reads from prev inside setState
  const findSnapTargetInPrev = useCallback((pt, excludeStickId, prevSticks) => {
    let best = null;
    let bestDist = SNAP_RADIUS;
    prevSticks.forEach((s) => {
      if (s.id === excludeStickId) return;
      [s.a, s.b].forEach((ep) => {
        const d = dist(pt, ep);
        if (d < bestDist) {
          bestDist = d;
          best = { x: ep.x, y: ep.y };
        }
      });
    });
    return best;
  }, []);

  const triggerSnapEffect = useCallback((stickId) => {
    setJustSnappedId(stickId);
    if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
    snapTimerRef.current = setTimeout(() => setJustSnappedId(null), 300);
  }, []);

  const addStick = () => {
    if (readOnlySides || sticks.length >= MAX_STICKS) return;

    let newA = { x: 110 + (sticks.length % 4) * 38, y: 290 - (sticks.length % 2) * 35 };
    let newB = { x: newA.x + 110, y: newA.y };

    // Look for an endpoint with degree 1 to spawn nicely nearby
    const endpoints = [];
    sticks.forEach((s) => { endpoints.push(s.a, s.b); });
    const openEnd = endpoints.find(
      (ep) => endpoints.filter((other) => dist(ep, other) <= 14).length === 1
    );
    if (openEnd) {
      newA = { x: openEnd.x, y: openEnd.y };
      const angle = (sticks.length * 0.9) % (Math.PI * 2);
      newB = clampPoint({ x: newA.x + Math.cos(angle) * 100, y: newA.y + Math.sin(angle) * 100 });
    }

    const id = `stick-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setSticks((prev) => [...prev, { id, a: newA, b: newB }]);
    setSelectedPrefix(null);
    setNameFeedback(null);
  };

  const removeLastStick = () => {
    if (readOnlySides || sticks.length === 0) return;
    setSticks((prev) => prev.slice(0, -1));
    setSelectedPrefix(null);
    setNameFeedback(null);
  };

  const handlePointerDownStick = (e, stick, mode) => {
    if (readOnlySides) return;
    e.stopPropagation();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events
    }
    const pt = toCanvasCoords(e.clientX, e.clientY);
    setDragState({
      stickId: stick.id,
      mode,
      startPt: pt,
      origA: { ...stick.a },
      origB: { ...stick.b },
    });
  };

  const handlePointerMove = (e) => {
    if (!dragState || readOnlySides) return;
    const pt = toCanvasCoords(e.clientX, e.clientY);

    setSticks((prev) => {
      const snapped = { did: false };
      const nextSticks = prev.map((s) => {
        if (s.id !== dragState.stickId) return s;

        if (dragState.mode === 'a' || dragState.mode === 'b') {
          const anchor = dragState.mode === 'a' ? s.b : s.a;
          const snapTarget = findSnapTargetInPrev(pt, s.id, prev);
          const nextPt = snapTarget || pt;
          if (dist(nextPt, anchor) < 35) return s; // prevent collapse
          if (snapTarget) snapped.did = true;
          return dragState.mode === 'a' ? { ...s, a: nextPt } : { ...s, b: nextPt };
        }

        // Body drag: translate whole stick keeping relative shape, then check snaps
        const dx = pt.x - dragState.startPt.x;
        const dy = pt.y - dragState.startPt.y;
        const rawA = { x: dragState.origA.x + dx, y: dragState.origA.y + dy };
        const rawB = { x: dragState.origB.x + dx, y: dragState.origB.y + dy };

        // Clamp translation so both endpoints stay in bounds together (preserve length)
        const clampDx = Math.max(24 - rawA.x, Math.max(24 - rawB.x, Math.min(CANVAS_W - 24 - rawA.x, Math.min(CANVAS_W - 24 - rawB.x, 0))));
        const clampDy = Math.max(24 - rawA.y, Math.max(24 - rawB.y, Math.min(CANVAS_H - 24 - rawA.y, Math.min(CANVAS_H - 24 - rawB.y, 0))));
        let nextA = { x: rawA.x + clampDx, y: rawA.y + clampDy };
        let nextB = { x: rawB.x + clampDx, y: rawB.y + clampDy };

        const snapA = findSnapTargetInPrev(nextA, s.id, prev);
        if (snapA) {
          const shiftX = snapA.x - nextA.x;
          const shiftY = snapA.y - nextA.y;
          nextA = snapA;
          nextB = clampPoint({ x: nextB.x + shiftX, y: nextB.y + shiftY });
          snapped.did = true;
        } else {
          const snapB = findSnapTargetInPrev(nextB, s.id, prev);
          if (snapB) {
            const shiftX = snapB.x - nextB.x;
            const shiftY = snapB.y - nextB.y;
            nextB = snapB;
            nextA = clampPoint({ x: nextA.x + shiftX, y: nextA.y + shiftY });
            snapped.did = true;
          }
        }

        return { ...s, a: nextA, b: nextB };
      });

      if (snapped.did) {
        // Trigger snap effect outside setState via microtask to avoid nested state update
        const id = dragState.stickId;
        Promise.resolve().then(() => triggerSnapEffect(id));
      }

      return nextSticks;
    });
  };

  const handlePointerUp = () => {
    setDragState(null);
  };

  const handleSelectPrefix = (item) => {
    setSelectedPrefix(item.prefix);
    if (!analysis.isClosed) {
      setNameFeedback({
        ok: false,
        message: 'First snap your yellow Poly-Sticks into a completely closed polygon!',
      });
      return;
    }
    if (item.sides === analysis.sides) {
      setNameFeedback({
        ok: true,
        message: `Exact match! ${item.sides} sides = ${item.prefix} (${item.name})!`,
      });
      onPolygonNamed?.({ sides: analysis.sides, prefix: item.prefix, name: item.name });
    } else {
      setNameFeedback({
        ok: false,
        message: `Your closed shape has ${analysis.sides} sides, while "${item.prefix}" means ${item.sides} sides. Recount your sticks!`,
      });
    }
  };

  const polygonPointsAttr = analysis.isClosed
    ? analysis.orderedVertices.map((v) => `${v.x.toFixed(1)},${v.y.toFixed(1)}`).join(' ')
    : '';

  return (
    <div
      className={`w-full min-w-0 ${
        compact || readOnlySides || !showReferenceChart
          ? 'flex flex-col items-center gap-3'
          : 'grid grid-cols-1 xl:grid-cols-12 gap-4 items-start'
      }`}
    >
      {/* Left/Main Interactive Poly-Stick Building Canvas */}
      <div
        className={`w-full min-w-0 space-y-2.5 ${
          compact || readOnlySides || !showReferenceChart ? 'max-w-[540px]' : 'xl:col-span-7'
        }`}
      >
        {!readOnlySides && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={addStick}
                disabled={sticks.length >= MAX_STICKS}
                className="adventure-pill pill-gold inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full font-black text-xs sm:text-sm cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
              >
                <Plus className="w-4 h-4" strokeWidth={3} />
                <span>Add Poly-Stick</span>
              </button>
              <button
                type="button"
                onClick={removeLastStick}
                disabled={sticks.length === 0}
                className="parchment-chip inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold disabled:opacity-40 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5 text-rose-700" />
                <span>Remove</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSticks([]);
                  setSelectedPrefix(null);
                  setNameFeedback(null);
                }}
                className="parchment-chip inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-extrabold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#8B5A2B]" />
                <span>Clear</span>
              </button>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-b from-[#1D4ED8] to-[#0F2B66] border-2 border-[#FACC15] text-[#FEF08A] text-xs font-black tabular-nums shadow-sm">
              <span>Sticks:</span>
              <span className="text-sm text-white">{sticks.length}</span>
              <span className="text-sky-200/80">/ {MAX_STICKS}</span>
            </div>
          </div>
        )}

        {/* Magnetic Building Stage */}
        <div className="relative rounded-2xl overflow-hidden border-[2.5px] border-[#8B5A2B] bg-[#FFFDF6] shadow-[inset_0_2px_6px_rgba(120,53,15,0.1),0_6px_14px_rgba(69,26,3,0.14)]">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
            preserveAspectRatio="xMidYMid meet"
            className={`w-full ${compact ? 'h-52' : 'h-[290px] sm:h-[330px]'} touch-none select-none`}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            <defs>
              <pattern id={gridPatternId} width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E8D8B5" strokeWidth="0.9" />
              </pattern>
            </defs>
            <rect width={CANVAS_W} height={CANVAS_H} fill={`url(#${gridPatternId})`} />

            {/* Filled closed polygon highlight */}
            {analysis.isClosed && (
              <polygon
                points={polygonPointsAttr}
                fill="#FACC15"
                fillOpacity="0.24"
                stroke="#EAB308"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
            )}

            {/* Yellow Poly-Sticks with Black Magnetic Circular End-Caps */}
            {displayedSticks.map((stick) => {
              const isSnapping = justSnappedId === stick.id;
              return (
                <g key={stick.id}>
                  {/* Stick body shadow */}
                  <line
                    x1={stick.a.x} y1={stick.a.y + 2}
                    x2={stick.b.x} y2={stick.b.y + 2}
                    stroke="rgba(15,23,42,0.16)" strokeWidth="14" strokeLinecap="round"
                  />
                  {/* Yellow craft stick body */}
                  <line
                    x1={stick.a.x} y1={stick.a.y}
                    x2={stick.b.x} y2={stick.b.y}
                    stroke="#FACC15" strokeWidth="12" strokeLinecap="round"
                    className={readOnlySides ? '' : 'cursor-grab active:cursor-grabbing'}
                    onPointerDown={(e) => handlePointerDownStick(e, stick, 'body')}
                  />
                  {/* Wood-grain accent */}
                  <line
                    x1={stick.a.x} y1={stick.a.y}
                    x2={stick.b.x} y2={stick.b.y}
                    stroke="#CA8A04" strokeWidth="2" strokeLinecap="round"
                    strokeDasharray="8 6" opacity="0.45"
                    className="pointer-events-none"
                  />

                  {/* Black Magnetic End-Cap A */}
                  <g
                    className={readOnlySides ? '' : 'cursor-pointer'}
                    onPointerDown={(e) => handlePointerDownStick(e, stick, 'a')}
                  >
                    {isSnapping && <circle cx={stick.a.x} cy={stick.a.y} r="16" fill="#22C55E" fillOpacity="0.35" />}
                    <circle cx={stick.a.x} cy={stick.a.y} r="9" fill="#0F172A" stroke="#F8FAFC" strokeWidth="1.5" />
                    <circle cx={stick.a.x} cy={stick.a.y} r="3" fill="#CBD5E1" />
                  </g>

                  {/* Black Magnetic End-Cap B */}
                  <g
                    className={readOnlySides ? '' : 'cursor-pointer'}
                    onPointerDown={(e) => handlePointerDownStick(e, stick, 'b')}
                  >
                    {isSnapping && <circle cx={stick.b.x} cy={stick.b.y} r="16" fill="#22C55E" fillOpacity="0.35" />}
                    <circle cx={stick.b.x} cy={stick.b.y} r="9" fill="#0F172A" stroke="#F8FAFC" strokeWidth="1.5" />
                    <circle cx={stick.b.x} cy={stick.b.y} r="3" fill="#CBD5E1" />
                  </g>
                </g>
              );
            })}
          </svg>

          {!readOnlySides && (
            <div className="px-4 py-2 bg-gradient-to-r from-[#0F2B66] to-[#1E3A8A] text-xs font-bold text-[#FFFDF5] flex items-center justify-between gap-2 border-t-2 border-[#C59B5F]">
              <span>{analysis.statusText}</span>
              {analysis.isClosed && (
                <span className="inline-flex items-center gap-1 text-[#FEF08A] font-black shrink-0">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{analysis.sides} Sides Closed!</span>
                </span>
              )}
            </div>
          )}
        </div>

        {!readOnlySides && (
          <p className="text-[11px] sm:text-xs font-semibold text-[#784719]">
            <strong className="text-[#451A03]">Tip:</strong> Drag stick bodies to move, or drag any black magnetic end-cap to stretch &amp; snap corners together.
          </p>
        )}
      </div>

      {/* Right Column: Storybook Navy & Antique Gold "Poly-Stick: Build • Count • Name" Chart */}
      {!readOnlySides && showReferenceChart && (
        <div className="w-full xl:col-span-5 min-w-0 rounded-2xl bg-gradient-to-b from-[#1E1610] via-[#2A1D12] to-[#1A120B] text-amber-200 p-3.5 sm:p-4 shadow-[0_10px_24px_rgba(45,24,6,0.3)] border-[2.5px] border-[#C59B5F] space-y-3">
          <div className="text-center space-y-1">
            <div className="text-xl font-black tracking-tight text-[#FDE047]">Poly-Stick</div>
            <div className="inline-block px-3.5 py-0.5 rounded-full bg-gradient-to-r from-[#991B1B] to-[#B91C1C] border border-[#FBBF24]/50 text-[#FEF3C7] text-[10px] font-black tracking-widest uppercase">
              Build • Count • Name
            </div>
          </div>

          <div className="rounded-xl bg-[#F4E1AA] text-[#451A03] border border-[#B48246] px-3 py-1.5 text-[11px] font-bold flex items-center justify-between gap-2">
            <span><strong>1.</strong> Connect</span>
            <span><strong>2.</strong> Count</span>
            <span><strong>3.</strong> Pick Prefix</span>
          </div>

          {/* 6 Interactive Greek Root Cards (Tri..Octa) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-2 gap-2">
            {POLYGON_CATALOG.map((item) => {
              const isSelected = selectedPrefix === item.prefix;
              const isMatched = analysis.isClosed && analysis.sides === item.sides && isSelected;
              const pts = Array.from({ length: item.sides }, (_, i) => {
                const th = -Math.PI / 2 + (i * 2 * Math.PI) / item.sides;
                return `${24 + 16 * Math.cos(th)},${24 + 16 * Math.sin(th)}`;
              }).join(' ');

              return (
                <button
                  key={item.prefix}
                  type="button"
                  onClick={() => handleSelectPrefix(item)}
                  className={`rounded-xl p-2 text-left transition-all smooth-expo cursor-pointer flex items-center gap-2 border-2 ${
                    isMatched
                      ? 'bg-emerald-400 text-slate-950 border-white scale-[1.02] shadow-md'
                      : isSelected
                      ? 'bg-rose-400 text-slate-950 border-rose-200'
                      : 'bg-gradient-to-b from-[#FDE68A] to-[#E5B84B] hover:from-[#FEF08A] hover:to-[#FACC15] border-[#B47A2A] text-[#451A03]'
                  }`}
                >
                  <svg width="38" height="38" viewBox="0 0 48 48" className="shrink-0">
                    <polygon
                      points={pts}
                      fill="#B45309"
                      fillOpacity="0.28"
                      stroke="#451A03"
                      strokeWidth="2.8"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div className="min-w-0">
                    <div className="text-sm font-black leading-tight">{item.prefix}-</div>
                    <div className="text-[11px] font-extrabold opacity-85">{item.sides} sides</div>
                    <div className="text-[10px] font-bold opacity-75 truncate">{item.name}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {nameFeedback && (
            <div
              className={`rounded-xl px-3 py-2 text-xs font-bold flex items-start gap-2 animate-pop-in ${
                nameFeedback.ok
                  ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/50'
                  : 'bg-rose-500/20 text-rose-200 border border-rose-400/50'
              }`}
            >
              {nameFeedback.ok && <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />}
              <span>{nameFeedback.message}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
