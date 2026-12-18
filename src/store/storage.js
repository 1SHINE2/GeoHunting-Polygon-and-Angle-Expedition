// Plug-and-play persistence layer (LocalStorage adapter with JSON export/import).
// Designed cleanly so it can be swapped for Firebase/Supabase async providers without changing UI components.

const STORAGE_KEY = 'geohunting_expedition_v1';

const createSeedData = () => {
  const now = new Date();
  const minsAgo = (m) => new Date(now.getTime() - m * 60000).toISOString();

  return {
    version: 1,
    activeSession: null, // { role: 'teacher' | 'student', studentId?: string, classCode?: string }
    classes: [
      {
        code: 'GEO-7A-2026',
        name: 'Grade 7 - Archimedes (Q1 Geometry)',
        teacherName: 'Mr. Jericho Ygot',
        passingScore: 75,
        createdAt: minsAgo(4320),
      },
    ],
    students: [
      {
        studentId: '2026-0701',
        fullName: 'Maya Santos',
        classCode: 'GEO-7A-2026',
        unlockedChapter: 2,
        finaleCompleted: false,
        introDone: { 1: true, 2: true, 3: false },
        sandboxDone: { 1: true, 2: false, 3: false },
        masteryDone: { 1: true, 2: false, 3: false },
        registeredAt: minsAgo(2880),
        lastActiveAt: minsAgo(45),
        trials: {
          1: [
            {
              attemptNumber: 1,
              score: 8,
              total: 12,
              percentage: 67,
              passed: false,
              passingThreshold: 75,
              timestamp: minsAgo(180),
            },
            {
              attemptNumber: 2,
              score: 11,
              total: 12,
              percentage: 92,
              passed: true,
              passingThreshold: 75,
              timestamp: minsAgo(45),
            },
          ],
          2: [],
          3: [],
        },
      },
      {
        studentId: '2026-0702',
        fullName: 'Gabriel Reyes',
        classCode: 'GEO-7A-2026',
        unlockedChapter: 4,
        finaleCompleted: true,
        introDone: { 1: true, 2: true, 3: true },
        sandboxDone: { 1: true, 2: true, 3: true },
        masteryDone: { 1: true, 2: true, 3: true },
        registeredAt: minsAgo(3600),
        lastActiveAt: minsAgo(120),
        trials: {
          1: [
            {
              attemptNumber: 1,
              score: 10,
              total: 12,
              percentage: 83,
              passed: true,
              passingThreshold: 75,
              timestamp: minsAgo(1440),
            },
          ],
          2: [
            {
              attemptNumber: 1,
              score: 11,
              total: 12,
              percentage: 92,
              passed: true,
              passingThreshold: 75,
              timestamp: minsAgo(720),
            },
          ],
          3: [
            {
              attemptNumber: 1,
              score: 10,
              total: 12,
              percentage: 83,
              passed: true,
              passingThreshold: 75,
              timestamp: minsAgo(130),
            },
          ],
        },
      },
    ],
  };
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = createSeedData();
      saveState(seeded);
      return seeded;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.classes) || !Array.isArray(parsed.students)) {
      const seeded = createSeedData();
      saveState(seeded);
      return seeded;
    }
    return parsed;
  } catch {
    return createSeedData();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Failed to persist GeoHunting state:', err);
  }
  return state;
}

export function resetAllData() {
  const seeded = createSeedData();
  return saveState(seeded);
}

export function exportStateJSON(state) {
  return JSON.stringify(state, null, 2);
}

export function importStateJSON(jsonString, preserveSession = null) {
  const parsed = JSON.parse(jsonString);
  if (
    !parsed ||
    !Array.isArray(parsed.classes) ||
    !Array.isArray(parsed.students) ||
    !parsed.classes.every((c) => c && typeof c.code === 'string') ||
    !parsed.students.every((s) => s && typeof s.studentId === 'string' && typeof s.classCode === 'string')
  ) {
    throw new Error('Invalid GeoHunting backup file structure.');
  }
  return saveState({
    ...parsed,
    activeSession: preserveSession,
  });
}

export function generateClassCode(prefix = 'GEO') {
  const cleanPrefix = (prefix || 'GEO').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4) || 'GEO';
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `${cleanPrefix}-7-${suffix}`;
}

export function createClassRoom(state, { code, name, teacherName, passingScore }) {
  const normalizedCode = (code || '').trim().toUpperCase().replace(/\s+/g, '-');
  if (!normalizedCode) {
    throw new Error('Class code cannot be empty.');
  }
  if (!(name || '').trim()) {
    throw new Error('Section / Class Name cannot be empty.');
  }
  if (state.classes.some((c) => c.code.toUpperCase() === normalizedCode)) {
    throw new Error(`Class code "${normalizedCode}" already exists.`);
  }
  const newClass = {
    code: normalizedCode,
    name: name.trim(),
    teacherName: (teacherName || '').trim() || 'Geometry Teacher',
    passingScore: Math.min(100, Math.max(50, Number(passingScore) || 75)),
    createdAt: new Date().toISOString(),
  };
  return saveState({
    ...state,
    classes: [newClass, ...state.classes],
  });
}

export function updateClassPassingScore(state, classCode, passingScore) {
  const clamped = Math.min(100, Math.max(50, Number(passingScore) || 75));
  return saveState({
    ...state,
    classes: state.classes.map((c) =>
      c.code === classCode ? { ...c, passingScore: clamped } : c
    ),
  });
}

