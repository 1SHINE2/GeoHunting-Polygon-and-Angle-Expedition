import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  GraduationCap,
  KeyRound,
  Maximize2,
  Minimize2,
  UserCheck,
  X,
} from 'lucide-react';
import titleBackdropUrl from '../assets/title-backdrop.jpg';
import badgePlateUrl from '../assets/badge-plate.png';
import ucLogoUrl from '../assets/uc-logo.jpg';
import titleLogoUrl from '../assets/title-logo.png';
import btnBlueUrl from '../assets/btn-blue.png';
import btnGreenUrl from '../assets/btn-green.png';
import btnPurpleUrl from '../assets/btn-purple.png';
import btnOrangeUrl from '../assets/btn-orange.png';

// Solid filled vector icons matching the crisp storybook style of Inspo Image 4
function SolidGradCapIcon({ className, style }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} style={style} aria-hidden="true">
      <path d="M16 5L2 12l14 7 11.5-5.75V21h2.5V12L16 5z" />
      <path d="M7.5 16.5V22c0 2.5 3.8 4.5 8.5 4.5s8.5-2 8.5-4.5v-5.5L16 20.8l-8.5-4.3z" />
    </svg>
  );
}

function SolidTwoUsersIcon({ className, style }) {
  return (
    <svg viewBox="0 0 34 32" fill="currentColor" className={className} style={style} aria-hidden="true">
      <circle cx="12.5" cy="9.5" r="4.8" />
      <path d="M4 25.5c0-4.4 3.8-7.5 8.5-7.5s8.5 3.1 8.5 7.5v1.5H4v-1.5z" />
      <circle cx="24" cy="11.5" r="3.6" />
      <path d="M22.2 18.6c4.2.5 7.3 3.1 7.3 6.9V27h-6.6v-1.5c0-2.7-.9-5-2.4-6.7.5-.1 1.1-.2 1.7-.2z" />
    </svg>
  );
}

function SolidPlayIcon({ className, style }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style} aria-hidden="true">
      <path d="M7 5.2v13.6c0 .9 1 1.4 1.8.9l10.6-6.8c.7-.4.7-1.4 0-1.8L8.8 4.3C8 3.8 7 4.3 7 5.2z" />
    </svg>
  );
}

