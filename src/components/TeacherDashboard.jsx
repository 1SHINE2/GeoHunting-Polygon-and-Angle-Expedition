import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  KeyRound,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
  Users,
  XCircle,
  BookOpen,
} from 'lucide-react';
import { CHAPTERS } from '../data/curriculum';
import {
  generateClassCode,
  getStudentCurrentChapterLabel,
  exportStateJSON,
} from '../store/storage';

export default function TeacherDashboard({
  state,
  onBackHome,
  onCreateClass,
  onUpdatePassingScore,
  onImportJSON,
  onResetDemo,
}) {
  const [activeTab, setActiveTab] = useState('matrix'); // 'matrix' | 'classes' | 'preview'
  const [selectedClassFilter, setSelectedClassFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedStudentKey, setExpandedStudentKey] = useState(null);

  // Class generator form state
  const [newCode, setNewCode] = useState(() => generateClassCode('GEO'));
  const [newClassName, setNewClassName] = useState('Grade 7 - Pythagoras');
  const [newTeacherName, setNewTeacherName] = useState('Ms. Elena Cruz');
  const [newPassingScore, setNewPassingScore] = useState(75);
  const [formNotice, setFormNotice] = useState('');

  // Chapter preview state
  const [previewChapterId, setPreviewChapterId] = useState(1);

  const fileInputRef = useRef(null);

  const filteredStudents = state.students.filter((s) => {
    const matchesClass = selectedClassFilter === 'ALL' || s.classCode === selectedClassFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      s.fullName.toLowerCase().includes(q) ||
      s.studentId.toLowerCase().includes(q) ||
      s.classCode.toLowerCase().includes(q);
    return matchesClass && matchesSearch;
  });

  const totalTrials = state.students.reduce((acc, s) => {
    return acc + (s.trials?.[1]?.length || 0) + (s.trials?.[2]?.length || 0) + (s.trials?.[3]?.length || 0);
  }, 0);

  const completedCount = state.students.filter((s) => s.finaleCompleted).length;

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    setFormNotice('');
    try {
      onCreateClass({
        code: newCode,
        name: newClassName,
        teacherName: newTeacherName,
        passingScore: newPassingScore,
      });
      setFormNotice(`Class code "${newCode.trim().toUpperCase()}" created and ready for students!`);
      setNewCode(generateClassCode('GEO'));
    } catch (err) {
      setFormNotice(err.message);
    }
  };

  const handleExport = () => {
    const json = exportStateJSON(state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `geohunting-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        onImportJSON(String(reader.result));
        setFormNotice('Progress JSON imported successfully.');
      } catch (err) {
        setFormNotice(err.message || 'Invalid JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const formatTime = (iso) => {
    if (!iso) return '—';
    try {
      return new Date(iso).toLocaleString([], {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return iso;
    }
  };

  const previewChapter = CHAPTERS.find((c) => c.id === previewChapterId) || CHAPTERS[0];

  return (
    <div className="min-h-screen px-5 py-6 md:px-10 lg:px-14 max-w-7xl mx-auto space-y-8">
      {/* Top Bar */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Role Gateway</span>
          </button>
          <span className="text-slate-300">|</span>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-gradient-to-b from-[#0f3478] to-[#06183d] border-2 border-amber-400 text-amber-300 flex items-center justify-center shadow-md">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-black text-slate-900 leading-tight">
                Teacher &amp; Admin Progress Tracker
              </h1>
              <p className="text-xs text-slate-500">Live Grade 7 GeoHunting Telemetry &amp; Class Management</p>
            </div>
          </div>
        </div>

        {/* JSON Export / Import / Reset */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-indigo-600" />
            <span>Export JSON</span>
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-emerald-600" />
            <span>Import JSON</span>
          </button>
          <input ref={fileInputRef} type="file" accept="application/json" onChange={handleFileChange} className="hidden" />
          <button
            type="button"
            onClick={onResetDemo}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:text-rose-700 hover:border-rose-200 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Demo Data</span>
          </button>
        </div>
      </header>

      {/* Open Editorial KPI Strip (no heavy boxes) */}
      <section className="flex flex-wrap items-baseline gap-8 md:gap-14 border-b border-slate-200/80 pb-6">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Active Classes</div>
          <div className="text-3xl font-black text-slate-900 tabular-nums">{state.classes.length}</div>
        </div>
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Registered Explorers</div>
          <div className="text-3xl font-black text-indigo-600 tabular-nums">{state.students.length}</div>
        </div>
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Logged Quiz Trials</div>
          <div className="text-3xl font-black text-amber-600 tabular-nums">{totalTrials}</div>
        </div>
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Student Lounge Finishers</div>
          <div className="text-3xl font-black text-emerald-600 tabular-nums">{completedCount}</div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <nav className="flex flex-wrap gap-2">
        {[
          { id: 'matrix', label: 'Live Student Progress Matrix', icon: Users },
          { id: 'classes', label: 'Class Code Generator & Thresholds', icon: KeyRound },
          { id: 'preview', label: 'Chapter Content Preview', icon: Eye },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold transition-all smooth-expo cursor-pointer ${
                active
                  ? 'bg-slate-900 text-white shadow-md shadow-slate-900/15'
                  : 'bg-white/80 text-slate-600 hover:bg-white hover:text-slate-900 border border-slate-200/70'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {formNotice && (
        <div className="px-4 py-3 rounded-2xl bg-indigo-50 text-indigo-800 text-sm font-semibold flex items-center justify-between">
          <span>{formNotice}</span>
          <button type="button" onClick={() => setFormNotice('')} className="text-xs underline cursor-pointer">
            Dismiss
          </button>
        </div>
      )}

      {/* TAB 1: LIVE STUDENT PROGRESS MATRIX */}
      {activeTab === 'matrix' && (
        <section className="space-y-5 animate-pop-in">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Student Name, ID, or Class Code..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Class:</span>
              <select
                value={selectedClassFilter}
                onChange={(e) => setSelectedClassFilter(e.target.value)}
                className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="ALL">All Classes ({state.students.length})</option>
                {state.classes.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} — Pass ≥ {c.passingScore}%
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredStudents.length === 0 ? (
            <div className="py-12 text-center text-slate-500">
              No students match this filter yet. Share a Class Code so learners can join!
            </div>
          ) : (
            <div className="bg-white/95 rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-50/70">
                      <th className="py-3.5 px-5">Student Explorer</th>
                      <th className="py-3.5 px-4">Class Code</th>
                      <th className="py-3.5 px-4">Current Stage</th>
                      <th className="py-3.5 px-4">Chapter Mastery</th>
                      <th className="py-3.5 px-4">Assessment Trials</th>
                      <th className="py-3.5 px-5 text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredStudents.map((student) => {
                      const rowKey = `${student.classCode}::${student.studentId}`;
                      const isExpanded = expandedStudentKey === rowKey;
                      const ch1Trials = student.trials?.[1] || [];
                      const ch2Trials = student.trials?.[2] || [];
                      const ch3Trials = student.trials?.[3] || [];
                      const totalAttempts = ch1Trials.length + ch2Trials.length + ch3Trials.length;
                      const currentLabel = getStudentCurrentChapterLabel(student);

                      return (
                        <React.Fragment key={rowKey}>
                          <tr className="hover:bg-slate-50/70 transition-colors">
                            <td className="py-4 px-5">
                              <div className="font-bold text-slate-900">{student.fullName}</div>
                              <div className="text-xs text-slate-500 font-mono whitespace-nowrap">ID: {student.studentId}</div>
                            </td>
                            <td className="py-4 px-4 whitespace-nowrap">
                              <span className="inline-block px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs tracking-wide whitespace-nowrap">
                                {student.classCode}
                              </span>
                            </td>
                            <td className="py-4 px-4">
                              <span
                                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold ${
                                  student.finaleCompleted
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : student.unlockedChapter >= 4
                                    ? 'bg-amber-100 text-amber-800'
                                    : 'bg-sky-100 text-sky-800'
                                }`}
                              >
                                {student.finaleCompleted && <Sparkles className="w-3.5 h-3.5" />}
                                <span>{currentLabel}</span>
                              </span>
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-1.5">
                                {[1, 2, 3].map((ch) => {
                                  const passed = (student.trials?.[ch] || []).some((t) => t.passed);
                                  const unlocked = student.unlockedChapter >= ch;
                                  return (
                                    <span
                                      key={ch}
                                      title={`Chapter ${ch}: ${passed ? 'Passed' : unlocked ? 'In Progress' : 'Locked'}`}
                                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold ${
                                        passed
                                          ? 'bg-emerald-500 text-white'
                                          : unlocked
                                          ? 'bg-amber-100 text-amber-800 border border-amber-300'
                                          : 'bg-slate-100 text-slate-400'
                                      }`}
                                    >
                                      C{ch}
                                    </span>
                                  );
                                })}
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex flex-wrap gap-1.5">
                                {[1, 2, 3].map((ch) => {
                                  const list = student.trials?.[ch] || [];
                                  if (list.length === 0) return null;
                                  const best = Math.max(...list.map((t) => t.percentage));
                                  const anyPass = list.some((t) => t.passed);
                                  return (
                                    <span
                                      key={ch}
                                      className={`px-2 py-0.5 rounded-md text-xs font-bold tabular-nums ${
                                        anyPass
                                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                          : 'bg-rose-50 text-rose-700 border border-rose-200'
                                      }`}
                                    >
                                      Ch{ch}: {list.length} {list.length === 1 ? 'try' : 'tries'} (Best {best}%)
                                    </span>
                                  );
                                })}
                                {totalAttempts === 0 && (
                                  <span className="text-xs text-slate-400 italic">No quiz attempts yet</span>
                                )}
                              </div>
                            </td>
                            <td className="py-4 px-5 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => setExpandedStudentKey(isExpanded ? null : rowKey)}
                                className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs transition-colors cursor-pointer whitespace-nowrap"
                              >
                                {isExpanded ? 'Hide Trials' : 'View Trial Log'}
                              </button>
                            </td>
                          </tr>

                          {isExpanded && (
                            <tr className="bg-slate-50/90">
                              <td colSpan={6} className="px-6 py-5">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                  {[1, 2, 3].map((ch) => {
                                    const list = student.trials?.[ch] || [];
                                    const chObj = CHAPTERS.find((c) => c.id === ch);
                                    return (
                                      <div key={ch} className="space-y-2.5">
                                        <div className="flex items-center justify-between">
                                          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                                            Chapter {ch}: {chObj?.manipulativeName}
                                          </h4>
                                          <span className="text-xs font-semibold text-slate-500">
                                            Mastery: {student.masteryDone?.[ch] ? 'Done' : 'Pending'}
                                          </span>
                                        </div>

                                        {list.length === 0 ? (
                                          <p className="text-xs text-slate-400 italic">No assessment trials recorded.</p>
                                        ) : (
                                          <div className="space-y-2">
                                            {list.map((trial) => (
                                              <div
                                                key={trial.attemptNumber}
                                                className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200/80 text-xs"
                                              >
                                                <div className="space-y-0.5">
                                                  <div className="font-bold text-slate-800">
                                                    Attempt #{trial.attemptNumber} — {trial.score}/{trial.total} ({trial.percentage}%)
                                                  </div>
                                                  <div className="text-slate-400 flex items-center gap-1">
                                                    <Clock className="w-3 h-3" />
                                                    <span>{formatTime(trial.timestamp)}</span>
                                                  </div>
                                                </div>
                                                <span
                                                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-full font-extrabold ${
                                                    trial.passed
                                                      ? 'bg-emerald-100 text-emerald-700'
                                                      : 'bg-rose-100 text-rose-700'
                                                  }`}
                                                >
                                                  {trial.passed ? (
                                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                                  ) : (
                                                    <XCircle className="w-3.5 h-3.5" />
                                                  )}
                                                  {trial.passed ? 'PASS' : 'FAIL'}
                                                </span>
                                              </div>
                                            ))}
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      )}

      {/* TAB 2: CLASS CODE GENERATOR & PASSING THRESHOLDS */}
      {activeTab === 'classes' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-pop-in">
          <div className="lg:col-span-5">
            <form
              onSubmit={handleCreateSubmit}
              className="bg-white/95 rounded-3xl border border-slate-200/80 p-6 sm:p-7 shadow-sm space-y-4"
            >
              <h2 className="text-lg font-extrabold text-slate-900">Create New Class Code</h2>
              <p className="text-xs text-slate-500">
                Students must enter an active Class Code to unlock the GeoHunting expedition.
              </p>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Unique Class Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newCode}
                    onChange={(e) => setNewCode(e.target.value.toUpperCase())}
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 font-bold tracking-wider uppercase text-slate-900 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setNewCode(generateClassCode('GEO'))}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                  >
                    Generate
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Section / Class Name
                </label>
                <input
                  type="text"
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Teacher Name
                </label>
                <input
                  type="text"
                  value={newTeacherName}
                  onChange={(e) => setNewTeacherName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Passing Score Threshold
                  </label>
                  <span className="text-sm font-black text-indigo-600 tabular-nums">{newPassingScore}%</span>
                </div>
                <input
                  type="range"
                  min={60}
                  max={90}
                  step={5}
                  value={newPassingScore}
                  onChange={(e) => setNewPassingScore(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Activate Class Code</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">Active Classes &amp; Passing Thresholds</h2>
            <div className="space-y-3">
              {state.classes.map((cls) => {
                const rosterCount = state.students.filter((s) => s.classCode === cls.code).length;
                return (
                  <div
                    key={cls.code}
                    className="bg-white/95 rounded-2xl border border-slate-200/80 p-5 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5">
                        <span className="px-3 py-1 rounded-xl bg-indigo-600 text-white font-black text-sm tracking-wider">
                          {cls.code}
                        </span>
                        <span className="font-bold text-slate-900">{cls.name}</span>
                      </div>
                      <div className="text-xs text-slate-500">
                        Instructor: {cls.teacherName} • {rosterCount} {rosterCount === 1 ? 'student' : 'students'} enrolled
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <label className="text-xs font-bold text-slate-500 uppercase">Pass ≥</label>
                      <select
                        value={cls.passingScore}
                        onChange={(e) => onUpdatePassingScore(cls.code, Number(e.target.value))}
                        className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-extrabold text-indigo-700 cursor-pointer"
                      >
                        {[50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100].map((val) => (
                          <option key={val} value={val}>
                            {val}%
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* TAB 3: CHAPTER CONTENT PREVIEW */}
      {activeTab === 'preview' && (
        <section className="space-y-6 animate-pop-in">
          <div className="flex flex-wrap gap-2">
            {CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setPreviewChapterId(ch.id)}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                  previewChapterId === ch.id
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900'
                }`}
              >
                Chapter {ch.id}: {ch.manipulativeName}
              </button>
            ))}
          </div>

          <div className="space-y-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                {previewChapter.subtitle}
              </div>
              <h2 className="text-2xl font-black text-slate-900 mt-1">{previewChapter.title}</h2>
              <p className="text-slate-600 mt-1">{previewChapter.storyHook}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-slate-200/80 pt-6">
              <div className="space-y-3">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-emerald-600" />
                  <span>Stage 1: Learning Objectives &amp; Vocabulary</span>
                </h3>
                <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                  {previewChapter.intro.objectives.map((obj, idx) => (
                    <li key={idx}>{obj}</li>
                  ))}
                </ul>
                <div className="pt-2 space-y-1.5">
                  {previewChapter.intro.vocabulary.map((v) => (
                    <div key={v.term} className="text-xs text-slate-600">
                      <strong className="text-slate-900">{v.term}:</strong> {v.def}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
                  Stage 2 &amp; 3: Digital Manipulative + Guided Mastery ({previewChapter.masteryChallenges.length} Puzzles)
                </h3>
                <ol className="space-y-2 text-sm text-slate-700 list-decimal pl-5">
                  {previewChapter.masteryChallenges.map((m) => (
                    <li key={m.id}>{m.prompt}</li>
                  ))}
                </ol>

                <div className="pt-3 border-t border-slate-200/70">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 mb-1.5">
                    Stage 4: Assessment Bank ({previewChapter.assessmentBank.length} Randomized Items)
                  </h4>
                  <p className="text-xs text-slate-600">
                    Includes multiple-choice conceptual questions, visual manipulative readings, and live interactive challenges with optional clue toggles and trial-by-trial score logging.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