export function registerOrLoginStudent(state, { fullName, studentId, classCode }) {
  const cleanCode = (classCode || '').trim().toUpperCase();
  const cleanId = (studentId || '').trim();
  const cleanName = (fullName || '').trim();

  if (!cleanName || !cleanId || !cleanCode) {
    throw new Error('Please fill in your Full Name, Student ID, and Class Code.');
  }

  const matchedClass = state.classes.find((c) => c.code.toUpperCase() === cleanCode);
  if (!matchedClass) {
    throw new Error(`Class Code "${cleanCode}" was not found. Ask your teacher for an active Class Code.`);
  }

  const existingIndex = state.students.findIndex(
    (s) => s.studentId.toLowerCase() === cleanId.toLowerCase() && s.classCode.toUpperCase() === cleanCode
  );

  const nowIso = new Date().toISOString();
  let updatedStudents;
  let activeStudent;

  if (existingIndex >= 0) {
    const existing = state.students[existingIndex];
    const normalizedExisting = existing.fullName.trim().replace(/\s+/g, ' ').toLowerCase();
    const normalizedInput = cleanName.replace(/\s+/g, ' ').toLowerCase();
    if (normalizedExisting !== normalizedInput) {
      throw new Error(
        `Student ID "${existing.studentId}" is already registered to "${existing.fullName}" in ${matchedClass.code}. Use your own Student ID or matching name.`
      );
    }
    activeStudent = {
      ...existing,
      lastActiveAt: nowIso,
    };
    updatedStudents = state.students.map((s, idx) => (idx === existingIndex ? activeStudent : s));
  } else {
    activeStudent = {
      studentId: cleanId,
      fullName: cleanName,
      classCode: matchedClass.code,
      unlockedChapter: 1,
      finaleCompleted: false,
      introDone: { 1: false, 2: false, 3: false },
      sandboxDone: { 1: false, 2: false, 3: false },
      masteryDone: { 1: false, 2: false, 3: false },
      registeredAt: nowIso,
      lastActiveAt: nowIso,
      trials: { 1: [], 2: [], 3: [] },
    };
    updatedStudents = [activeStudent, ...state.students];
  }

  const nextState = saveState({
    ...state,
    students: updatedStudents,
    activeSession: {
      role: 'student',
      studentId: activeStudent.studentId,
      classCode: matchedClass.code,
    },
  });

  return { state: nextState, student: activeStudent, classInfo: matchedClass };
}

export function markChapterStage(state, studentId, classCode, chapterNum, stageKey) {
  const nextStudents = state.students.map((s) => {
    if (s.studentId !== studentId || s.classCode !== classCode) return s;
    if (stageKey === 'intro') {
      return {
        ...s,
        lastActiveAt: new Date().toISOString(),
        introDone: { ...s.introDone, [chapterNum]: true },
      };
    }
    if (stageKey === 'sandbox') {
      return {
        ...s,
        lastActiveAt: new Date().toISOString(),
        sandboxDone: { ...(s.sandboxDone || {}), [chapterNum]: true },
      };
    }
    if (stageKey === 'mastery') {
      return {
        ...s,
        lastActiveAt: new Date().toISOString(),
        masteryDone: { ...s.masteryDone, [chapterNum]: true },
      };
    }
    return s;
  });

  return saveState({ ...state, students: nextStudents });
}

export function recordAssessmentTrial(state, { studentId, classCode, chapterNum, score, total }) {
  const cls = state.classes.find((c) => c.code === classCode);
  const passingThreshold = cls ? cls.passingScore : 75;
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const passed = percentage >= passingThreshold;
  const timestamp = new Date().toISOString();

  let recordedTrial = null;

  const nextStudents = state.students.map((s) => {
    if (s.studentId !== studentId || s.classCode !== classCode) return s;
    const prevTrials = (s.trials && s.trials[chapterNum]) || [];
    recordedTrial = {
      attemptNumber: prevTrials.length + 1,
      score,
      total,
      percentage,
      passed,
      passingThreshold,
      timestamp,
    };

    const nextUnlocked = passed
      ? Math.max(s.unlockedChapter || 1, chapterNum + 1)
      : s.unlockedChapter || 1;

    return {
      ...s,
      lastActiveAt: timestamp,
      unlockedChapter: nextUnlocked,
      trials: {
        ...s.trials,
        [chapterNum]: [...prevTrials, recordedTrial],
      },
    };
  });

  const nextState = saveState({ ...state, students: nextStudents });
  return { state: nextState, trial: recordedTrial };
}

export function markFinaleCompleted(state, studentId, classCode) {
  const nextStudents = state.students.map((s) => {
    if (s.studentId !== studentId || s.classCode !== classCode) return s;
    return {
      ...s,
      finaleCompleted: true,
      lastActiveAt: new Date().toISOString(),
    };
  });
  return saveState({ ...state, students: nextStudents });
}

export function getStudentCurrentChapterLabel(student) {
  if (!student) return 'Chapter 1';
  if (student.finaleCompleted) return 'Completed';
  if (student.unlockedChapter >= 4) return 'Finale Ready';
  return `Chapter ${student.unlockedChapter}`;
}
