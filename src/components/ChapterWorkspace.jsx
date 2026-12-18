import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  HelpCircle,
  Lock,
  Map as MapIcon,
  Play,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Star,
  Wrench,
  XCircle,
} from 'lucide-react';
import { CHAPTERS, shuffleQuestions } from '../data/curriculum';
import AngleWheel from './manipulatives/AngleWheel';
import PolySticks from './manipulatives/PolySticks';
import PolygonBoard from './manipulatives/PolygonBoard';
import LessonIntroSlides from './LessonIntroSlides';
import UnrolledScroll from './StorybookScroll';
import studioBgUrl from '../assets/ch1-hub-bg.jpg';
import mascotBoyUrl from '../assets/mascot-boy.png';
import mascotGirlUrl from '../assets/mascot-girl.png';
import trophyIconUrl from '../assets/pillar-3-icon.png';

const STAGES = [
  { id: 'intro', num: 1, label: 'Lesson Introduction', short: 'Introduction', icon: BookOpen },
  { id: 'sandbox', num: 2, label: 'Geometric Tool', short: 'Geometric Tool', icon: Wrench },
  { id: 'mastery', num: 3, label: 'Mastery', short: 'Mastery', icon: Award },
  { id: 'assessment', num: 4, label: 'Assessment', short: 'Assessment', icon: CheckCircle2 },
];

function StorybookHeaderRibbon({ chapterId, campusStop, title, activeStageObj }) {
  const ActiveIcon = activeStageObj.icon;
  return (
    <div className="relative inline-flex flex-col items-start select-none">
      {/* Royal Blue Folded Chapter Tab */}
      <div className="ml-10 sm:ml-12 -mb-2 z-20 px-3.5 py-0.5 rounded-t-lg bg-gradient-to-b from-[#2563EB] to-[#1D4ED8] border-2 border-[#78350F] text-white text-[11px] font-black tracking-wide shadow-sm">
        Chapter {chapterId}{campusStop ? ` • ${campusStop}` : ''}
      </div>

      {/* Main Gilded Parchment Title Banner + Compass Emblem */}
      <div className="relative flex items-center z-10">
        {/* Ornate Golden Compass Medallion */}
        <div className="w-11 h-11 sm:w-13 sm:h-13 -mr-3.5 z-20 rounded-full bg-gradient-to-b from-[#FEF08A] via-[#F59E0B] to-[#B45309] border-[3px] border-[#5C2D0C] shadow-[0_6px_14px_rgba(15,23,42,0.36)] flex items-center justify-center shrink-0">
          <div className="w-8 h-8 sm:w-9.5 sm:h-9.5 rounded-full bg-gradient-to-b from-[#1E3A8A] to-[#0F172A] border-2 border-[#FDE047] flex items-center justify-center text-[#FEF08A]">
            <Compass className="w-4.5 h-4.5 sm:w-5.5 sm:h-5.5" />
          </div>
        </div>

        {/* Parchment Title Scroll Plate */}
        <div className="relative pl-6 pr-6 py-1.5 sm:py-2 rounded-r-2xl rounded-l-md bg-gradient-to-b from-[#FFFDF7] via-[#FDECC8] to-[#F3D299] border-[3px] border-[#78350F] shadow-[0_8px_18px_rgba(15,23,42,0.3)]">
          <h1 className="text-base sm:text-xl font-black text-[#0F2B66] leading-tight tracking-tight drop-shadow-[0_1px_0_rgba(255,255,255,0.85)]">
            {title}
          </h1>
        </div>
      </div>

      {/* Royal Navy Sub-Ribbon for Active Stage */}
      <div className="ml-8 sm:ml-10 -mt-1.5 z-20 inline-flex items-center gap-1.5 px-3.5 py-0.5 rounded-full bg-gradient-to-b from-[#2563EB] to-[#0F2B66] border-2 border-[#FBBF24] text-white text-[11px] sm:text-xs font-extrabold shadow-md">
        <ActiveIcon className="w-3.5 h-3.5 text-[#FEF08A]" />
        <span>
          {activeStageObj.num}. {activeStageObj.label}
        </span>
      </div>
    </div>
  );
}