function SolidChevronIcon({ className, style }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" className={className} style={style} aria-hidden="true">
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

export default function RoleGateway({ classes, onStudentLogin, onTeacherEnter }) {
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [fullName, setFullName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [classCode, setClassCode] = useState('');
  const [error, setError] = useState('');

  // Auto-hiding Fullscreen HUD + Shortcut Key ('F')
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showFsPill, setShowFsPill] = useState(true);
  const hideTimerRef = useRef(null);

  const defaultClassCode = classes[0]?.code || 'GEO-7A-2026';

  const scheduleHideFsPill = (delay = 3200) => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => setShowFsPill(false), delay);
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if blocked by browser policy
    }
  };

  useEffect(() => {
    scheduleHideFsPill(3500);

    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
      setShowFsPill(true);
      scheduleHideFsPill(2500);
    };

    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.key === 'f' || e.key === 'F') {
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
  }, []);

  const handleOpenStudentModal = () => {
    setError('');
    setShowStudentModal(true);
  };

  const handleQuickDemoStudent = () => {
    setError('');
    try {
      onStudentLogin({
        fullName: 'Alex Rivera',
        studentId: '2026-0709',
        classCode: defaultClassCode,
      });
    } catch (err) {
      setFullName('Alex Rivera');
      setStudentId('2026-0709');
      setClassCode(defaultClassCode);
      setError(err.message || 'Unable to log in Demo Student.');
      setShowStudentModal(true);
    }
  };

  const handleFillDemoInModal = () => {
    setFullName('Alex Rivera');
    setStudentId('2026-0709');
    setClassCode(defaultClassCode);
    setError('');
  };

  const handleSubmitStudent = (e) => {
    e.preventDefault();
    setError('');
    try {
      onStudentLogin({ fullName, studentId, classCode });
    } catch (err) {
      setError(err.message || 'Unable to verify student credentials.');
    }
  };

  return (
    <div
      className="relative w-screen h-screen overflow-hidden select-none bg-[#0f4c97]"
      style={{ containerType: 'inline-size' }}
    >
      {/* Layer 0: Full-Viewport Seamless Cover Backdrop (UCLM Campus) */}
      <img
        src={titleBackdropUrl}
        alt="GeoHunting University of Cebu Lapu-Lapu and Mandaue Expedition"
        className="absolute inset-0 w-full h-full object-cover object-[center_36%] pointer-events-none"
        draggable={false}
      />

      {/* Top-Right Cursor Hot-Zone for Auto-Hiding Fullscreen Shortcut Pill ('F') */}
      <div
        className="absolute top-0 right-0 z-30 w-52 h-24 flex items-start justify-end p-4"
        onMouseEnter={() => {
          if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
          setShowFsPill(true);
        }}
        onMouseLeave={() => scheduleHideFsPill(1800)}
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

      {/* ELEMENT 1: Top-Left Curriculum Badge (Compact, Crisp Typography Properly Aligned Past Medallion) */}
      <div
        className="absolute z-20 animate-badge-in"
        style={{ left: '1.6%', top: '2.4%', width: 'clamp(250px, 27.5vw, 410px)' }}
      >
        <div className="relative w-full" style={{ containerType: 'inline-size' }}>
          <img
            src={badgePlateUrl}
            alt="Grade 7 Mathematics Curriculum Badge"
            className="w-full h-auto block drop-shadow-lg pointer-events-none"
            draggable={false}
          />
          {/* University of Cebu Circular Seal cleanly registered inside the golden medallion ring */}
          <div
            className="absolute rounded-full bg-white overflow-hidden flex items-center justify-center shadow-[inset_0_0_6px_rgba(15,23,42,0.18)] pointer-events-none"
            style={{
              left: '17.4%',
              top: '50%',
              width: '25.8%',
              aspectRatio: '1 / 1',
              transform: 'translate(-50%, -50%)',
            }}
          >
            <img
              src={ucLogoUrl}
              alt="University of Cebu Logo"
              className="w-full h-full object-contain scale-[1.06]"
              draggable={false}
            />
          </div>
          {/* Crisp Text Layered Cleanly Inside the Navy Banner (to the right of the circular medallion) */}
          <div
            className="absolute flex flex-col justify-center"
            style={{ left: '35.2%', top: '11.5%', right: '7%', height: '47%' }}
          >
            <div
              className="font-extrabold text-white tracking-tight leading-[1.1] drop-shadow-sm whitespace-nowrap"
              style={{ fontSize: '4.9cqw' }}
            >
              Grade 7 • Mathematics
            </div>
            <div
              className="font-medium text-sky-100 leading-[1.15] whitespace-nowrap"
              style={{ fontSize: '3.55cqw' }}
            >
              Measurement and Geometry
            </div>
          </div>

          {/* Crisp Text Centered Inside the Golden Pill Bar */}
          <div
            className="absolute flex items-center justify-center"
            style={{ left: '34.8%', top: '61.5%', width: '39.5%', height: '24%' }}
          >
            <span
              className="font-bold text-[#1f1a06] tracking-tight leading-none whitespace-nowrap"
              style={{ fontSize: '3.2cqw' }}
            >
              Quarter 1 • Competency 06
            </span>
          </div>
        </div>
      </div>

      {/* ELEMENT 2: Center Title Logo Image (Static, Faithful to Inspo, Zero Compass/Float Animation) */}
      <div
        className="absolute z-20 flex flex-col items-center text-center"
        style={{
          left: '50%',
          top: 'clamp(72px, 16.5vh, 175px)',
          width: 'clamp(310px, 46vw, 720px)',
          transform: 'translateX(-50%)',
        }}
      >
        <img
          src={titleLogoUrl}
          alt="GeoHunting: Polygon & Angle Expedition"
          className="w-full h-auto block drop-shadow-[0_10px_18px_rgba(7,26,64,0.38)] pointer-events-none"
          draggable={false}
        />
        <p
          className="font-extrabold italic text-[#0f172a] leading-snug mt-1.5"
          style={{
            fontSize: 'clamp(13px, 1.35vw, 21px)',
            maxWidth: '460px',
            textShadow:
              '0 0 10px rgba(255,255,255,0.98), 0 0 5px rgba(255,255,255,0.96), 0 1px 2px rgba(255,255,255,0.95)',
          }}
        >
          Chart your route to the UCLM Student Lounge by mastering the tools of geometry!
        </p>
      </div>

      {/* ELEMENT 3: 4 Aesthetic Glossy Pill Buttons Using Extracted Plates + Properly Sized Solid Icons */}
      <div
        className="absolute z-20 flex flex-col items-center gap-2.5 sm:gap-3"
        style={{
          left: '50%',
          bottom: 'clamp(18px, 5vh, 52px)',
          width: 'clamp(310px, 41vw, 590px)',
          transform: 'translateX(-50%)',
        }}
      >
        {/* Row 1: Student Explorer & Teacher / Admin */}
        <div className="grid grid-cols-2 w-full gap-3 sm:gap-4">
          {/* Student Explorer */}
          <button
            type="button"
            onClick={handleOpenStudentModal}
            className="sprite-btn relative w-full cursor-pointer focus:outline-none"
            style={{ containerType: 'inline-size' }}
          >
            <img
              src={btnBlueUrl}
              alt=""
              className="w-full h-auto block drop-shadow-[0_6px_12px_rgba(15,23,42,0.38)] pointer-events-none"
              draggable={false}
            />
            <div
              className="absolute inset-0 flex items-center justify-between text-white pb-[4.5%]"
              style={{ paddingLeft: '11%', paddingRight: '9%' }}
            >
              <SolidGradCapIcon className="shrink-0 drop-shadow" style={{ width: '14.5cqw', height: '14.5cqw' }} />
              <div
                className="flex-1 text-center font-black leading-[1.05] tracking-tight drop-shadow-[0_2px_2px_rgba(0,0,0,0.3)]"
                style={{ fontSize: '8.2cqw' }}
              >
                <div>Student</div>
                <div>Explorer</div>
              </div>
              <SolidChevronIcon className="shrink-0 drop-shadow" style={{ width: '8.5cqw', height: '8.5cqw' }} />
            </div>
          </button>

          {/* Teacher / Admin */}
          <button
            type="button"
            onClick={onTeacherEnter}
            className="sprite-btn relative w-full cursor-pointer focus:outline-none"
            style={{ containerType: 'inline-size' }}
          >
            <img
              src={btnGreenUrl}
              alt=""
              className="w-full h-auto block drop-shadow-[0_6px_12px_rgba(15,23,42,0.38)] pointer-events-none"
              draggable={false}
            />
            <div
              className="absolute inset-0 flex items-center justify-between text-white pb-[4.5%]"
              style={{ paddingLeft: '11%', paddingRight: '9%' }}
            >
              <SolidTwoUsersIcon className="shrink-0 drop-shadow" style={{ width: '14.5cqw', height: '14.5cqw' }} />
              <div
                className="flex-1 text-center font-black leading-[1.05] tracking-tight drop-shadow-[0_2px_2px_rgba(0,0,0,0.3)]"
                style={{ fontSize: '8.2cqw' }}
              >
                <div>Teacher /</div>
                <div>Admin</div>
              </div>
              <SolidChevronIcon className="shrink-0 drop-shadow" style={{ width: '8.5cqw', height: '8.5cqw' }} />
            </div>
          </button>
        </div>

        {/* Row 2: Demo Student & Demo Teacher */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4" style={{ width: '80%' }}>
          {/* Demo Student */}
          <button
            type="button"
            onClick={handleQuickDemoStudent}
            className="sprite-btn relative w-full cursor-pointer focus:outline-none"
            style={{ containerType: 'inline-size' }}
          >
            <img
              src={btnPurpleUrl}
              alt=""
              className="w-full h-auto block drop-shadow-[0_5px_10px_rgba(15,23,42,0.36)] pointer-events-none"
              draggable={false}
            />
            <div
              className="absolute inset-0 flex items-center justify-center text-white pb-[4.5%]"
              style={{ gap: '3.5cqw' }}
            >
              <SolidPlayIcon className="shrink-0 drop-shadow" style={{ width: '10.5cqw', height: '10.5cqw' }} />
              <span
                className="font-black tracking-tight drop-shadow-[0_2px_2px_rgba(0,0,0,0.3)] whitespace-nowrap"
                style={{ fontSize: '7.6cqw' }}
              >
                Demo Student
              </span>
            </div>
          </button>

          {/* Demo Teacher */}
          <button
            type="button"
            onClick={onTeacherEnter}
            className="sprite-btn relative w-full cursor-pointer focus:outline-none"
            style={{ containerType: 'inline-size' }}
          >
            <img
              src={btnOrangeUrl}
              alt=""
              className="w-full h-auto block drop-shadow-[0_5px_10px_rgba(15,23,42,0.36)] pointer-events-none"
              draggable={false}
            />
            <div
              className="absolute inset-0 flex items-center justify-center text-white pb-[4.5%]"
              style={{ gap: '3.5cqw' }}
            >
              <SolidTwoUsersIcon className="shrink-0 drop-shadow" style={{ width: '11cqw', height: '11cqw' }} />
              <span
                className="font-black tracking-tight drop-shadow-[0_2px_2px_rgba(0,0,0,0.3)] whitespace-nowrap"
                style={{ fontSize: '7.6cqw' }}
              >
                Demo Teacher
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Student Explorer Verification Modal (Opened by clicking "Student Explorer") */}
      {showStudentModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-pop-in select-text"
          role="dialog"
          aria-modal="true"
          aria-labelledby="student-login-title"
        >
          <div className="w-full max-w-md rounded-3xl bg-white border-4 border-amber-400 shadow-2xl overflow-hidden">
            <div className="navy-gold-ribbon px-6 py-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-6 h-6 text-amber-300" />
                <div>
                  <h2 id="student-login-title" className="text-lg font-black leading-tight">
                    Student Explorer Check-In
                  </h2>
                  <p className="text-xs text-sky-200">Verify your Class Code to begin GeoHunting</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowStudentModal(false)}
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitStudent} className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">
                  Demo Class Code:{' '}
                  <code className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-800 font-extrabold">
                    {defaultClassCode}
                  </code>
                </span>
                <button
                  type="button"
                  onClick={handleFillDemoInModal}
                  className="text-xs font-extrabold px-3 py-1 rounded-full bg-purple-100 text-purple-800 hover:bg-purple-200 transition-colors cursor-pointer"
                >
                  Auto-Fill Demo
                </button>
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Alex Rivera"
                  autoFocus
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 font-semibold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                    Student ID / Number
                  </label>
                  <input
                    type="text"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    placeholder="e.g., 2026-0709"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                    Teacher Class Code
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={classCode}
                      onChange={(e) => setClassCode(e.target.value.toUpperCase())}
                      placeholder={defaultClassCode}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 font-black tracking-wide uppercase"
                    />
                    <KeyRound className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5 pointer-events-none" />
                  </div>
                </div>
              </div>

              {error && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 text-rose-700 text-sm font-semibold border border-rose-200">
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className="adventure-pill pill-blue w-full py-3.5 px-5 rounded-full text-white font-black text-base flex items-center justify-center gap-2 cursor-pointer"
              >
                <UserCheck className="w-5 h-5" />
                <span>Verify Code &amp; Start GeoHunting</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
