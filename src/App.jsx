import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import {
  createClassRoom,
  importStateJSON,
  loadState,
  markChapterStage,
  markFinaleCompleted,
  recordAssessmentTrial,
  registerOrLoginStudent,
  resetAllData,
  saveState,
  updateClassPassingScore,
} from './store/storage';
import RoleGateway from './components/RoleGateway';
import BackStoryScreen from './components/BackStoryScreen';
import Chapter1IntroScreen from './components/Chapter1IntroScreen';
import Chapter1HubScreen from './components/Chapter1HubScreen';
import TeacherDashboard from './components/TeacherDashboard';
import ExpeditionMap from './components/ExpeditionMap';
import ChapterWorkspace from './components/ChapterWorkspace';
import PavilionFinale from './components/PavilionFinale';

function InnerFullscreenToggle() {
  const [fs, setFs] = useState(false);
  const [visible, setVisible] = useState(true);
  const timerRef = useRef(null);

  const scheduleHide = (delay = 2800) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setVisible(false), delay);
  };

  const toggle = async () => {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
      else await document.exitFullscreen();
    } catch {
      // Ignore if blocked
    }
  };

  useEffect(() => {
    scheduleHide(3000);
    const onFs = () => {
      setFs(Boolean(document.fullscreenElement));
      setVisible(true);
      scheduleHide(2400);
    };
    const onKey = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggle();
      }
    };
    document.addEventListener('fullscreenchange', onFs);
    window.addEventListener('keydown', onKey);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      document.removeEventListener('fullscreenchange', onFs);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div
      className="fixed bottom-0 right-0 z-40 w-48 h-20 flex items-end justify-end p-4"
      onMouseEnter={() => {
        if (timerRef.current) clearTimeout(timerRef.current);
        setVisible(true);
      }}
      onMouseLeave={() => scheduleHide(1600)}
    >
      <button
        type="button"
        onClick={toggle}
        title={fs ? 'Exit Full Screen (F)' : 'Enlarge to Full Screen (F)'}
        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white text-xs font-bold shadow-lg backdrop-blur-sm border border-white/20 cursor-pointer transition-all duration-300 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
        }`}
      >
        {fs ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
        <span>{fs ? 'Exit Full Screen (F)' : 'Full Screen (F)'}</span>
      </button>
    </div>
  );
}

export default function App() {
  const [appState, setAppState] = useState(() => loadState());
  const [view, setView] = useState(() => {
    const session = appState.activeSession;
    if (session?.role === 'teacher') return { name: 'teacher' };
    if (session?.role === 'student') return { name: 'map' };
    return { name: 'gateway' };
  });

  const activeStudent =
    appState.activeSession?.role === 'student'
      ? appState.students.find(
          (s) =>
            s.studentId === appState.activeSession.studentId &&
            s.classCode === appState.activeSession.classCode
        )
      : null;

  const activeClass = activeStudent
    ? appState.classes.find((c) => c.code === activeStudent.classCode)
    : null;

  const handleStudentLogin = (creds) => {
    const { state: nextState } = registerOrLoginStudent(appState, creds);
    setAppState(nextState);
    setView({ name: 'backstory' });
  };

  const handleTeacherEnter = () => {
    const nextState = saveState({
      ...appState,
      activeSession: { role: 'teacher' },
    });
    setAppState(nextState);
    setView({ name: 'teacher' });
  };

  const handleLogout = () => {
    const nextState = saveState({
      ...appState,
      activeSession: null,
    });
    setAppState(nextState);
    setView({ name: 'gateway' });
  };

  const handleCreateClass = (payload) => {
    const nextState = createClassRoom(appState, payload);
    setAppState(nextState);
  };

  const handleUpdatePassingScore = (classCode, score) => {
    const nextState = updateClassPassingScore(appState, classCode, score);
    setAppState(nextState);
  };

  const handleImportJSON = (jsonText) => {
    const nextState = importStateJSON(jsonText, appState.activeSession);
    setAppState(nextState);
  };

  const handleResetDemo = () => {
    const nextState = resetAllData();
    setAppState(nextState);
    setView({ name: 'teacher' });
  };

  const handleMarkStage = (chapterNum, stageKey) => {
    if (!activeStudent) return;
    const nextState = markChapterStage(
      appState,
      activeStudent.studentId,
      activeStudent.classCode,
      chapterNum,
      stageKey
    );
    setAppState(nextState);
  };

  const handleRecordAssessment = ({ chapterNum, score, total }) => {
    if (!activeStudent) return null;
    const { state: nextState, trial } = recordAssessmentTrial(appState, {
      studentId: activeStudent.studentId,
      classCode: activeStudent.classCode,
      chapterNum,
      score,
      total,
    });
    setAppState(nextState);
    return trial;
  };

  const handleCompleteFinale = () => {
    if (!activeStudent) return;
    const nextState = markFinaleCompleted(
      appState,
      activeStudent.studentId,
      activeStudent.classCode
    );
    setAppState(nextState);
  };

  if (view.name === 'teacher') {
    return (
      <>
        <TeacherDashboard
          state={appState}
          onBackHome={handleLogout}
          onCreateClass={handleCreateClass}
          onUpdatePassingScore={handleUpdatePassingScore}
          onImportJSON={handleImportJSON}
          onResetDemo={handleResetDemo}
        />
        <InnerFullscreenToggle />
      </>
    );
  }

  if (view.name === 'chapter' && activeStudent && view.chapterId <= (activeStudent.unlockedChapter || 1)) {
    return (
      <>
        <ChapterWorkspace
          key={`ch-${view.chapterId}-${view.initialStage || 'intro'}`}
          chapterId={view.chapterId}
          initialStage={view.initialStage || 'intro'}
          student={activeStudent}
          passingScore={activeClass?.passingScore ?? 75}
          onBackToMap={() => setView({ name: 'map' })}
          onBackToHub={() => setView({ name: 'chapter-hub', chapterId: view.chapterId })}
          onMarkStage={handleMarkStage}
          onRecordAssessment={handleRecordAssessment}
          onGoToChapter={(nextId) => setView({ name: 'chapter-hub', chapterId: nextId })}
          onGoToFinale={() => setView({ name: 'finale' })}
        />
        <InnerFullscreenToggle />
      </>
    );
  }

  if (view.name === 'finale' && activeStudent && (activeStudent.unlockedChapter || 1) >= 4) {
    return (
      <>
        <PavilionFinale
          student={activeStudent}
          onBackToMap={() => setView({ name: 'map' })}
          onCompleteFinale={handleCompleteFinale}
        />
        <InnerFullscreenToggle />
      </>
    );
  }

  if (view.name === 'backstory' && activeStudent) {
    return (
      <BackStoryScreen
        student={activeStudent}
        onContinueToLearning={() => setView({ name: 'map' })}
      />
    );
  }

  if (view.name === 'ch1-intro' && activeStudent) {
    return (
      <Chapter1IntroScreen
        onContinueToChapter1={() => setView({ name: 'ch1-hub' })}
      />
    );
  }

  if ((view.name === 'chapter-hub' || view.name === 'ch1-hub') && activeStudent) {
    const hubChapterId = view.chapterId || 1;
    return (
      <Chapter1HubScreen
        chapterId={hubChapterId}
        student={activeStudent}
        onSelectStage={(stageId) => setView({ name: 'chapter', chapterId: hubChapterId, initialStage: stageId })}
        onGoMap={() => setView({ name: 'map' })}
        onGoHome={handleLogout}
      />
    );
  }

  if (view.name === 'map' && activeStudent) {
    return (
      <>
        <ExpeditionMap
          student={activeStudent}
          classInfo={activeClass}
          onSelectChapter={(chapterId) => setView({ name: 'chapter-hub', chapterId })}
          onEnterFinale={() => setView({ name: 'finale' })}
          onViewBackstory={() => setView({ name: 'backstory' })}
          onLogout={handleLogout}
        />
        <InnerFullscreenToggle />
      </>
    );
  }

  return (
    <RoleGateway
      classes={appState.classes}
      onStudentLogin={handleStudentLogin}
      onTeacherEnter={handleTeacherEnter}
    />
  );
}