function StageOrbStepper({ activeStage, unlockedStageMap, completedStageMap, onSelectStage }) {
  return (
    <div
      className="inline-flex items-center gap-1 bg-[#0F2B66]/55 px-2.5 py-1.5 rounded-full border-2 border-[#FDE047]/80 backdrop-blur-xs shadow-lg"
      role="navigation"
      aria-label="Chapter stage progress"
    >
      {STAGES.map((st, idx) => {
        const isCurrent = activeStage === st.id;
        const isUnlocked = unlockedStageMap[st.id];
        const isDone = completedStageMap[st.id];

        return (
          <React.Fragment key={st.id}>
            {idx > 0 && (
              <div
                className={`w-3.5 sm:w-5 h-1.5 rounded-full transition-colors ${
                  isUnlocked ? 'bg-gradient-to-r from-[#FACC15] to-[#F59E0B]' : 'bg-slate-300/60'
                }`}
              />
            )}
            <button
              type="button"
              disabled={!isUnlocked}
              onClick={() => onSelectStage(st.id)}
              aria-current={isCurrent ? 'step' : undefined}
              title={
                isUnlocked
                  ? `${st.num}. ${st.label}`
                  : `Complete Mastery first to unlock ${st.label}`
              }
              className={`relative w-7.5 h-7.5 sm:w-8.5 sm:h-8.5 rounded-full flex items-center justify-center font-black text-xs transition-all smooth-expo ${
                isCurrent
                  ? 'bg-gradient-to-b from-[#FEF08A] via-[#FACC15] to-[#D97706] text-[#451A03] border-[2.5px] border-white shadow-[0_0_14px_rgba(250,204,21,0.95)] scale-110 cursor-pointer'
                  : isDone
                  ? 'bg-gradient-to-b from-[#FDE68A] to-[#F59E0B] text-[#451A03] border-2 border-[#78350F] hover:scale-105 cursor-pointer'
                  : isUnlocked
                  ? 'bg-gradient-to-b from-[#FFFDF5] to-[#FDE68A] text-[#5C2D0C] border-2 border-[#B48246] hover:scale-105 cursor-pointer'
                  : 'bg-gradient-to-b from-slate-200 to-slate-400 text-slate-600 border-2 border-slate-500 cursor-not-allowed opacity-85'
              }`}
            >
              {!isUnlocked ? (
                <Lock className="w-3 h-3" />
              ) : isDone && !isCurrent ? (
                <Check className="w-3.5 h-3.5" strokeWidth={3} />
              ) : (
                st.num
              )}
            </button>
          </React.Fragment>
        );
      })}
    </div>
  );
}

