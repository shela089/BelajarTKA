import React, { useState } from 'react';
import { CalendarCheck2, ChevronRight, Clock, History, Layers, Play, Target } from 'lucide-react';
import type { AttemptRecord, GradeFilter, HistoryChapter, PageId, QuizPackage, UserProfile } from '../types';
import { ChapterThumbnail } from './Illustrations';

interface HomePageProps {
  user: UserProfile;
  chapters: HistoryChapter[];
  completedSections: Record<string, boolean>;
  quizPackages: QuizPackage[];
  attempts: AttemptRecord[];
  studyDays: number[];
  searchQuery: string;
  onToggleStudyDay: (day: number) => void;
  onUpdateTargetScore: (target: number | null) => void;
  onOpenChapter: (chapterId: string) => void;
  onOpenMateriTab: (tab: 'bab' | 'linimasa' | 'flashcard') => void;
  onStartPackage: (packageId: string) => void;
  onNavigate: (page: PageId) => void;
}

const TONE_BG: Record<HistoryChapter['bgTone'], string> = {
  lavender: 'bg-[#F4F3FC]',
  lilac: 'bg-[#FBF2F8]',
  peach: 'bg-[#FDF3F3]',
};

const BADGE_BG: Record<HistoryChapter['grade'], string> = {
  'Kelas 10': 'bg-[#E5E3FA] text-[#463FA8]',
  'Kelas 11': 'bg-[#F6DFF0] text-[#9B2C7B]',
  'Kelas 12': 'bg-[#FADDDD] text-[#A23535]',
};

