import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppShell } from './components/AppShell';
import { AuthScreen } from './components/AuthScreen';
import { HomePage } from './components/HomePage';
import { MateriPage } from './components/MateriPage';
import { LatihanPage } from './components/LatihanPage';
import { AnalisisPage } from './components/AnalisisPage';
import { ProfilPage } from './components/ProfilPage';
import { HISTORY_CHAPTERS } from './data/materials';
import { QUIZ_PACKAGES } from './data/quizzes';
import { HISTORY_FLASHCARDS, HISTORY_TIMELINE } from './data/timelineAndFlashcards';
import type {
  AttemptRecord,
  PageId,
  QuizPackage,
  QuizQuestion,
  UserAnswerValue,
  UserProfile,
} from './types';
import { isQuestionCorrect } from './utils/scoring';

export type HtmlPageKind = 'login' | PageId;

const PAGE_FILE_MAP: Record<HtmlPageKind, string> = {
  login: './index.html',
  home: './home.html',
  materi: './materi.html',
  latihan: './latihan.html',
  analisis: './analisis.html',
  profil: './profil.html',
};

const STORAGE_KEYS = {
  AUTH: 'belajartka_auth_v3',
  USER: 'belajartka_user_v3',
  COMPLETED: 'belajartka_completed_v3',
  ATTEMPTS: 'belajartka_attempts_v3',
  NOTES: 'belajartka_notes_v3',
  FLASHCARDS: 'belajartka_flashcards_v3',
  STARRED: 'belajartka_starred_v3',
  STUDY_DAYS: 'belajartka_studydays_v3',
  CUSTOM_PACKAGES: 'belajartka_custom_pkgs_v3',
  ACTIVE_SESSION: 'belajartka_active_quiz_v3',
};

const DEFAULT_USER: UserProfile = {
  name: '',
  email: '',
  school: '',
  classLabel: '',
  nisn: '',
  activeGrade: '',
  targetScore: null,
  dailyReminder: false,
  autoShowExplanation: false,
  streakDays: 0,
  studyHours: 0,
};

const INITIAL_COMPLETED_SECTIONS: Record<string, boolean> = {};
const INITIAL_ATTEMPTS: AttemptRecord[] = [];
const INITIAL_STUDY_DAYS: number[] = [];

interface SavedActiveSession {
  activePackageId: string;
  currentQuestionIdx: number;
  answers: Record<string, UserAnswerValue>;
  flaggedQuestions: Record<string, boolean>;
  quizTimerSeconds: number;
  quizStartedAtMs: number;
}

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveToStorage<T>(key: string, val: T) {
  try {
    window.localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // ignore storage errors
  }
}

function getUrlParams() {
  try {
    return new URLSearchParams(window.location.search);
  } catch {
    return new URLSearchParams();
  }
}

function goToHtmlPage(target: string) {
  window.location.href = target;
}