export default function ChapterWorkspace({
  chapterId,
  student,
  passingScore,
  initialStage = 'intro',
  onBackToMap,
  onBackToHub,
  onMarkStage,
  onRecordAssessment,
  onGoToChapter,
  onGoToFinale,
}) {
  const chapter = CHAPTERS.find((c) => c.id === chapterId) || CHAPTERS[0];
  const existingTrials = student.trials?.[chapter.id] || [];
  const hasPassedChapter = existingTrials.some((t) => t.passed);
  const masteryUnlocked = Boolean(student.masteryDone?.[chapter.id]) || hasPassedChapter;

  const [stage, setStage] = useState(initialStage);

  // Stage 2: Sandbox state
  const [sandboxAngle, setSandboxAngle] = useState(60);

  // Stage 3: Guided Mastery state
  const [masteryIdx, setMasteryIdx] = useState(0);
  const [masteryWheelAngle, setMasteryWheelAngle] = useState(0);
  const [masteryResetKey, setMasteryResetKey] = useState(0);
  const [masteryShowHint, setMasteryShowHint] = useState(false);
  const [masteryFeedback, setMasteryFeedback] = useState(null);
  const [masterySolvedIds, setMasterySolvedIds] = useState(() =>
    masteryUnlocked ? chapter.masteryChallenges.map((m) => m.id) : []
  );

  // Stage 4: Assessment state
  const [quizQuestions, setQuizQuestions] = useState(() => shuffleQuestions(chapter.assessmentBank, 12));
  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizWheelAngle, setQuizWheelAngle] = useState(0);
  const [showClue, setShowClue] = useState(false);
  const [itemSubmitted, setItemSubmitted] = useState(false);
  const [itemCorrect, setItemCorrect] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [latestTrialResult, setLatestTrialResult] = useState(null);

  const currentMastery = chapter.masteryChallenges[masteryIdx];
  const isCurrentMasterySolved = currentMastery && masterySolvedIds.includes(currentMastery.id);
  const allMasterySolved = masterySolvedIds.length >= chapter.masteryChallenges.length;

  const unlockedStageMap = {
    intro: true,
    sandbox: true,
    mastery: true,
    assessment: allMasterySolved || masteryUnlocked,
  };

  const completedStageMap = {
    intro: Boolean(student.introDone?.[chapter.id]) || hasPassedChapter,
    sandbox: Boolean(student.sandboxDone?.[chapter.id]) || masteryUnlocked,
    mastery: allMasterySolved || masteryUnlocked,
    assessment: hasPassedChapter,
  };

  const goStage = (nextStage) => {
    if (nextStage === 'assessment' && !unlockedStageMap.assessment) return;
    if ((nextStage === 'sandbox' || nextStage === 'mastery') && !student.introDone?.[chapter.id]) {
      onMarkStage(chapter.id, 'intro');
    }
    if (stage === 'sandbox' && nextStage === 'mastery' && !student.sandboxDone?.[chapter.id]) {
      onMarkStage(chapter.id, 'sandbox');
    }
    setStage(nextStage);
  };

  const markPuzzleSolved = (puzzleId, successMsg) => {
    setMasteryFeedback({ ok: true, msg: successMsg });
    const nextIds = masterySolvedIds.includes(puzzleId)
      ? masterySolvedIds
      : [...masterySolvedIds, puzzleId];
    setMasterySolvedIds(nextIds);
    if (nextIds.length >= chapter.masteryChallenges.length) {
      onMarkStage(chapter.id, 'mastery');
    }
  };

  const handleCheckWheelMastery = () => {
    if (!currentMastery) return;
    const diff = Math.abs(masteryWheelAngle - currentMastery.targetDeg);
    if (diff <= currentMastery.tolerance) {
      markPuzzleSolved(
        currentMastery.id,
        `Spot on! Your Angle Wheel reads ${masteryWheelAngle}° (Target: ${currentMastery.targetDeg}°).`
      );
    } else {
      setMasteryFeedback({
        ok: false,
        msg: `Your wheel reads ${masteryWheelAngle}°. Aim for ${currentMastery.targetDeg}° (±${currentMastery.tolerance}°).`,
      });
    }
  };

  const handleResetMasteryPuzzle = () => {
    setMasteryFeedback(null);
    setMasteryShowHint(false);
    setMasteryWheelAngle(0);
    setMasteryResetKey((k) => k + 1);
  };

  const handleNextMastery = () => {
    if (!masterySolvedIds.includes(currentMastery?.id)) return;
    handleResetMasteryPuzzle();
    if (allMasterySolved) {
      onMarkStage(chapter.id, 'mastery');
      setStage('assessment');
      return;
    }
    const nextUnsolvedIdx = chapter.masteryChallenges.findIndex(
      (m, idx) => idx > masteryIdx && !masterySolvedIds.includes(m.id)
    );
    if (nextUnsolvedIdx >= 0) {
      setMasteryIdx(nextUnsolvedIdx);
    } else {
      const firstUnsolvedIdx = chapter.masteryChallenges.findIndex(
        (m) => !masterySolvedIds.includes(m.id)
      );
      if (firstUnsolvedIdx >= 0) setMasteryIdx(firstUnsolvedIdx);
    }
  };

  const activeQuestion = quizQuestions[qIndex];

  const handleStartRetake = () => {
    setQuizQuestions(shuffleQuestions(chapter.assessmentBank, 12));
    setQIndex(0);
    setSelectedOption(null);
    setQuizWheelAngle(0);
    setShowClue(false);
    setItemSubmitted(false);
    setItemCorrect(false);
    setCorrectCount(0);
    setQuizFinished(false);
    setLatestTrialResult(null);
  };

  const handleSubmitQuizItem = () => {
    if (!activeQuestion || itemSubmitted) return;
    let isCorrect = false;
    if (activeQuestion.type === 'wheel-set') {
      isCorrect = Math.abs(quizWheelAngle - activeQuestion.targetDeg) <= (activeQuestion.tolerance ?? 3);
    } else {
      if (selectedOption === null) return;
      isCorrect = selectedOption === activeQuestion.answerIndex;
    }

    setItemSubmitted(true);
    setItemCorrect(isCorrect);
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNextQuizItem = () => {
    if (quizFinished || !itemSubmitted) return;
    if (qIndex + 1 < quizQuestions.length) {
      setQIndex((i) => i + 1);
      setSelectedOption(null);
      setQuizWheelAngle(0);
      setShowClue(false);
      setItemSubmitted(false);
      setItemCorrect(false);
    } else {
      const trial = onRecordAssessment({
        chapterNum: chapter.id,
        score: correctCount,
        total: quizQuestions.length,
      });
      setLatestTrialResult(trial);
      setQuizFinished(true);
    }
  };

  const activeStageObj = STAGES.find((s) => s.id === stage) || STAGES[0];
  const answeredCount = qIndex + (itemSubmitted ? 1 : 0);

  return (
    <div className="relative min-h-screen overflow-x-hidden flex flex-col">
      {/* FIXED SUNLIT BOTANICAL COURTYARD BACKDROP */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <img
          src={studioBgUrl}
          alt=""
          className="w-full h-full object-cover object-center"
          draggable={false}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(224,242,254,0.32) 0%, rgba(255,251,235,0.22) 55%, rgba(241,245,249,0.36) 100%)',
          }}
        />
      </div>

      {/* ================================================================ */}
      {/* COMPACT TOP STORYBOOK HEADER BAR                                 */}
      {/* ================================================================ */}
      <header className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-2.5 sm:pt-3.5 flex flex-wrap items-center justify-between gap-2.5">
        <StorybookHeaderRibbon
          chapterId={chapter.id}
          campusStop={chapter.campusStop}
          title={chapter.manipulativeName}
          activeStageObj={activeStageObj}
        />

        <div className="flex flex-wrap items-center justify-end gap-2">
          {onBackToHub && (
            <button
              type="button"
              onClick={onBackToHub}
              className="parchment-chip inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-black shadow-md cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Chapter {chapter.id} Hub</span>
            </button>
          )}
          <button
            type="button"
            onClick={onBackToMap}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-b from-[#1D4ED8] to-[#0F2B66] hover:brightness-110 text-white border-2 border-[#FDE047] text-xs font-black shadow-md transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            <MapIcon className="w-3.5 h-3.5 text-[#FEF08A]" />
            <span>Expedition Map</span>
          </button>

          <StageOrbStepper
            activeStage={stage}
            unlockedStageMap={unlockedStageMap}
            completedStageMap={completedStageMap}
            onSelectStage={goStage}
          />
        </div>
      </header>

      {/* ================================================================ */}
      {/* MAIN CONTENT BODY (Fits cleanly inside 16:9 desktop viewport)    */}
      {/* ================================================================ */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-2.5 sm:py-3.5 flex flex-col justify-center">
        {/* ============================================================== */}
        {/* STAGE 1: LESSON INTRODUCTION (Multi-Slide Illustrated Deck)    */}
        {/* ============================================================== */}
        {stage === 'intro' && (
          <LessonIntroSlides
            key={`intro-ch-${chapter.id}`}
            chapter={chapter}
            onFinishIntro={() => goStage('sandbox')}
          />
        )}

        {/* ============================================================== */}
        {/* STAGE 2: GEOMETRIC TOOL (Interactive Manipulative Workshop)    */}
        {/* ============================================================== */}
        {stage === 'sandbox' && (
          <section className="space-y-3 animate-pop-in">
            {/* Compact Explorer Prompt Ribbon */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <img
                  src={mascotBoyUrl}
                  alt="Explorer Guide"
                  className="w-12 sm:w-14 h-auto drop-shadow-md pointer-events-none shrink-0"
                  draggable={false}
                />
                <div className="storybook-bubble rounded-full px-4 sm:px-5 py-2 flex flex-wrap items-center gap-2">
                  <span className="text-xs sm:text-sm font-black text-[#0F2B66]">
                    Use the {chapter.manipulativeName} to explore and experiment hands-on!
                  </span>
                  <span className="text-[11px] font-black text-[#6B370B] bg-gradient-to-b from-[#FEF08A] to-[#F5C557] border border-[#B47A2A] px-2.5 py-0.5 rounded-full">
                    Interactive Lab
                  </span>
                </div>
              </div>
            </div>

            {/* Gilded Parchment Workshop Board */}
            <UnrolledScroll
              title={`${chapter.manipulativeName} Workshop`}
              badge="Hands-On Sandbox"
              compact
            >
              {chapter.id === 1 && (
                <AngleWheel angle={sandboxAngle} onChange={setSandboxAngle} showTour />
              )}
              {chapter.id === 2 && <PolySticks />}
              {chapter.id === 3 && <PolygonBoard />}
            </UnrolledScroll>

            {/* Bottom Stage Navigation */}
            <div className="flex items-center justify-between pt-0.5">
              <button
                type="button"
                onClick={() => goStage('intro')}
                className="parchment-chip inline-flex items-center gap-1.5 px-5 py-2 rounded-full font-black text-sm shadow-md cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Lesson</span>
              </button>

              <button
                type="button"
                onClick={() => goStage('mastery')}
                className="adventure-pill pill-gold inline-flex items-center gap-2 px-7 py-2.5 rounded-full font-black text-sm sm:text-base cursor-pointer"
              >
                <span>Next: Mastery</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </section>
        )}

        {/* ============================================================== */}
        {/* STAGE 3: MASTERY (Puzzle Trail + Girl Guide + Parchment Stage) */}
        {/* ============================================================== */}
        {stage === 'mastery' && currentMastery && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-end animate-pop-in">
            {/* Left Column: Puzzle Trail Orbs + Speech Prompt + Girl Mascot */}
            <div className="lg:col-span-4 min-w-0 flex flex-col justify-end space-y-3">
              {/* Connected Golden Puzzle Trail */}
              <div className="inline-flex items-center self-start gap-1.5 bg-[#0F2B66]/65 px-3.5 py-1.5 rounded-full border-2 border-[#FDE047]/80 backdrop-blur-xs shadow-lg">
                {chapter.masteryChallenges.map((m, idx) => {
                  const done = masterySolvedIds.includes(m.id);
                  const isCur = idx === masteryIdx;
                  return (
                    <React.Fragment key={m.id}>
                      {idx > 0 && (
                        <div
                          className={`w-3.5 h-1 rounded-full ${
                            done || isCur ? 'bg-[#FACC15]' : 'bg-slate-300/65'
                          }`}
                        />
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setMasteryIdx(idx);
                          handleResetMasteryPuzzle();
                        }}
                        title={`Puzzle ${idx + 1}${done ? ' (Solved)' : ''}`}
                        className={`w-7 h-7 rounded-full text-xs font-black transition-all smooth-expo cursor-pointer flex items-center justify-center ${
                          isCur
                            ? 'bg-gradient-to-b from-[#FEF08A] to-[#D97706] text-[#451A03] border-2 border-white scale-115 shadow-[0_0_12px_rgba(250,204,21,0.9)]'
                            : done
                            ? 'bg-gradient-to-b from-[#4ADE80] to-[#16A34A] text-white border-2 border-[#14532D]'
                            : 'bg-[#FFFDF5] text-[#5C2D0C] border-2 border-[#B48246] hover:scale-105'
                        }`}
                      >
                        {done ? <Check className="w-3.5 h-3.5" strokeWidth={3} /> : idx + 1}
                      </button>
                    </React.Fragment>
                  );
                })}
              </div>

              {/* Explorer Speech Bubble Prompt */}
              <div className="storybook-bubble rounded-3xl p-4 sm:p-5 space-y-2.5 relative">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-black uppercase tracking-wider text-[#B45309]">
                    Challenge {masteryIdx + 1} of {chapter.masteryChallenges.length}
                  </span>
                  {isCurrentMasterySolved && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 border border-emerald-400 text-emerald-800 text-[10px] font-black">
                      <CheckCircle2 className="w-3 h-3" />
                      Solved
                    </span>
                  )}
                </div>

                <h2 className="text-sm sm:text-base font-black text-[#0F2B66] leading-snug">
                  {currentMastery.prompt}
                </h2>

                <div>
                  <button
                    type="button"
                    onClick={() => setMasteryShowHint((h) => !h)}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-[#1D4ED8] hover:text-[#0F2B66] cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>{masteryShowHint ? 'Hide Hint' : 'Need a Hint?'}</span>
                  </button>
                </div>

                {masteryShowHint && (
                  <p className="text-xs text-[#451A03] bg-[#FEF3C7]/90 border border-[#D97706]/50 px-3 py-2 rounded-xl font-semibold leading-snug animate-pop-in">
                    <strong className="text-[#92400E]">Hint:</strong> {currentMastery.hint}
                  </p>
                )}

                <div
                  className="hidden lg:block absolute -bottom-3.5 left-16 w-6 h-6 bg-[#FAEFD6] border-r-[3px] border-b-[3px] border-[#B08952] rotate-45"
                  aria-hidden="true"
                />
              </div>

              {/* Girl Explorer Mascot + Replay Question Button */}
              <div className="flex items-end gap-3">
                <img
                  src={mascotGirlUrl}
                  alt="Explorer Guide"
                  className="w-28 sm:w-36 h-auto drop-shadow-[0_12px_18px_rgba(15,23,42,0.35)] pointer-events-none shrink-0"
                  draggable={false}
                />
                <div className="flex flex-col gap-2 pb-2">
                  <button
                    type="button"
                    onClick={handleResetMasteryPuzzle}
                    className="adventure-pill pill-purple inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-white text-xs font-black cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Replay Question</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Gilded Parchment Challenge Stage */}
            <div className="lg:col-span-8 min-w-0 space-y-3">
              <UnrolledScroll
                title={`Puzzle ${masteryIdx + 1}: ${chapter.manipulativeName}`}
                badge={isCurrentMasterySolved ? 'Solved!' : 'Active Challenge'}
                compact
              >
                {masteryFeedback && (
                  <div
                    className={`mb-3 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex flex-wrap items-center justify-between gap-2.5 animate-pop-in border-2 ${
                      masteryFeedback.ok
                        ? 'bg-emerald-50/95 text-emerald-950 border-emerald-500'
                        : 'bg-rose-50/95 text-rose-950 border-rose-400'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {masteryFeedback.ok ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      ) : (
                        <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                      )}
                      <span>{masteryFeedback.msg}</span>
                    </div>

                    {masteryFeedback.ok && (
                      <button
                        type="button"
                        onClick={handleNextMastery}
                        className="adventure-pill pill-green inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-white text-xs font-black cursor-pointer"
                      >
                        <span>
                          {allMasterySolved
                            ? 'Unlock Assessment'
                            : masteryIdx + 1 < chapter.masteryChallenges.length
                            ? 'Next Puzzle'
                            : 'Remaining Puzzle'}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}

                {chapter.id === 1 && (
                  <AngleWheel
                    angle={masteryWheelAngle}
                    onChange={(val) => {
                      setMasteryWheelAngle(val);
                      if (masteryFeedback && !masteryFeedback.ok) setMasteryFeedback(null);
                    }}
                    showTour={false}
                    hidePresets
                    actions={
                      <div className="flex flex-wrap items-center gap-2.5">
                        {!isCurrentMasterySolved && (
                          <button
                            type="button"
                            onClick={handleCheckWheelMastery}
                            className="adventure-pill pill-blue flex-1 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-white font-black text-sm cursor-pointer"
                          >
                            <Check className="w-4 h-4" strokeWidth={3} />
                            <span>Submit ({masteryWheelAngle}°)</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={handleResetMasteryPuzzle}
                          className="adventure-pill pill-purple inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-white font-black text-sm cursor-pointer"
                        >
                          <RotateCcw className="w-4 h-4" />
                          <span>Try Again</span>
                        </button>
                      </div>
                    }
                  />
                )}

                {chapter.id === 2 && (
                  <PolySticks
                    key={`${currentMastery.id}-${masteryResetKey}`}
                    onPolygonNamed={({ sides, prefix, name }) => {
                      if (sides === currentMastery.targetSides && prefix === currentMastery.targetPrefix) {
                        markPuzzleSolved(
                          currentMastery.id,
                          `Awesome build! You connected ${sides} Poly-Sticks and named the ${name} (${prefix}-).`
                        );
                      } else {
                        setMasteryFeedback({
                          ok: false,
                          msg: `This challenge asks for a ${currentMastery.targetSides}-sided polygon (${currentMastery.targetPrefix}-). You built ${sides} sides.`,
                        });
                      }
                    }}
                  />
                )}

                {chapter.id === 3 && (
                  <PolygonBoard
                    key={`${currentMastery.id}-${masteryResetKey}`}
                    forcedSides={currentMastery.targetSides}
                    onBoardTiled={({ sides, triangles, angleSum, name }) => {
                      if (sides === currentMastery.targetSides) {
                        markPuzzleSolved(
                          currentMastery.id,
                          `Proof complete! The ${name} holds ${triangles} triangles = ${angleSum}°.`
                        );
                      }
                    }}
                  />
                )}
              </UnrolledScroll>

              {/* Footer Controls for Chapters 2 & 3 or Assessment Unlock Shortcut */}
              {(chapter.id !== 1 || (allMasterySolved && !masteryFeedback?.ok)) && (
                <div className="flex flex-wrap items-center justify-end gap-3">
                  {chapter.id !== 1 && (
                    <button
                      type="button"
                      onClick={handleResetMasteryPuzzle}
                      className="adventure-pill pill-purple inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-white font-black text-sm cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Try Again</span>
                    </button>
                  )}

                  {allMasterySolved && !masteryFeedback?.ok && (
                    <button
                      type="button"
                      onClick={() => setStage('assessment')}
                      className="adventure-pill pill-gold inline-flex items-center gap-2 px-7 py-2.5 rounded-full font-black text-sm cursor-pointer"
                    >
                      <span>Start Assessment</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              )}
            </div>
          </section>
        )}

        {/* ============================================================== */}
        {/* STAGE 4: CHAPTER ASSESSMENT (Gilded Quiz Card + Summary)       */}
        {/* ============================================================== */}
        {stage === 'assessment' && (
          <section className="max-w-4xl w-full mx-auto space-y-3 animate-pop-in">
            {!quizFinished && activeQuestion ? (
              <>
                {/* Top Assessment Progress Ribbon */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 px-1">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-b from-[#1D4ED8] to-[#0F2B66] border-2 border-[#FDE047] text-white text-xs sm:text-sm font-black shadow-md">
                    <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-b from-[#FEF08A] to-[#F59E0B] border border-white inline-block" />
                    <span>
                      Question {qIndex + 1} of {quizQuestions.length}
                    </span>
                  </div>

                  <div className="flex-1 min-w-[140px] max-w-xs h-3 rounded-full bg-[#FFFDF5]/90 overflow-hidden border-2 border-[#A67638] shadow-inner">
                    <div
                      className="h-full bg-gradient-to-r from-[#F59E0B] via-[#FACC15] to-[#10B981] transition-all smooth-expo"
                      style={{ width: `${(answeredCount / quizQuestions.length) * 100}%` }}
                    />
                  </div>

                  <span className="text-xs font-black text-emerald-950 bg-gradient-to-b from-[#D1FAE5] to-[#6EE7B7] border-2 border-[#065F46] px-3.5 py-1 rounded-full shadow-xs tabular-nums">
                    Goal: {passingScore}% • Score: {correctCount}/{answeredCount}
                  </span>
                </div>

                {/* Gilded Assessment Question Card */}
                <UnrolledScroll
                  title={`Assessment • Item ${qIndex + 1}`}
                  badge={chapter.manipulativeName}
                  compact
                >
                  <div className="space-y-3.5">
                    <div className="space-y-1.5">
                      <h2 className="text-base sm:text-xl font-black text-[#0F2B66] leading-snug">
                        {activeQuestion.prompt}
                      </h2>

                      <button
                        type="button"
                        onClick={() => setShowClue((c) => !c)}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1D4ED8] hover:text-[#0F2B66] cursor-pointer"
                      >
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>{showClue ? 'Hide Clue' : 'Show Clue'}</span>
                      </button>

                      {showClue && (
                        <p className="text-xs sm:text-sm text-[#451A03] bg-[#FEF3C7]/90 border border-[#D97706]/50 px-3.5 py-2 rounded-xl font-semibold animate-pop-in">
                          <strong className="text-[#92400E]">Clue:</strong> {activeQuestion.clue}
                        </p>
                      )}
                    </div>

                    {/* Visual Manipulative & Ivory Radio Option Pills */}
                    <div
                      className={`grid gap-4 items-center ${
                        activeQuestion.type !== 'mcq' && activeQuestion.type !== 'wheel-set'
                          ? 'grid-cols-1 md:grid-cols-12'
                          : 'grid-cols-1'
                      }`}
                    >
                      {activeQuestion.type === 'wheel-read' && (
                        <div className="md:col-span-5 flex justify-center">
                          <AngleWheel angle={activeQuestion.shownDeg} readOnly compact showTour={false} />
                        </div>
                      )}

                      {activeQuestion.type === 'polygon-visual' && (
                        <div className="md:col-span-5 flex justify-center">
                          <PolySticks readOnlySides={activeQuestion.sides} compact showReferenceChart={false} />
                        </div>
                      )}

                      {activeQuestion.type === 'board-visual' && (
                        <div className="md:col-span-5 flex justify-center">
                          <PolygonBoard readOnlySides={activeQuestion.sides} compact />
                        </div>
                      )}

                      {activeQuestion.type === 'wheel-set' && (
                        <div className="flex flex-col items-center">
                          <AngleWheel
                            angle={quizWheelAngle}
                            onChange={setQuizWheelAngle}
                            readOnly={itemSubmitted}
                            compact
                            showTour={false}
                            hideClassification
                            hidePresets
                          />
                        </div>
                      )}

                      {activeQuestion.type !== 'wheel-set' && (
                        <div
                          className={`${
                            activeQuestion.type !== 'mcq'
                              ? 'md:col-span-7 space-y-2.5'
                              : 'grid grid-cols-1 sm:grid-cols-2 gap-2.5'
                          }`}
                          role="radiogroup"
                          aria-label="Answer choices"
                        >
                          {activeQuestion.options.map((opt, idx) => {
                            const isSelected = selectedOption === idx;
                            const isRight = activeQuestion.answerIndex === idx;
                            let style =
                              'bg-[#FFFDF8]/95 border-2 border-[#CFA96D] hover:border-[#2563EB] hover:bg-white hover:-translate-y-0.5 text-[#1E293B] shadow-2xs';
                            if (itemSubmitted) {
                              if (isRight) {
                                style =
                                  'bg-emerald-50 border-2 border-emerald-500 text-emerald-950 shadow-sm';
                              } else if (isSelected && !isRight) {
                                style = 'bg-rose-50 border-2 border-rose-400 text-rose-900';
                              } else {
                                style = 'bg-[#FAF3E0]/70 border border-[#DFC99B] text-slate-400';
                              }
                            } else if (isSelected) {
                              style =
                                'bg-gradient-to-r from-[#EFF6FF] to-[#DBEAFE] border-2 border-[#2563EB] text-[#0F2B66] shadow-md scale-[1.01]';
                            }

                            return (
                              <button
                                key={idx}
                                type="button"
                                role="radio"
                                aria-checked={isSelected}
                                disabled={itemSubmitted}
                                onClick={() => setSelectedOption(idx)}
                                className={`w-full px-4 py-2.5 rounded-full text-left font-extrabold text-sm transition-all smooth-expo flex items-center gap-3 ${style} ${
                                  itemSubmitted ? 'cursor-default' : 'cursor-pointer'
                                }`}
                              >
                                <span
                                  className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-black shrink-0 transition-colors ${
                                    itemSubmitted && isRight
                                      ? 'bg-emerald-600 border-emerald-700 text-white'
                                      : itemSubmitted && isSelected && !isRight
                                      ? 'bg-rose-500 border-rose-700 text-white'
                                      : isSelected
                                      ? 'bg-[#2563EB] border-[#1E3A8A] text-white'
                                      : 'bg-gradient-to-b from-[#FFFDF7] to-[#F7E5B8] border-[#B48246] text-[#5C2D0C]'
                                  }`}
                                >
                                  {itemSubmitted && isRight ? (
                                    <Check className="w-3.5 h-3.5" strokeWidth={3} />
                                  ) : itemSubmitted && isSelected && !isRight ? (
                                    '✕'
                                  ) : (
                                    String.fromCharCode(65 + idx)
                                  )}
                                </span>
                                <span className="leading-snug">{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Instant Feedback Explanation Box */}
                    {itemSubmitted && (
                      <div
                        className={`p-3.5 rounded-2xl border-2 animate-pop-in space-y-1 ${
                          itemCorrect
                            ? 'bg-emerald-50/95 border-emerald-500 text-emerald-950'
                            : 'bg-rose-50/95 border-rose-400 text-rose-950'
                        }`}
                      >
                        <div className="font-black text-sm flex items-center gap-2">
                          {itemCorrect ? (
                            <>
                              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                              <span>Correct!</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-5 h-5 text-rose-600" />
                              <span>Not quite — here is why:</span>
                            </>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm font-semibold opacity-95">{activeQuestion.explanation}</p>
                      </div>
                    )}
                  </div>
                </UnrolledScroll>

                {/* Bottom Row: Rolled Mini-Parchment Scroll Reminder + Submit / Next */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
                  <div className="mini-scroll-note inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-[#5C2D0C] text-xs font-black">
                    <Star className="w-4 h-4 text-[#D97706] fill-[#FACC15] shrink-0" />
                    <span>
                      {chapter.id < 3
                        ? `Score ≥ ${passingScore}% to unlock Chapter ${chapter.id + 1} on your route to the UCLM Student Lounge!`
                        : 'Complete all sections to unlock the UCLM Student Lounge Final Challenge!'}
                    </span>
                  </div>

                  <div>
                    {!itemSubmitted ? (
                      <button
                        type="button"
                        disabled={activeQuestion.type !== 'wheel-set' && selectedOption === null}
                        onClick={handleSubmitQuizItem}
                        className="adventure-pill pill-blue px-7 py-2.5 rounded-full text-white font-black text-sm sm:text-base transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Submit Answer
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleNextQuizItem}
                        className="adventure-pill pill-gold inline-flex items-center gap-2 px-8 py-2.5 rounded-full font-black text-sm sm:text-base cursor-pointer"
                      >
                        <span>{qIndex + 1 < quizQuestions.length ? 'Next' : 'Finish & Save'}</span>
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </div>
              </>
            ) : (
              /* ASSESSMENT SUMMARY SCROLL */
              <UnrolledScroll
                title={`Chapter ${chapter.id} Assessment Results`}
                badge={`Trial #${latestTrialResult?.attemptNumber || 1}`}
              >
                <div className="space-y-5 animate-pop-in">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={trophyIconUrl}
                        alt="Trophy"
                        className="w-18 sm:w-22 h-auto animate-icon-float drop-shadow-md pointer-events-none shrink-0"
                        draggable={false}
                      />
                      <div className="space-y-1">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3.5 py-0.5 rounded-full text-xs font-black border-2 ${
                            latestTrialResult?.passed
                              ? 'bg-emerald-100 border-emerald-500 text-emerald-900'
                              : 'bg-rose-100 border-rose-400 text-rose-900'
                          }`}
                        >
                          {latestTrialResult?.passed ? (
                            <>
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>CHAPTER {chapter.id} PASSED</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-3.5 h-3.5" />
                              <span>KEEP PRACTICING</span>
                            </>
                          )}
                        </span>

                        <h2 className="text-xl sm:text-2xl font-black text-[#0F2B66]">
                          You scored {latestTrialResult?.score} / {latestTrialResult?.total} (
                          {latestTrialResult?.percentage}%)
                        </h2>
                        <p className="text-xs sm:text-sm text-[#784719] font-bold">
                          Class Passing Threshold: <strong className="text-[#0F2B66]">{passingScore}%</strong> • Logged live to Teacher Dashboard.
                        </p>
                      </div>
                    </div>

                    <div
                      className={`parchment-inset px-5 py-3 rounded-2xl text-4xl sm:text-5xl font-black tabular-nums ${
                        latestTrialResult?.passed ? 'text-emerald-700' : 'text-rose-600'
                      }`}
                    >
                      {latestTrialResult?.percentage}%
                    </div>
                  </div>

                  {latestTrialResult?.passed ? (
                    <div className="p-4 rounded-2xl bg-emerald-50/95 border-2 border-emerald-400 text-emerald-950 text-sm space-y-1">
                      <div className="font-black">
                        {chapter.id < 3
                          ? `Chapter ${chapter.id + 1} is now unlocked!`
                          : 'Final Challenge Unlocked: Chart Your Own Map to the UCLM Student Lounge!'}
                      </div>
                      <p className="text-xs text-emerald-800 font-semibold">
                        Advance right away or retake the assessment to raise your best score.
                      </p>
                    </div>
                  ) : (
                    <div className="parchment-inset p-4 rounded-2xl text-[#451A03] text-sm space-y-2">
                      <div className="font-black text-[#92400E]">Targeted Review Tips Before Retrying:</div>
                      <ul className="list-disc pl-5 text-xs space-y-1 font-bold text-[#5C3A18]">
                        {chapter.intro.objectives.map((o, idx) => (
                          <li key={idx}>{o}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="space-y-2">
                    <h3 className="text-xs font-black uppercase tracking-wider text-[#8B5A2B]">
                      Your Chapter {chapter.id} Trial History
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {(student.trials?.[chapter.id] || []).map((t) => (
                        <div
                          key={t.attemptNumber}
                          className={`px-3.5 py-1 rounded-full text-xs font-extrabold border-2 tabular-nums ${
                            t.passed
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                              : 'parchment-chip'
                          }`}
                        >
                          Attempt #{t.attemptNumber}: {t.score}/{t.total} ({t.percentage}%){' '}
                          {t.passed ? '• PASS' : '• FAIL'}
                        </div>
                      ))}
                    </div>
                  </div>

                  {(() => {
                    const nextChapterUnlocked = (student.unlockedChapter || 1) > chapter.id;
                    const isChapter3Done = chapter.id === 3 && (student.unlockedChapter || 1) >= 4;
                    const canAdvance = nextChapterUnlocked || isChapter3Done;
                    return (
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t-2 border-[#DFC28C]">
                        <button
                          type="button"
                          onClick={handleStartRetake}
                          className="adventure-pill pill-purple inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white font-black text-sm cursor-pointer"
                        >
                          <RefreshCw className="w-4 h-4" />
                          <span>{canAdvance ? 'Retake Assessment' : 'Try Again'}</span>
                        </button>

                        {canAdvance && (
                          <button
                            type="button"
                            onClick={() => (chapter.id < 3 ? onGoToChapter(chapter.id + 1) : onGoToFinale())}
                            className="adventure-pill pill-gold inline-flex items-center gap-2 px-7 py-2.5 rounded-full font-black text-sm sm:text-base cursor-pointer"
                          >
                            <span>
                              {chapter.id < 3
                                ? `Continue to Chapter ${chapter.id + 1}`
                                : 'Enter Student Lounge Challenge'}
                            </span>
                            <ArrowRight className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                    );
                  })()}
                </div>
              </UnrolledScroll>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