export const HomePage: React.FC<HomePageProps> = ({
  user,
  chapters,
  completedSections,
  quizPackages,
  attempts,
  studyDays,
  searchQuery,
  onToggleStudyDay,
  onUpdateTargetScore,
  onOpenChapter,
  onOpenMateriTab,
  onStartPackage,
  onNavigate,
}) => {
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>('Semua');
  const [selectedCalDay, setSelectedCalDay] = useState<number>(12);
  const [inlineTarget, setInlineTarget] = useState<string>(
    user.targetScore !== null && user.targetScore > 0 ? String(user.targetScore) : ''
  );
  const [targetSavedHint, setTargetSavedHint] = useState(false);

  const filteredChapters = chapters.filter((ch) => {
    const matchGrade = gradeFilter === 'Semua' || ch.grade === gradeFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      ch.title.toLowerCase().includes(q) ||
      ch.description.toLowerCase().includes(q) ||
      ch.setCode.toLowerCase().includes(q);
    return matchGrade && matchSearch;
  });

  const visibleChapters =
    gradeFilter === 'Semua' && !searchQuery.trim()
      ? [
          chapters.find((c) => c.id === 'set-03') || chapters[0],
          chapters.find((c) => c.id === 'set-08') || chapters[1],
          chapters.find((c) => c.id === 'set-16') || chapters[2],
        ].filter(Boolean)
      : filteredChapters;

  const featuredPackage = quizPackages[0]; // Tryout #4

  const userAvgScore =
    attempts.length > 0
      ? attempts.reduce((acc, a) => acc + a.score, 0) / attempts.length
      : 0;

  const weeklySessionCount = Math.min(5, attempts.length);

  const leaderboard = [
    { initials: 'RP', name: 'Rafi Pratama', score: 91.2, grade: 'Kelas 12', isUser: false, dot: 'bg-emerald-500' },
    { initials: 'SA', name: 'Salsa Azzahra', score: 88.0, grade: 'Kelas 11', isUser: false, dot: 'bg-emerald-500' },
    { initials: 'DK', name: 'Dimas Kusuma', score: 81.0, grade: 'Kelas 10', isUser: false, dot: 'bg-slate-400' },
    {
      initials: user.name.trim() ? user.name.trim().slice(0, 2).toUpperCase() : 'TN',
      name: `${user.name.trim() || 'Tanpa Nama'} (Kamu)`,
      score: Number(userAvgScore.toFixed(1)),
      grade: user.activeGrade ? user.activeGrade.replace(' SMA', '') : 'Belum diatur',
      isUser: true,
      dot: 'bg-[#463FA8]',
    },
  ].sort((a, b) => b.score - a.score);

  const row1Days = [
    { day: 'Sen', num: 1 },
    { day: 'Sel', num: 2 },
    { day: 'Rab', num: 3 },
    { day: 'Kam', num: 4 },
    { day: 'Jum', num: 5 },
    { day: 'Sab', num: 6 },
    { day: 'Min', num: 7 },
  ];
  const row2Days = [8, 9, 10, 11, 12, 13, 14];

  const getChapterStats = (ch: HistoryChapter) => {
    const total = ch.sections.length;
    const done = ch.sections.filter((s) => completedSections[s.id]).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { done, total, pct };
  };

  const handleSaveInlineTarget = (e: React.FormEvent) => {
    e.preventDefault();
    const val = inlineTarget.trim();
    if (!val) {
      onUpdateTargetScore(null);
      return;
    }
    const num = Number(val);
    if (!Number.isNaN(num) && num >= 1 && num <= 100) {
      onUpdateTargetScore(Math.round(num * 10) / 10);
      setTargetSavedHint(true);
      setTimeout(() => setTargetSavedHint(false), 2500);
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* Main Left Column */}
      <div className="xl:col-span-8 space-y-4">
        {/* Target Skor Setup Strip */}
        <form
          onSubmit={handleSaveInlineTarget}
          className="bg-[#F4F3FC] rounded-[20px] p-4 border border-[#E5E2FA] flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white text-[#463FA8] flex items-center justify-center shadow-xs shrink-0">
              <Target className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[13px] font-extrabold text-[#1E1E2D]">
                Target Skor TKA Sejarah:{' '}
                <span className="text-[#463FA8]">
                  {user.targetScore !== null && user.targetScore > 0
                    ? user.targetScore.toFixed(1).replace('.', ',')
                    : '0,0 (Belum diatur)'}
                </span>
              </div>
              <div className="text-[11.5px] text-[#6C6E7E]">
                Tetapkan target nilaimu sendiri (1–100) sebagai acuan analisis tryout.
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="number"
              step="0.5"
              min={1}
              max={100}
              value={inlineTarget}
              onChange={(e) => setInlineTarget(e.target.value)}
              placeholder="Mis. 85"
              className="w-24 px-3.5 py-1.5 rounded-full bg-white border border-[#DCD8F8] text-[12.5px] font-bold text-[#1E1E2D] focus:outline-none focus:border-[#463FA8]"
            />
            <button
              type="submit"
              className="px-4 py-1.5 rounded-full bg-[#463FA8] hover:bg-[#3A3392] text-white text-[12px] font-bold transition cursor-pointer"
            >
              {targetSavedHint ? 'Tersimpan ✓' : 'Set Target'}
            </button>
          </div>
        </form>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[12.5px] font-medium text-[#6C6E7E] mr-1">Filter kelas:</span>
            {(['Semua', 'Kelas 10', 'Kelas 11', 'Kelas 12'] as GradeFilter[]).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGradeFilter(g)}
                className={`px-4 py-1.5 rounded-full text-[12px] font-semibold transition cursor-pointer ${
                  gradeFilter === g
                    ? 'bg-[#463FA8] text-white shadow-xs'
                    : 'bg-[#F5F6FA] text-[#6C6E7E] hover:bg-[#ECEAF9] hover:text-[#463FA8]'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('materi')}
            className="text-[12.5px] font-bold text-[#463FA8] hover:underline cursor-pointer"
          >
            Lihat semua bab ({chapters.length})
          </button>
        </div>

        {/* Chapter Cards */}
        <div className="space-y-4">
          {visibleChapters.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[#F5F6FA] text-center text-[13.5px] text-[#6C6E7E]">
              Tidak ada bab sejarah yang cocok dengan pencarian Anda.
            </div>
          ) : (
            visibleChapters.map((ch) => {
              const { done, total, pct } = getChapterStats(ch);
              return (
                <div
                  key={ch.id}
                  onClick={() => onOpenChapter(ch.id)}
                  className={`${TONE_BG[ch.bgTone]} rounded-[22px] p-5 flex items-center justify-between gap-4 border border-black/[0.03] hover:shadow-md transition cursor-pointer group`}
                >
                  <div className="flex items-center gap-5 min-w-0">
                    <div className="hidden sm:block shrink-0">
                      <ChapterThumbnail type={ch.illustration} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${BADGE_BG[ch.grade]}`}
                        >
                          {ch.grade}
                        </span>
                        <span className="text-[11.5px] font-semibold text-[#6C6E7E]">
                          {done}/{total} Subtopik • {pct}%
                        </span>
                      </div>
                      <h3 className="text-[16.5px] font-extrabold text-[#1E1E2D] group-hover:text-[#463FA8] transition truncate">
                        {ch.title}
                      </h3>
                      <p className="text-[12.5px] text-[#6C6E7E] mt-1 line-clamp-2">
                        {ch.description}
                      </p>
                      <div className="text-[11px] font-medium text-[#8B8D9B] mt-2">
                        {ch.tag}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-label={`Buka ${ch.title}`}
                    className="w-9 h-9 rounded-full bg-[#463FA8] group-hover:bg-[#3A3392] text-white flex items-center justify-center shrink-0 transition shadow-sm cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Quick Access Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <button
            type="button"
            onClick={() => onOpenMateriTab('linimasa')}
            className="p-4 rounded-[20px] bg-white border border-[#ECECF6] hover:border-[#463FA8] flex items-center justify-between gap-3 text-left transition cursor-pointer shadow-xs"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F4F3FC] text-[#463FA8] flex items-center justify-center shrink-0">
                <History className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[13.5px] font-extrabold text-[#1E1E2D]">Linimasa Peristiwa</div>
                <div className="text-[11.5px] text-[#6C6E7E]">Kronologi Praaksara s.d. Reformasi</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#463FA8] shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onOpenMateriTab('flashcard')}
            className="p-4 rounded-[20px] bg-white border border-[#ECECF6] hover:border-[#9B2C7B] flex items-center justify-between gap-3 text-left transition cursor-pointer shadow-xs"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FBF2F8] text-[#9B2C7B] flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[13.5px] font-extrabold text-[#1E1E2D]">Kartu Hafalan Konsep</div>
                <div className="text-[11.5px] text-[#6C6E7E]">Flashcard tokoh, teori &amp; perjanjian</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#9B2C7B] shrink-0" />
          </button>
        </div>

        {/* Bottom Featured Tryout Banner */}
        {featuredPackage && (
          <div className="bg-[#F4F3FC] rounded-[20px] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 border border-[#E6E3FA]">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-white text-[#463FA8] flex items-center justify-center shadow-xs shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[14.5px] font-extrabold text-[#1E1E2D]">
                  Tryout TKA Sejarah #4 siap dikerjakan
                </div>
                <div className="text-[12px] text-[#6C6E7E]">
                  20 soal HOTS • Estimasi {featuredPackage.durationMinutes} menit • Pembahasan di akhir
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onStartPackage(featuredPackage.id)}
              className="px-5 py-2.5 rounded-full bg-[#463FA8] hover:bg-[#3A3392] text-white text-[12.5px] font-bold flex items-center gap-2 shadow-sm transition cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Mulai Latihan
            </button>
          </div>
        )}
      </div>

      {/* Right Column: Interactive Calendar Streak & Leaderboard */}
      <div className="xl:col-span-4 space-y-5">
        <div className="bg-white rounded-[22px] p-5 border border-[#ECECF6] shadow-[0_6px_24px_-12px_rgba(30,30,45,0.08)]">
          <div className="flex items-center justify-between mb-4">
            <span className="font-extrabold text-[14.5px] text-[#1E1E2D]">Des 2026</span>
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                user.streakDays > 0
                  ? 'bg-[#ECF9F1] text-[#0F8B4C]'
                  : 'bg-[#F5F6FA] text-[#6C6E7E]'
              }`}
            >
              Streak {user.streakDays} Hari
            </span>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
            {row1Days.map((d) => {
              const studied = studyDays.includes(d.num);
              const selected = selectedCalDay === d.num;
              return (
                <div key={d.day} className="space-y-1">
                  <div className="text-[10.5px] font-medium text-[#8B8D9B]">{d.day}</div>
                  <button
                    type="button"
                    onClick={() => setSelectedCalDay(d.num)}
                    className={`w-full py-1.5 rounded-lg text-[12px] font-bold transition cursor-pointer ${
                      selected
                        ? 'bg-[#463FA8] text-white'
                        : studied
                        ? 'bg-[#EAE8FA] text-[#463FA8]'
                        : 'text-[#1E1E2D] hover:bg-[#F5F6FA]'
                    }`}
                  >
                    {d.num}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-7 gap-1 text-center mb-4">
            {row2Days.map((num) => {
              const studied = studyDays.includes(num);
              const selected = selectedCalDay === num;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => setSelectedCalDay(num)}
                  className={`py-1.5 rounded-lg text-[12px] font-bold transition cursor-pointer ${
                    selected
                      ? 'bg-[#463FA8] text-white'
                      : studied
                      ? 'bg-[#EAE8FA] text-[#463FA8]'
                      : 'text-[#6C6E7E] hover:bg-[#F5F6FA]'
                  }`}
                >
                  {num}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F4F3FC] text-[11.5px] mb-3">
            <span className="font-semibold text-[#1E1E2D]">
              {selectedCalDay} Des:{' '}
              <span className={studyDays.includes(selectedCalDay) ? 'text-[#0F8B4C]' : 'text-[#6C6E7E]'}>
                {studyDays.includes(selectedCalDay) ? 'Sesi tercatat ✓' : 'Belum belajar'}
              </span>
            </span>
            <button
              type="button"
              onClick={() => onToggleStudyDay(selectedCalDay)}
              className="inline-flex items-center gap-1 font-bold text-[#463FA8] hover:underline cursor-pointer shrink-0"
            >
              <CalendarCheck2 className="w-3.5 h-3.5" />
              {studyDays.includes(selectedCalDay) ? 'Batalkan' : 'Tandai'}
            </button>
          </div>

          <div className="bg-[#F8F8FD] rounded-2xl p-3.5">
            <div className="flex items-center justify-between text-[12px] mb-2">
              <span className="font-bold text-[#1E1E2D]">Target Mingguan</span>
              <span className="font-extrabold text-[#463FA8]">{weeklySessionCount}/5 Sesi</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#E6E4F6] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#463FA8] transition-all"
                style={{ width: `${(weeklySessionCount / 5) * 100}%` }}
              />
            </div>
            <div className="text-[11px] text-[#6C6E7E] mt-2">
              {weeklySessionCount >= 5
                ? 'Target mingguan tercapai! Pertahankan konsistensi.'
                : `${5 - weeklySessionCount} sesi latihan lagi untuk capai target minggu ini.`}
            </div>
          </div>
        </div>

        {/* Peringkat Tryout */}
        <div className="bg-white rounded-[22px] p-5 border border-[#ECECF6] shadow-[0_6px_24px_-12px_rgba(30,30,45,0.08)]">
          <div className="flex items-center justify-between mb-4">
            <span className="font-extrabold text-[14.5px] text-[#1E1E2D]">Peringkat Tryout</span>
            <button
              type="button"
              onClick={() => onNavigate('analisis')}
              className="text-[11.5px] font-bold text-[#463FA8] hover:underline cursor-pointer"
            >
              Detail
            </button>
          </div>

          <div className="space-y-2.5">
            {leaderboard.map((item) => (
              <div
                key={item.name}
                className={`flex items-center justify-between p-2.5 rounded-xl transition ${
                  item.isUser ? 'bg-[#EEECFB]' : 'bg-[#F9F9FD]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                      item.isUser
                        ? 'bg-[#463FA8] text-white'
                        : 'bg-white text-[#463FA8] border border-[#E6E4F6]'
                    }`}
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[12.5px] font-bold text-[#1E1E2D] truncate">
                      {item.name}
                    </div>
                    <div className="text-[11px] text-[#6C6E7E]">
                      Skor {item.score.toFixed(1).replace('.', ',')} • {item.grade}
                    </div>
                  </div>
                </div>
                <span className={`w-2 h-2 rounded-full shrink-0 ${item.dot}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