export function App({ initialPage = 'login' }: { initialPage?: HtmlPageKind }) {
  const urlParams = useMemo(() => getUrlParams(), []);

  const [user, setUser] = useState<UserProfile>(() =>
    loadFromStorage<UserProfile>(STORAGE_KEYS.USER, DEFAULT_USER)
  );
  const [completedSections, setCompletedSections] = useState<Record<string, boolean>>(() =>
    loadFromStorage<Record<string, boolean>>(STORAGE_KEYS.COMPLETED, INITIAL_COMPLETED_SECTIONS)
  );
  const [attempts, setAttempts] = useState<AttemptRecord[]>(() =>
    loadFromStorage<AttemptRecord[]>(STORAGE_KEYS.ATTEMPTS, INITIAL_ATTEMPTS)
  );
  const [notesByChapter, setNotesByChapter] = useState<Record<string, string>>(() =>
    loadFromStorage<Record<string, string>>(STORAGE_KEYS.NOTES, {})
  );
  const [masteredFlashcards, setMasteredFlashcards] = useState<Record<string, boolean>>(() =>
    loadFromStorage<Record<string, boolean>>(STORAGE_KEYS.FLASHCARDS, {})
  );
  const [starredQuestions, setStarredQuestions] = useState<Record<string, boolean>>(() =>
    loadFromStorage<Record<string, boolean>>(STORAGE_KEYS.STARRED, {})
  );
  const [studyDays, setStudyDays] = useState<number[]>(() =>
    loadFromStorage<number[]>(STORAGE_KEYS.STUDY_DAYS, INITIAL_STUDY_DAYS)
  );
  const [customPackages, setCustomPackages] = useState<QuizPackage[]>(() =>
    loadFromStorage<QuizPackage[]>(STORAGE_KEYS.CUSTOM_PACKAGES, [])
  );

  const activePage: PageId = initialPage === 'login' ? 'home' : initialPage;

  const initialBabParam = urlParams.get('bab');
  const initialTabParam = urlParams.get('tab');
  const initialPaketParam = urlParams.get('paket');
  const initialReviewParam = urlParams.get('review');

  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(initialBabParam);
  const [materiInitialTab, setMateriInitialTab] = useState<'bab' | 'linimasa' | 'flashcard'>(
    initialTabParam === 'linimasa' || initialTabParam === 'flashcard' ? initialTabParam : 'bab'
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [unreadNotifCount, setUnreadNotifCount] = useState<number>(1);

  const allPackages = useMemo(() => [...QUIZ_PACKAGES, ...customPackages], [customPackages]);

  const savedSession = useMemo(
    () => loadFromStorage<SavedActiveSession | null>(STORAGE_KEYS.ACTIVE_SESSION, null),
    []
  );

  const initialReviewAttemptObj = useMemo(() => {
    if (!initialReviewParam) return null;
    return attempts.find((a) => a.id === initialReviewParam) ?? null;
  }, [initialReviewParam, attempts]);

  const initialRequestedPkg = useMemo(() => {
    if (!initialPaketParam) return null;
    return allPackages.find((p) => p.id === initialPaketParam) ?? null;
  }, [initialPaketParam, allPackages]);

  const [activePackageId, setActivePackageId] = useState<string | null>(() => {
    if (initialReviewAttemptObj) return initialReviewAttemptObj.packageId;
    if (initialRequestedPkg) return initialRequestedPkg.id;
    return savedSession?.activePackageId ?? null;
  });

  const [latihanMode, setLatihanMode] = useState<'select' | 'active' | 'review'>(() => {
    if (initialReviewAttemptObj) return 'review';
    if (initialRequestedPkg) return 'active';
    return savedSession ? 'active' : 'select';
  });

  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(() => {
    if (initialRequestedPkg || initialReviewAttemptObj) return 0;
    return savedSession?.currentQuestionIdx ?? 0;
  });

  const [answers, setAnswers] = useState<Record<string, UserAnswerValue>>(() => {
    if (initialReviewAttemptObj) return initialReviewAttemptObj.answers;
    if (initialRequestedPkg) return {};
    return savedSession?.answers ?? {};
  });

  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<string, boolean>>(() => {
    if (initialRequestedPkg || initialReviewAttemptObj) return {};
    return savedSession?.flaggedQuestions ?? {};
  });

  const [quizTimerSeconds, setQuizTimerSeconds] = useState<number | null>(() => {
    if (initialReviewAttemptObj) return null;
    if (initialRequestedPkg) return initialRequestedPkg.durationMinutes * 60;
    return savedSession?.quizTimerSeconds ?? null;
  });

  const [quizStartedAtMs, setQuizStartedAtMs] = useState<number | null>(() => {
    if (initialReviewAttemptObj) return null;
    if (initialRequestedPkg) return Date.now();
    return savedSession?.quizStartedAtMs ?? null;
  });

  const [reviewAttempt, setReviewAttempt] = useState<AttemptRecord | null>(initialReviewAttemptObj);

  useEffect(() => saveToStorage(STORAGE_KEYS.USER, user), [user]);
  useEffect(() => saveToStorage(STORAGE_KEYS.COMPLETED, completedSections), [completedSections]);
  useEffect(() => saveToStorage(STORAGE_KEYS.ATTEMPTS, attempts), [attempts]);
  useEffect(() => saveToStorage(STORAGE_KEYS.NOTES, notesByChapter), [notesByChapter]);
  useEffect(() => saveToStorage(STORAGE_KEYS.FLASHCARDS, masteredFlashcards), [masteredFlashcards]);
  useEffect(() => saveToStorage(STORAGE_KEYS.STARRED, starredQuestions), [starredQuestions]);
  useEffect(() => saveToStorage(STORAGE_KEYS.STUDY_DAYS, studyDays), [studyDays]);
  useEffect(() => saveToStorage(STORAGE_KEYS.CUSTOM_PACKAGES, customPackages), [customPackages]);

  useEffect(() => {
    if (initialPage !== 'latihan') return;
    if (latihanMode === 'active' && activePackageId && quizTimerSeconds !== null && quizStartedAtMs) {
      saveToStorage<SavedActiveSession>(STORAGE_KEYS.ACTIVE_SESSION, {
        activePackageId,
        currentQuestionIdx,
        answers,
        flaggedQuestions,
        quizTimerSeconds,
        quizStartedAtMs,
      });
    } else if (latihanMode !== 'active') {
      try {
        window.localStorage.removeItem(STORAGE_KEYS.ACTIVE_SESSION);
      } catch {
        // ignore
      }
    }
  }, [
    initialPage,
    latihanMode,
    activePackageId,
    currentQuestionIdx,
    answers,
    flaggedQuestions,
    quizTimerSeconds,
    quizStartedAtMs,
  ]);

  const activePackage = useMemo(
    () => allPackages.find((p) => p.id === activePackageId) ?? null,
    [allPackages, activePackageId]
  );

  const handleSubmitQuiz = useCallback(() => {
    if (!activePackage) return;

    let correctCount = 0;
    activePackage.questions.forEach((q) => {
      if (isQuestionCorrect(q, answers[q.id])) {
        correctCount += 1;
      }
    });

    const totalQuestions = activePackage.questions.length;
    const score = Math.round((correctCount / totalQuestions) * 100);
    const elapsedSec = quizStartedAtMs
      ? Math.max(10, Math.round((Date.now() - quizStartedAtMs) / 1000))
      : activePackage.durationMinutes * 60 - (quizTimerSeconds ?? 0);

    const newAttempt: AttemptRecord = {
      id: `attempt-${Date.now()}`,
      packageId: activePackage.id,
      packageTitle: `${activePackage.code}: ${activePackage.title}`,
      eraKey: activePackage.eraKey,
      dateIso: new Date().toISOString(),
      score,
      correctCount,
      totalQuestions,
      durationSeconds: elapsedSec,
      answers: { ...answers },
    };

    const todayNum = 12;
    setAttempts((prev) => [...prev, newAttempt]);
    setStudyDays((prev) => {
      const next = prev.includes(todayNum) ? prev : [...prev, todayNum].sort((a, b) => a - b);
      setUser((u) => ({
        ...u,
        streakDays: next.length,
        studyHours: Number((u.studyHours + Math.max(0.1, elapsedSec / 3600)).toFixed(1)),
      }));
      return next;
    });
    setReviewAttempt(newAttempt);
    setQuizTimerSeconds(null);
    setQuizStartedAtMs(null);
    setLatihanMode('review');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePackage, answers, quizStartedAtMs, quizTimerSeconds]);

  const submitQuizRef = useRef(handleSubmitQuiz);
  useEffect(() => {
    submitQuizRef.current = handleSubmitQuiz;
  }, [handleSubmitQuiz]);

  useEffect(() => {
    if (initialPage !== 'latihan' || latihanMode !== 'active' || quizTimerSeconds === null) return;
    if (quizTimerSeconds <= 0) {
      submitQuizRef.current();
      return;
    }
    const timer = window.setInterval(() => {
      setQuizTimerSeconds((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [initialPage, latihanMode, quizTimerSeconds]);

  const currentAvgScore = useMemo(() => {
    if (attempts.length === 0) return 0;
    const avg = attempts.reduce((sum, a) => sum + a.score, 0) / attempts.length;
    return Number(avg.toFixed(1));
  }, [attempts]);

  const handleLogin = (payload: {
    name?: string;
    email: string;
    grade?: '' | 'Kelas 10 SMA' | 'Kelas 11 SMA' | 'Kelas 12 SMA';
  }) => {
    const cleanEmail = payload.email.trim();
    const cleanName = payload.name?.trim() || '';

    const nextUser: UserProfile = {
      ...user,
      name: cleanName || user.name,
      email: cleanEmail || user.email,
      activeGrade: payload.grade || user.activeGrade,
      classLabel:
        user.classLabel ||
        (payload.grade ? `${payload.grade.replace(' SMA', '')}` : ''),
    };
    saveToStorage(STORAGE_KEYS.USER, nextUser);
    saveToStorage(STORAGE_KEYS.AUTH, true);
    setUser(nextUser);
    goToHtmlPage(PAGE_FILE_MAP.home);
  };

  const handleLogout = () => {
    saveToStorage(STORAGE_KEYS.AUTH, false);
    try {
      window.localStorage.removeItem(STORAGE_KEYS.ACTIVE_SESSION);
    } catch {
      // ignore
    }
    goToHtmlPage(PAGE_FILE_MAP.login);
  };

  const handleNavigate = (page: PageId) => {
    if (page === activePage) {
      if (page === 'materi') setSelectedChapterId(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    goToHtmlPage(PAGE_FILE_MAP[page]);
  };

  const handleUpdateTargetScore = (newTarget: number | null) => {
    setUser((prev) => ({
      ...prev,
      targetScore: newTarget,
    }));
  };

  const handleOpenChapter = (chapterId: string) => {
    if (activePage === 'materi') {
      setSelectedChapterId(chapterId);
      setMateriInitialTab('bab');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    goToHtmlPage(`./materi.html?bab=${encodeURIComponent(chapterId)}`);
  };

  const handleOpenMateriTab = (tab: 'bab' | 'linimasa' | 'flashcard') => {
    if (activePage === 'materi') {
      setSelectedChapterId(null);
      setMateriInitialTab(tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    goToHtmlPage(`./materi.html?tab=${encodeURIComponent(tab)}`);
  };

  const handleStartPackage = useCallback(
    (pkgId: string) => {
      if (activePage === 'latihan') {
        const pkg = allPackages.find((p) => p.id === pkgId);
        if (!pkg) return;
        setActivePackageId(pkg.id);
        setAnswers({});
        setFlaggedQuestions({});
        setCurrentQuestionIdx(0);
        setReviewAttempt(null);
        setQuizTimerSeconds(pkg.durationMinutes * 60);
        setQuizStartedAtMs(Date.now());
        setLatihanMode('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      goToHtmlPage(`./latihan.html?paket=${encodeURIComponent(pkgId)}`);
    },
    [activePage, allPackages]
  );

  const handleStartCustomRandomQuiz = useCallback((eraFilter: 'semua' | QuizPackage['eraKey']) => {
    const pool: QuizQuestion[] = [];
    QUIZ_PACKAGES.forEach((p) => {
      if (eraFilter === 'semua' || p.eraKey === eraFilter) {
        pool.push(...p.questions);
      }
    });
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 20);
    const numbered: QuizQuestion[] = shuffled.map((q, idx) => ({
      ...q,
      id: `custom-${Date.now()}-${idx + 1}`,
      number: idx + 1,
    }));
    const customPkg: QuizPackage = {
      id: `paket-kustom-${Date.now()}`,
      code: 'Simulasi Acak',
      title:
        eraFilter === 'semua'
          ? 'Tryout Acak 20 Soal Campuran Lintas Era'
          : `Latihan Acak 20 Soal (${eraFilter.toUpperCase()})`,
      subtitle: '20 soal acak dari bank soal TKA Sejarah',
      gradeTag: 'Kelas 10–12',
      eraKey: eraFilter === 'semua' ? 'campuran' : eraFilter,
      durationMinutes: 30,
      description:
        'Paket simulasi acak berisi 20 soal TKA Sejarah lengkap dengan kunci jawaban dan pembahasan di akhir.',
      difficulty: 'HOTS TKA',
      questions: numbered,
    };
    setCustomPackages((prev) => [customPkg, ...prev].slice(0, 3));
    setActivePackageId(customPkg.id);
    setAnswers({});
    setFlaggedQuestions({});
    setCurrentQuestionIdx(0);
    setReviewAttempt(null);
    setQuizTimerSeconds(customPkg.durationMinutes * 60);
    setQuizStartedAtMs(Date.now());
    setLatihanMode('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackToSelect = () => {
    setLatihanMode('select');
    setActivePackageId(null);
    setQuizTimerSeconds(null);
    setQuizStartedAtMs(null);
    setReviewAttempt(null);
    try {
      window.localStorage.removeItem(STORAGE_KEYS.ACTIVE_SESSION);
    } catch {
      // ignore
    }
  };

  const handleOpenReviewForAttempt = (attempt: AttemptRecord) => {
    if (activePage === 'latihan') {
      setActivePackageId(attempt.packageId);
      setAnswers(attempt.answers);
      setReviewAttempt(attempt);
      setQuizTimerSeconds(null);
      setLatihanMode('review');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    goToHtmlPage(`./latihan.html?review=${encodeURIComponent(attempt.id)}`);
  };

  const handleToggleSectionComplete = (sectionId: string) => {
    setCompletedSections((prev) => {
      const nextVal = !prev[sectionId];
      if (nextVal) {
        const todayNum = 12;
        setStudyDays((days) => {
          const updatedDays = days.includes(todayNum) ? days : [...days, todayNum].sort((a, b) => a - b);
          setUser((u) => ({
            ...u,
            streakDays: updatedDays.length,
            studyHours: Number((u.studyHours + 0.2).toFixed(1)),
          }));
          return updatedDays;
        });
      }
      return {
        ...prev,
        [sectionId]: nextVal,
      };
    });
  };

  const handleSaveChapterNote = (chapterId: string, note: string) => {
    setNotesByChapter((prev) => ({
      ...prev,
      [chapterId]: note,
    }));
  };

  const handleToggleFlashcardMastered = (cardId: string) => {
    setMasteredFlashcards((prev) => ({
      ...prev,
      [cardId]: !prev[cardId],
    }));
  };

  const handleToggleStarQuestion = (questionId: string) => {
    setStarredQuestions((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  };

  const handleToggleStudyDay = (day: number) => {
    setStudyDays((prev) => {
      const exists = prev.includes(day);
      const next = exists ? prev.filter((d) => d !== day) : [...prev, day].sort((a, b) => a - b);
      setUser((u) => ({ ...u, streakDays: next.length }));
      return next;
    });
  };

  const handleDeleteAttempt = (attemptId: string) => {
    setAttempts((prev) => prev.filter((a) => a.id !== attemptId));
  };

  const handleResetAllProgress = () => {
    setUser(DEFAULT_USER);
    setCompletedSections({});
    setAttempts([]);
    setNotesByChapter({});
    setMasteredFlashcards({});
    setStarredQuestions({});
    setStudyDays([]);
    setCustomPackages([]);
    setLatihanMode('select');
    setActivePackageId(null);
    setQuizTimerSeconds(null);
  };

  const handleAnswerChange = (questionId: string, val: UserAnswerValue) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: val,
    }));
  };

  const handleToggleFlag = (questionId: string) => {
    setFlaggedQuestions((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  };

  const globalSearchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { chapters: [], packages: [], events: [] };
    return {
      chapters: HISTORY_CHAPTERS.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.setCode.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q)
      ).slice(0, 4),
      packages: allPackages
        .filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.code.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        )
        .slice(0, 3),
      events: HISTORY_TIMELINE.filter(
        (ev) =>
          ev.title.toLowerCase().includes(q) ||
          ev.summary.toLowerCase().includes(q) ||
          ev.year.toLowerCase().includes(q)
      ).slice(0, 3),
    };
  }, [searchQuery, allPackages]);

  if (initialPage === 'login') {
    return <AuthScreen onLogin={handleLogin} />;
  }

  const firstName = user.name.trim() ? user.name.trim().split(' ')[0] : 'Siswa';

  let pageTitle = 'Beranda Belajar';
  let pageSubtitle = `Selamat datang, ${firstName}. Mulai persiapan TKA Sejarah Kelas 10–12 dari sekarang.`;

  if (activePage === 'materi') {
    pageTitle = 'Materi Sejarah TKA';
    pageSubtitle =
      'Rangkuman 22 Set Sejarah SMA, linimasa peristiwa penting, dan kartu hafalan konsep.';
  } else if (activePage === 'latihan') {
    pageTitle = 'Latihan Soal TKA';
    pageSubtitle =
      latihanMode !== 'select' && activePackage
        ? `${activePackage.code}: ${activePackage.title}`
        : 'Pilih paket tryout Sejarah (masing-masing 20 soal dengan pembahasan lengkap di akhir).';
  } else if (activePage === 'analisis') {
    pageTitle = 'Analisis Hasil';
    pageSubtitle = 'Pantau perkembangan skor tryout dan ketuntasan tiap era sejarah.';
  } else if (activePage === 'profil') {
    pageTitle = 'Profil Saya';
    pageSubtitle = 'Kelola identitas siswa, target nilai TKA Sejarah, dan lencana pencapaian.';
  }

  return (
    <AppShell
      activePage={activePage}
      onNavigate={handleNavigate}
      user={user}
      currentAvgScore={currentAvgScore}
      onUpdateTargetScore={handleUpdateTargetScore}
      pageTitle={pageTitle}
      pageSubtitle={pageSubtitle}
      quizTimerSeconds={activePage === 'latihan' && latihanMode === 'active' ? quizTimerSeconds : null}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      globalSearchResults={globalSearchResults}
      onOpenChapter={(id) => {
        setSearchQuery('');
        handleOpenChapter(id);
      }}
      onStartPackage={(id) => {
        setSearchQuery('');
        handleStartPackage(id);
      }}
      onOpenTimeline={() => {
        setSearchQuery('');
        handleOpenMateriTab('linimasa');
      }}
      unreadNotifCount={unreadNotifCount}
      onClearNotifs={() => setUnreadNotifCount(0)}
      attemptsCount={attempts.length}
    >
      {activePage === 'home' && (
        <HomePage
          user={user}
          chapters={HISTORY_CHAPTERS}
          completedSections={completedSections}
          quizPackages={allPackages}
          attempts={attempts}
          studyDays={studyDays}
          searchQuery={searchQuery}
          onToggleStudyDay={handleToggleStudyDay}
          onUpdateTargetScore={handleUpdateTargetScore}
          onOpenChapter={handleOpenChapter}
          onOpenMateriTab={handleOpenMateriTab}
          onStartPackage={handleStartPackage}
          onNavigate={handleNavigate}
        />
      )}

      {activePage === 'materi' && (
        <MateriPage
          chapters={HISTORY_CHAPTERS}
          timeline={HISTORY_TIMELINE}
          flashcards={HISTORY_FLASHCARDS}
          activeTab={materiInitialTab}
          onChangeTab={setMateriInitialTab}
          selectedChapterId={selectedChapterId}
          completedSections={completedSections}
          notesByChapter={notesByChapter}
          masteredFlashcards={masteredFlashcards}
          searchQuery={searchQuery}
          onSelectChapter={setSelectedChapterId}
          onToggleSectionComplete={handleToggleSectionComplete}
          onSaveNote={handleSaveChapterNote}
          onToggleFlashcardMastered={handleToggleFlashcardMastered}
          onStartPackage={handleStartPackage}
        />
      )}

      {activePage === 'latihan' && (
        <LatihanPage
          packages={allPackages}
          activePackageId={activePackageId}
          mode={latihanMode}
          currentQuestionIdx={currentQuestionIdx}
          answers={answers}
          flaggedQuestions={flaggedQuestions}
          starredQuestions={starredQuestions}
          reviewAttempt={reviewAttempt}
          attempts={attempts}
          user={user}
          searchQuery={searchQuery}
          onSelectPackage={handleStartPackage}
          onStartCustomQuiz={handleStartCustomRandomQuiz}
          onBackToSelect={handleBackToSelect}
          onChangeQuestionIdx={setCurrentQuestionIdx}
          onAnswerChange={handleAnswerChange}
          onToggleFlag={handleToggleFlag}
          onToggleStar={handleToggleStarQuestion}
          onSubmitQuiz={handleSubmitQuiz}
          onOpenReviewForAttempt={handleOpenReviewForAttempt}
          onOpenChapter={handleOpenChapter}
          onGoToAnalisis={() => handleNavigate('analisis')}
        />
      )}

      {activePage === 'analisis' && (
        <AnalisisPage
          attempts={attempts}
          packages={allPackages}
          targetScore={user.targetScore}
          onUpdateTargetScore={handleUpdateTargetScore}
          onBacaMateri={handleOpenChapter}
          onLatihanUlang={handleStartPackage}
          onOpenReview={handleOpenReviewForAttempt}
          onDeleteAttempt={handleDeleteAttempt}
        />
      )}

      {activePage === 'profil' && (
        <ProfilPage
          user={user}
          chapters={HISTORY_CHAPTERS}
          completedSections={completedSections}
          attempts={attempts}
          onSaveProfile={setUser}
          onResetDemo={handleResetAllProgress}
          onLogout={handleLogout}
        />
      )}
    </AppShell>
  );
}

export default App;
