import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Clock,
  Sparkles,
  Play,
  RotateCcw,
  Flag,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Award,
  AlertCircle,
  Bookmark,
  Shuffle,
  Copy,
  Check,
} from 'lucide-react';
import type {
  AttemptRecord,
  QuizPackage,
  QuizQuestion,
  UserAnswerValue,
  UserProfile,
} from '../types';
import {
  formatCorrectAnswerLabel,
  formatDurationMMSS,
  formatUserAnswerLabel,
  isQuestionAnswered,
  isQuestionCorrect,
} from '../utils/scoring';

interface LatihanPageProps {
  packages: QuizPackage[];
  activePackageId: string | null;
  mode: 'select' | 'active' | 'review';
  currentQuestionIdx: number;
  answers: Record<string, UserAnswerValue>;
  flaggedQuestions: Record<string, boolean>;
  starredQuestions: Record<string, boolean>;
  reviewAttempt: AttemptRecord | null;
  attempts: AttemptRecord[];
  user: UserProfile;
  searchQuery: string;
  onSelectPackage: (pkgId: string) => void;
  onStartCustomQuiz: (eraFilter: 'semua' | QuizPackage['eraKey']) => void;
  onBackToSelect: () => void;
  onChangeQuestionIdx: (idx: number) => void;
  onAnswerChange: (questionId: string, val: UserAnswerValue) => void;
  onToggleFlag: (questionId: string) => void;
  onToggleStar: (questionId: string) => void;
  onSubmitQuiz: () => void;
  onOpenReviewForAttempt: (attempt: AttemptRecord) => void;
  onOpenChapter: (chapterId: string) => void;
  onGoToAnalisis: () => void;
}

const KIND_LABEL: Record<QuizQuestion['kind'], string> = {
  pg: 'Pilihan Ganda',
  'sebab-akibat': 'Sebab – Akibat',
  mcma: 'Pilihan Ganda Kompleks (MCMA)',
  kategori: 'Pilihan Ganda Kompleks (Kategori)',
};

const ERA_CHAPTER_MAP: Record<QuizPackage['eraKey'], string> = {
  praaksara: 'set-02',
  kerajaan: 'set-03',
  kolonial: 'set-05',
  pergerakan: 'set-08',
  kontemporer: 'set-16',
  campuran: 'set-01',
};

export const LatihanPage: React.FC<LatihanPageProps> = ({
  packages,
  activePackageId,
  mode,
  currentQuestionIdx,
  answers,
  flaggedQuestions,
  starredQuestions,
  reviewAttempt,
  attempts,
  user,
  searchQuery,
  onSelectPackage,
  onStartCustomQuiz,
  onBackToSelect,
  onChangeQuestionIdx,
  onAnswerChange,
  onToggleFlag,
  onToggleStar,
  onSubmitQuiz,
  onOpenReviewForAttempt,
  onOpenChapter,
  onGoToAnalisis,
}) => {
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'correct' | 'wrong' | 'starred'>('all');
  const [gradeFilter, setGradeFilter] = useState<string>('Semua');
  const [customEra, setCustomEra] = useState<'semua' | QuizPackage['eraKey']>('semua');
  const [copiedSummary, setCopiedSummary] = useState(false);

  const activePackage = packages.find((p) => p.id === activePackageId) ?? packages[0];

  // 1. PACKAGE PICKER MODE
  if (mode === 'select') {
    const q = searchQuery.trim().toLowerCase();
    const visiblePackages = packages.filter((p) => {
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q);
      const matchGrade =
        gradeFilter === 'Semua' ||
        p.gradeTag.toLowerCase().includes(gradeFilter.toLowerCase());
      return matchSearch && matchGrade;
    });

    return (
      <div className="space-y-5">
        {/* Top Hero Banner */}
        <div className="bg-[#F4F3FC] rounded-[22px] p-5 border border-[#E5E2FA] flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#463FA8] text-[11px] font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Format Standar TKA Sejarah SMA
            </div>
            <h2 className="text-[17px] font-extrabold text-[#1E1E2D]">
              Pilih Paket Latihan (20 Soal per Paket • Pembahasan Lengkap di Akhir)
            </h2>
            <p className="text-[12.5px] text-[#6C6E7E] mt-0.5">
              Seluruh soal bersumber dari modul &amp; bank soal Sejarah TKA/SIMAK UI/SBMPTN. Kerjakan 20 soal lalu lihat skor dan pembahasan detail di akhir.
            </p>
          </div>
          <div className="text-right hidden sm:block">
            <div className="text-[11px] text-[#6C6E7E] font-medium">Bank Soal Utama</div>
            <div className="text-[22px] font-extrabold text-[#463FA8]">120 Soal (6 Paket)</div>
          </div>
        </div>

        {/* Custom Random 20-Question Simulator */}
        <div className="bg-white rounded-[22px] p-5 border border-[#E4E1F8] shadow-[0_6px_24px_-12px_rgba(70,63,168,0.12)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#F4F3FC] text-[#463FA8] flex items-center justify-center shrink-0">
              <Shuffle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[14.5px] font-extrabold text-[#1E1E2D]">
                Mode Simulasi Acak 20 Soal
              </div>
              <div className="text-[12px] text-[#6C6E7E]">
                Acak 20 soal baru dari bank soal untuk menguji kesiapan TKA lintas materi, lengkap dengan pembahasan di akhir.
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={customEra}
              onChange={(e) => setCustomEra(e.target.value as 'semua' | QuizPackage['eraKey'])}
              className="px-3.5 py-2 rounded-full bg-[#F5F6FA] border border-[#E2E3F0] text-[12px] font-bold text-[#1E1E2D] focus:outline-none focus:border-[#463FA8]"
            >
              <option value="semua">Semua Era (Campuran 20 Soal)</option>
              <option value="praaksara">Era Ilmu Sejarah &amp; Praaksara</option>
              <option value="kerajaan">Era Kerajaan Hindu-Buddha &amp; Islam</option>
              <option value="kolonial">Era Kolonialisme &amp; Imperialisme</option>
              <option value="pergerakan">Era Pergerakan Nasional &amp; Jepang</option>
              <option value="kontemporer">Era Revolusi, Orde Baru &amp; Reformasi</option>
            </select>
            <button
              type="button"
              onClick={() => onStartCustomQuiz(customEra)}
              className="px-4 py-2 rounded-full bg-[#463FA8] hover:bg-[#3A3392] text-white text-[12px] font-bold inline-flex items-center gap-1.5 shadow-sm transition cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Buat &amp; Mulai 20 Soal
            </button>
          </div>
        </div>

        {/* Grade Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[12.5px] font-medium text-[#6C6E7E] mr-1">Filter paket:</span>
          {['Semua', 'Kelas 10', 'Kelas 11', 'Kelas 12', 'Kelas 10–12'].map((gf) => (
            <button
              key={gf}
              type="button"
              onClick={() => setGradeFilter(gf)}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition cursor-pointer ${
                gradeFilter === gf
                  ? 'bg-[#463FA8] text-white'
                  : 'bg-[#F5F6FA] text-[#6C6E7E] hover:bg-[#ECEAF9] hover:text-[#463FA8]'
              }`}
            >
              {gf}
            </button>
          ))}
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visiblePackages.map((pkg) => {
            const latestAttempt = [...attempts].reverse().find((a) => a.packageId === pkg.id);
            return (
              <div
                key={pkg.id}
                className="bg-white rounded-[22px] p-5 border border-[#ECECF6] shadow-[0_6px_24px_-12px_rgba(30,30,45,0.08)] flex flex-col justify-between gap-4 hover:border-[#C7C2F2] transition"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#463FA8] text-white text-[11px] font-bold">
                        {pkg.code}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F4F3FC] text-[#463FA8] text-[11px] font-bold">
                        {pkg.gradeTag}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F5F6FA] text-[#6C6E7E] text-[11px] font-semibold">
                        {pkg.difficulty}
                      </span>
                    </div>
                    {latestAttempt && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#ECF9F1] text-[#0F8B4C] text-[11px] font-bold">
                        Skor Terakhir: {latestAttempt.score.toFixed(0)}
                      </span>
                    )}
                  </div>

                  <h3 className="text-[16.5px] font-extrabold text-[#1E1E2D]">{pkg.title}</h3>
                  <p className="text-[12.5px] text-[#6C6E7E] mt-1 leading-relaxed">
                    {pkg.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#F2F2F8] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3 text-[12px] font-semibold text-[#6C6E7E]">
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-[#463FA8]" />
                      {pkg.questions.length} Soal
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#463FA8]" />
                      {pkg.durationMinutes} Menit
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {latestAttempt && (
                      <button
                        type="button"
                        onClick={() => onOpenReviewForAttempt(latestAttempt)}
                        className="px-3.5 py-2 rounded-full bg-[#F5F6FA] hover:bg-[#ECEAF9] text-[#463FA8] text-[12px] font-bold transition cursor-pointer"
                      >
                        Pembahasan
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectPackage(pkg.id)}
                      className="px-4 py-2 rounded-full bg-[#463FA8] hover:bg-[#3A3392] text-white text-[12px] font-bold inline-flex items-center gap-1.5 shadow-sm transition cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      {latestAttempt ? 'Kerjakan Lagi' : 'Mulai 20 Soal'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 2. END-OF-QUIZ PEMBAHASAN REVIEW MODE
  if (mode === 'review' && reviewAttempt) {
    const pkg = packages.find((p) => p.id === reviewAttempt.packageId) ?? activePackage;
    const total = pkg.questions.length;
    const wrongOrBlank = total - reviewAttempt.correctCount;
    const accuracy = Math.round((reviewAttempt.correctCount / total) * 100);
    const hasTarget = user.targetScore !== null && user.targetScore > 0;
    const passedTarget = hasTarget && reviewAttempt.score >= user.targetScore!;
    const starredInPkgCount = pkg.questions.filter((q) => starredQuestions[q.id]).length;

    const filteredReviewQuestions = pkg.questions.filter((q) => {
      const correct = isQuestionCorrect(q, reviewAttempt.answers[q.id]);
      if (reviewFilter === 'correct') return correct;
      if (reviewFilter === 'wrong') return !correct;
      if (reviewFilter === 'starred') return !!starredQuestions[q.id];
      return true;
    });

    const handleCopySummary = async () => {
      const lines = [
        `Hasil Tryout ${pkg.code}: ${pkg.title}`,
        `Siswa: ${user.name.trim() || 'Tanpa Nama'} (${user.classLabel.trim() || 'Belum diisi'})`,
        `Skor: ${reviewAttempt.score}/100 | Benar: ${reviewAttempt.correctCount}/${total} (${accuracy}%) | Durasi: ${formatDurationMMSS(reviewAttempt.durationSeconds)}`,
        '',
        ...pkg.questions.map((q) => {
          const ok = isQuestionCorrect(q, reviewAttempt.answers[q.id]);
          return `No. ${q.number} [${ok ? 'BENAR' : 'SALAH'}] Kunci: ${formatCorrectAnswerLabel(q)} — ${q.topicBadge}`;
        }),
      ].join('\n');
      try {
        await navigator.clipboard.writeText(lines);
        setCopiedSummary(true);
        setTimeout(() => setCopiedSummary(false), 2500);
      } catch {
        // ignore clipboard failure
      }
    };

    const jumpToReviewQuestion = (qNum: number) => {
      setReviewFilter('all');
      setTimeout(() => {
        const el = document.getElementById(`review-soal-${qNum}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    };

    return (
      <div className="space-y-6">
        {/* Summary Result Card */}
        <div className="bg-[#F4F3FC] rounded-[24px] p-6 border border-[#E3E0F9]">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#463FA8] text-[11px] font-bold mb-2">
                <Award className="w-3.5 h-3.5" />
                Hasil &amp; Pembahasan Akhir • {pkg.code}
              </div>
              <h2 className="text-[20px] sm:text-[22px] font-extrabold text-[#1E1E2D]">
                {pkg.title}
              </h2>
              <p className="text-[12.5px] text-[#6C6E7E] mt-0.5">
                {!hasTarget
                  ? `Kamu belum menetapkan Target Skor TKA. Atur targetmu di menu Target Skor TKA pada sidebar atau Profil.`
                  : passedTarget
                  ? `Hebat, ${user.name.trim() || 'Siswa'}! Skor kamu melampaui target (${user.targetScore}).`
                  : `Terus berlatih, ${user.name.trim() || 'Siswa'}! Pelajari pembahasan di bawah untuk mencapai target skor ${user.targetScore}.`}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopySummary}
                className="px-3.5 py-2 rounded-full bg-white hover:bg-[#ECEAF9] text-[#463FA8] text-[12px] font-bold border border-[#E0DCF7] inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                {copiedSummary ? <Check className="w-3.5 h-3.5 text-[#0F8B4C]" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedSummary ? 'Tersalin!' : 'Salin Ringkasan'}
              </button>
              <button
                type="button"
                onClick={() => onOpenChapter(ERA_CHAPTER_MAP[pkg.eraKey])}
                className="px-3.5 py-2 rounded-full bg-white hover:bg-[#ECEAF9] text-[#463FA8] text-[12px] font-bold border border-[#E0DCF7] inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Materi Bab
              </button>
              <button
                type="button"
                onClick={onBackToSelect}
                className="px-3.5 py-2 rounded-full bg-white hover:bg-[#ECEAF9] text-[#463FA8] text-[12px] font-bold border border-[#E0DCF7] transition cursor-pointer"
              >
                Pilih Paket Lain
              </button>
              <button
                type="button"
                onClick={() => onSelectPackage(pkg.id)}
                className="px-3.5 py-2 rounded-full bg-white hover:bg-[#ECEAF9] text-[#463FA8] text-[12px] font-bold border border-[#E0DCF7] inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Ulangi
              </button>
              <button
                type="button"
                onClick={onGoToAnalisis}
                className="px-4 py-2 rounded-full bg-[#463FA8] hover:bg-[#3A3392] text-white text-[12px] font-bold transition cursor-pointer"
              >
                Analisis Hasil
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <div className="bg-white rounded-2xl p-4">
              <div className="text-[11.5px] font-semibold text-[#6C6E7E]">Skor Akhir TKA</div>
              <div className="text-[26px] font-extrabold text-[#463FA8] mt-0.5">
                {reviewAttempt.score.toFixed(1).replace('.', ',')}
              </div>
              <div className="text-[11px] text-[#6C6E7E]">Skala 0 – 100</div>
            </div>
            <div className="bg-[#ECF9F1] rounded-2xl p-4">
              <div className="text-[11.5px] font-semibold text-[#0F8B4C]">Jawaban Benar</div>
              <div className="text-[26px] font-extrabold text-[#0F8B4C] mt-0.5">
                {reviewAttempt.correctCount} / {total}
              </div>
              <div className="text-[11px] text-[#0F8B4C]">Akurasi {accuracy}%</div>
            </div>
            <div className="bg-[#FDF3F3] rounded-2xl p-4">
              <div className="text-[11.5px] font-semibold text-[#B43C3C]">Salah / Kosong</div>
              <div className="text-[26px] font-extrabold text-[#B43C3C] mt-0.5">
                {wrongOrBlank}
              </div>
              <div className="text-[11px] text-[#B43C3C]">Perlu dipelajari ulang</div>
            </div>
            <div className="bg-white rounded-2xl p-4">
              <div className="text-[11.5px] font-semibold text-[#6C6E7E]">Waktu Pengerjaan</div>
              <div className="text-[26px] font-extrabold text-[#1E1E2D] mt-0.5">
                {formatDurationMMSS(reviewAttempt.durationSeconds)}
              </div>
              <div className="text-[11px] text-[#6C6E7E]">
                Rata-rata {Math.round(reviewAttempt.durationSeconds / total)}d / soal
              </div>
            </div>
          </div>
        </div>

        {/* 1-20 Quick Jump Bar + Filter Tabs */}
        <div className="bg-white rounded-[22px] p-5 border border-[#ECECF6] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-[13px] font-extrabold text-[#1E1E2D]">
              Peta Jawaban &amp; Lompat ke Pembahasan Nomor 1–{total}:
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setReviewFilter('all')}
                className={`px-3.5 py-1.5 rounded-full text-[11.5px] font-bold transition cursor-pointer ${
                  reviewFilter === 'all'
                    ? 'bg-[#463FA8] text-white'
                    : 'bg-[#F5F6FA] text-[#6C6E7E] hover:bg-[#ECEAF9]'
                }`}
              >
                Semua ({total})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('correct')}
                className={`px-3.5 py-1.5 rounded-full text-[11.5px] font-bold transition cursor-pointer ${
                  reviewFilter === 'correct'
                    ? 'bg-[#0F8B4C] text-white'
                    : 'bg-[#ECF9F1] text-[#0F8B4C]'
                }`}
              >
                Benar ({reviewAttempt.correctCount})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('wrong')}
                className={`px-3.5 py-1.5 rounded-full text-[11.5px] font-bold transition cursor-pointer ${
                  reviewFilter === 'wrong'
                    ? 'bg-[#C93B3B] text-white'
                    : 'bg-[#FDF3F3] text-[#C93B3B]'
                }`}
              >
                Salah / Kosong ({wrongOrBlank})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('starred')}
                className={`px-3.5 py-1.5 rounded-full text-[11.5px] font-bold transition cursor-pointer ${
                  reviewFilter === 'starred'
                    ? 'bg-[#D97706] text-white'
                    : 'bg-[#FFF8EC] text-[#B4690E]'
                }`}
              >
                Ditandai ({starredInPkgCount})
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {pkg.questions.map((q) => {
              const ok = isQuestionCorrect(q, reviewAttempt.answers[q.id]);
              const isStar = !!starredQuestions[q.id];
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => jumpToReviewQuestion(q.number)}
                  className={`w-9 h-9 rounded-full text-[12px] font-bold border transition cursor-pointer ${
                    ok
                      ? 'bg-[#ECF9F1] border-[#8AD6AC] text-[#0F8B4C] hover:bg-[#D8F3E3]'
                      : 'bg-[#FDF3F3] border-[#F2B5B5] text-[#C93B3B] hover:bg-[#FBE2E2]'
                  } ${isStar ? 'ring-2 ring-[#F59E0B]' : ''}`}
                >
                  {q.number}
                </button>
              );
            })}
          </div>
        </div>

        {/* 20 Questions + Pembahasan Cards */}
        <div className="space-y-4">
          {filteredReviewQuestions.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[#F5F6FA] text-center text-[13px] text-[#6C6E7E]">
              Tidak ada soal pada kategori filter ini.
            </div>
          ) : (
            filteredReviewQuestions.map((q) => {
              const userAns = reviewAttempt.answers[q.id];
              const isCorrect = isQuestionCorrect(q, userAns);
              const answered = isQuestionAnswered(q, userAns);
              const isStar = !!starredQuestions[q.id];

              return (
                <div
                  key={q.id}
                  id={`review-soal-${q.number}`}
                  className="bg-white rounded-[22px] p-6 border border-[#ECECF6] shadow-[0_4px_18px_-10px_rgba(30,30,45,0.06)] scroll-mt-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#F4F3FC] text-[#463FA8] text-[11.5px] font-bold">
                        Soal {q.number} • {q.topicBadge}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F5F6FA] text-[#6C6E7E] text-[11px] font-semibold">
                        {q.sourceTag}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleStar(q.id)}
                        className={`p-1.5 rounded-full border transition cursor-pointer ${
                          isStar
                            ? 'bg-[#FFF8EC] border-[#F59E0B] text-[#D97706]'
                            : 'bg-[#FAFBFD] border-[#ECECF6] text-[#8B8D9B] hover:text-[#463FA8]'
                        }`}
                        title="Simpan / Tandai soal penting"
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isStar ? 'fill-current' : ''}`} />
                      </button>

                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-bold ${
                          isCorrect
                            ? 'bg-[#ECF9F1] text-[#0F8B4C]'
                            : 'bg-[#FDF3F3] text-[#C93B3B]'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" /> Benar
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" /> {answered ? 'Kurang Tepat' : 'Tidak Dijawab'}
                          </>
                        )}
                      </span>
                    </div>
                  </div>

                  <p className="text-[14px] text-[#1E1E2D] font-medium leading-relaxed mb-3">
                    {q.prompt}
                  </p>

                  {q.sebabReason && (
                    <div className="mb-3 space-y-2 text-[13.5px]">
                      <div className="text-center font-extrabold tracking-widest text-[#463FA8] text-[12px]">
                        SEBAB
                      </div>
                      <p className="text-[#1E1E2D] font-medium">{q.sebabReason}</p>
                    </div>
                  )}

                  {q.items1234 && (
                    <div className="bg-[#F8F8FD] rounded-xl p-3.5 mb-3 space-y-1 text-[13px] text-[#1E1E2D]">
                      {q.items1234.map((item, i) => (
                        <div key={i}>{item}</div>
                      ))}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 text-[12.5px]">
                    <div
                      className={`p-3 rounded-xl border ${
                        isCorrect
                          ? 'bg-[#ECF9F1] border-[#BCEAD0] text-[#0F8B4C]'
                          : 'bg-[#FDF3F3] border-[#F5C6C6] text-[#B43C3C]'
                      }`}
                    >
                      <span className="font-bold">Jawaban Kamu: </span>
                      <span>{formatUserAnswerLabel(q, userAns)}</span>
                    </div>
                    <div className="p-3 rounded-xl border bg-[#ECF9F1] border-[#BCEAD0] text-[#0F8B4C]">
                      <span className="font-bold">Kunci Jawaban: </span>
                      <span>{formatCorrectAnswerLabel(q)}</span>
                    </div>
                  </div>

                  {q.options && (
                    <div className="space-y-1.5 mb-4">
                      {q.options.map((opt) => {
                        const isCorrectOpt =
                          q.kind === 'mcma'
                            ? q.correctKeys?.includes(opt.key)
                            : q.correctKey === opt.key;
                        const isUserSelected =
                          q.kind === 'mcma'
                            ? Array.isArray(userAns) && userAns.includes(opt.key)
                            : userAns === opt.key;

                        return (
                          <div
                            key={opt.key}
                            className={`px-3.5 py-2 rounded-xl text-[12.5px] flex items-center justify-between gap-2 border ${
                              isCorrectOpt
                                ? 'bg-[#ECF9F1] border-[#8AD6AC] text-[#0D6E3C] font-semibold'
                                : isUserSelected
                                ? 'bg-[#FDF3F3] border-[#F1B4B4] text-[#B43C3C]'
                                : 'bg-[#FAFBFD] border-[#ECECF5] text-[#4A4C5E]'
                            }`}
                          >
                            <span>
                              <strong className="mr-2">{opt.key}.</strong>
                              {opt.text}
                            </span>
                            {isCorrectOpt && <CheckCircle2 className="w-4 h-4 shrink-0 text-[#0F8B4C]" />}
                            {!isCorrectOpt && isUserSelected && (
                              <XCircle className="w-4 h-4 shrink-0 text-[#C93B3B]" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {q.kind === 'kategori' && q.categoryRows && (
                    <div className="overflow-x-auto rounded-xl border border-[#ECECF6] mb-4">
                      <table className="w-full text-left text-[12.5px]">
                        <thead className="bg-[#F5F6FA] text-[#463FA8]">
                          <tr>
                            <th className="py-2 px-3 font-bold">Pernyataan</th>
                            <th className="py-2 px-3 font-bold">Jawaban Kamu</th>
                            <th className="py-2 px-3 font-bold">Kunci</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F0F0F7]">
                          {q.categoryRows.map((row, rIdx) => {
                            const userMap = (userAns as Record<number, string> | undefined) ?? {};
                            const chosen = userMap[rIdx] ?? '-';
                            const rowOk = chosen === row.correctOption;
                            return (
                              <tr key={rIdx}>
                                <td className="py-2 px-3 text-[#1E1E2D]">{row.statement}</td>
                                <td className={`py-2 px-3 font-bold ${rowOk ? 'text-[#0F8B4C]' : 'text-[#C93B3B]'}`}>
                                  {chosen}
                                </td>
                                <td className="py-2 px-3 font-bold text-[#0F8B4C]">{row.correctOption}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}

                  <div className="bg-[#F4F3FC] border border-[#DFDCF8] rounded-xl p-4">
                    <div className="text-[12px] font-extrabold text-[#463FA8] mb-1 uppercase tracking-wide">
                      Pembahasan
                    </div>
                    <p className="text-[13px] text-[#2B2B3D] leading-relaxed">{q.explanation}</p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    );
  }

  // 3. ACTIVE 20-QUESTION QUIZ MODE
  const currentQ = activePackage.questions[currentQuestionIdx] ?? activePackage.questions[0];
  const currentAnswer = answers[currentQ.id];
  const answeredCount = activePackage.questions.filter((q) =>
    isQuestionAnswered(q, answers[q.id])
  ).length;
  const totalQ = activePackage.questions.length;

  const handleToggleMcma = (optKey: string) => {
    const prev = Array.isArray(currentAnswer) ? currentAnswer : [];
    const next = prev.includes(optKey)
      ? prev.filter((k) => k !== optKey)
      : [...prev, optKey];
    onAnswerChange(currentQ.id, next);
  };

  const handleSelectKategori = (rowIdx: number, label: string) => {
    const prev =
      currentAnswer && typeof currentAnswer === 'object' && !Array.isArray(currentAnswer)
        ? currentAnswer
        : {};
    onAnswerChange(currentQ.id, { ...prev, [rowIdx]: label });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* Left Main Question Card */}
      <div className="xl:col-span-8 bg-white rounded-[24px] p-6 sm:p-7 border border-[#ECECF6] shadow-[0_6px_26px_-12px_rgba(30,30,45,0.08)]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3.5 py-1 rounded-full bg-[#E8E5FA] text-[#463FA8] text-[12px] font-bold">
              {currentQ.topicBadge}
            </span>
            <span className="px-3 py-1 rounded-full bg-[#FFF3E6] text-[#B86200] text-[11.5px] font-bold">
              {KIND_LABEL[currentQ.kind]}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onToggleStar(currentQ.id)}
              className={`p-1.5 rounded-full border transition cursor-pointer ${
                starredQuestions[currentQ.id]
                  ? 'bg-[#FFF8EC] border-[#F59E0B] text-[#D97706]'
                  : 'bg-[#FAFBFD] border-[#ECECF6] text-[#8B8D9B] hover:text-[#463FA8]'
              }`}
              title="Bookmark soal ini untuk dipelajari di akhir"
            >
              <Bookmark className={`w-3.5 h-3.5 ${starredQuestions[currentQ.id] ? 'fill-current' : ''}`} />
            </button>
            <div className="text-[13px] font-bold text-[#6C6E7E]">
              Soal <span className="text-[#1E1E2D]">{currentQ.number}</span> / {totalQ}
            </div>
          </div>
        </div>

        {currentQ.stimulusTable && (
          <div className="mb-5 overflow-x-auto rounded-xl border border-[#E5E3F6]">
            {currentQ.stimulusTable.title && (
              <div className="bg-[#F4F3FC] px-4 py-2 text-[12.5px] font-bold text-[#463FA8] border-b border-[#E5E3F6]">
                {currentQ.stimulusTable.title}
              </div>
            )}
            <table className="w-full text-left text-[12.5px]">
              <thead className="bg-[#F9F9FD] text-[#1E1E2D]">
                <tr>
                  {currentQ.stimulusTable.headers.map((h, i) => (
                    <th key={i} className="py-2 px-3.5 font-bold border-b border-[#ECECF6]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F1F8]">
                {currentQ.stimulusTable.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="py-2 px-3.5 text-[#373848]">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="text-[14.5px] text-[#1E1E2D] leading-relaxed font-medium mb-5">
          {currentQ.prompt}
        </div>

        {currentQ.kind === 'sebab-akibat' && currentQ.sebabReason && (
          <div className="mb-5 p-4 rounded-2xl bg-[#F8F8FD] border border-[#E8E6F8] space-y-2.5">
            <div className="text-center text-[12px] font-extrabold tracking-[0.2em] text-[#463FA8]">
              SEBAB
            </div>
            <p className="text-[14px] text-[#1E1E2D] font-medium leading-relaxed">
              {currentQ.sebabReason}
            </p>
          </div>
        )}

        {currentQ.items1234 && (
          <div className="mb-5 p-4 rounded-2xl bg-[#F8F8FD] border border-[#E8E6F8] space-y-1.5 text-[13.5px] text-[#1E1E2D] font-medium">
            {currentQ.items1234.map((item, idx) => (
              <div key={idx}>{item}</div>
            ))}
          </div>
        )}

        {(currentQ.kind === 'pg' || currentQ.kind === 'sebab-akibat') && currentQ.options && (
          <div className="space-y-3 mb-7">
            {currentQ.options.map((opt) => {
              const selected = currentAnswer === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => onAnswerChange(currentQ.id, opt.key)}
                  className={`w-full text-left px-4 py-3.5 rounded-2xl border transition flex items-center gap-3.5 cursor-pointer ${
                    selected
                      ? 'bg-[#EEECFB] border-[#463FA8] text-[#1E1E2D] shadow-xs'
                      : 'bg-[#FAFBFD] hover:bg-[#F3F2FC] border-[#E7E8F2] text-[#2C2D3E]'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold shrink-0 transition ${
                      selected
                        ? 'bg-[#463FA8] text-white'
                        : 'bg-white border border-[#DCDDF0] text-[#6C6E7E]'
                    }`}
                  >
                    {opt.key}
                  </span>
                  <span className="text-[13.5px] leading-snug font-medium">{opt.text}</span>
                </button>
              );
            })}
          </div>
        )}

        {currentQ.kind === 'mcma' && currentQ.options && (
          <div className="space-y-3 mb-7">
            <div className="text-[12px] font-semibold text-[#463FA8]">
              Pilih lebih dari satu jawaban yang benar:
            </div>
            {currentQ.options.map((opt) => {
              const selectedArr = Array.isArray(currentAnswer) ? currentAnswer : [];
              const checked = selectedArr.includes(opt.key);
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => handleToggleMcma(opt.key)}
                  className={`w-full text-left px-4 py-3.5 rounded-2xl border transition flex items-center gap-3.5 cursor-pointer ${
                    checked
                      ? 'bg-[#EEECFB] border-[#463FA8] text-[#1E1E2D] shadow-xs'
                      : 'bg-[#FAFBFD] hover:bg-[#F3F2FC] border-[#E7E8F2] text-[#2C2D3E]'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-md flex items-center justify-center text-[12px] font-bold shrink-0 transition ${
                      checked
                        ? 'bg-[#463FA8] text-white'
                        : 'bg-white border border-[#D4D6EA] text-[#6C6E7E]'
                    }`}
                  >
                    {checked ? '✓' : opt.key}
                  </span>
                  <span className="text-[13.5px] leading-snug font-medium">{opt.text}</span>
                </button>
              );
            })}
          </div>
        )}

        {currentQ.kind === 'kategori' && currentQ.categoryRows && currentQ.categoryLabels && (
          <div className="mb-7 overflow-x-auto rounded-2xl border border-[#E5E3F6]">
            <table className="w-full text-left text-[13px]">
              <thead className="bg-[#F4F3FC] text-[#463FA8]">
                <tr>
                  <th className="py-3 px-4 font-bold">Pernyataan</th>
                  <th className="py-3 px-4 font-bold text-center w-28">
                    {currentQ.categoryLabels[0]}
                  </th>
                  <th className="py-3 px-4 font-bold text-center w-32">
                    {currentQ.categoryLabels[1]}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEFF8]">
                {currentQ.categoryRows.map((row, rIdx) => {
                  const map =
                    currentAnswer && typeof currentAnswer === 'object' && !Array.isArray(currentAnswer)
                      ? currentAnswer
                      : {};
                  const val = map[rIdx];
                  return (
                    <tr key={rIdx} className="hover:bg-[#FAF9FE]">
                      <td className="py-3.5 px-4 text-[#1E1E2D] font-medium">{row.statement}</td>
                      {currentQ.categoryLabels!.map((lbl) => {
                        const isPicked = val === lbl;
                        return (
                          <td key={lbl} className="py-3.5 px-4 text-center">
                            <button
                              type="button"
                              onClick={() => handleSelectKategori(rIdx, lbl)}
                              className={`w-6 h-6 rounded-full border-2 inline-flex items-center justify-center transition cursor-pointer ${
                                isPicked
                                  ? 'border-[#463FA8] bg-[#463FA8]'
                                  : 'border-[#C8C9DC] bg-white hover:border-[#463FA8]'
                              }`}
                              aria-label={`${row.statement} - ${lbl}`}
                            >
                              {isPicked && <span className="w-2.5 h-2.5 rounded-full bg-white" />}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#F2F2F8]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentQuestionIdx === 0}
              onClick={() => onChangeQuestionIdx(Math.max(0, currentQuestionIdx - 1))}
              className="px-4 py-2 rounded-full bg-[#F5F6FA] hover:bg-[#ECEAF9] disabled:opacity-45 text-[#1E1E2D] text-[12.5px] font-semibold inline-flex items-center gap-1 transition cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Sebelumnya
            </button>
            <button
              type="button"
              disabled={currentQuestionIdx === totalQ - 1}
              onClick={() => onChangeQuestionIdx(Math.min(totalQ - 1, currentQuestionIdx + 1))}
              className="px-4 py-2 rounded-full bg-[#F5F6FA] hover:bg-[#ECEAF9] disabled:opacity-45 text-[#1E1E2D] text-[12.5px] font-semibold inline-flex items-center gap-1 transition cursor-pointer disabled:cursor-not-allowed"
            >
              Berikutnya
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onToggleFlag(currentQ.id)}
              className={`px-4 py-2 rounded-full text-[12.5px] font-semibold inline-flex items-center gap-1.5 transition cursor-pointer ${
                flaggedQuestions[currentQ.id]
                  ? 'bg-[#FFF3E0] text-[#B4690E] border border-[#F6D399]'
                  : 'bg-[#F5F6FA] text-[#6C6E7E] hover:bg-[#ECEAF9]'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              {flaggedQuestions[currentQ.id] ? 'Ditandai Ragu' : 'Tandai Ragu'}
            </button>

            {currentQuestionIdx < totalQ - 1 ? (
              <button
                type="button"
                onClick={() => onChangeQuestionIdx(currentQuestionIdx + 1)}
                className="px-5 py-2.5 rounded-full bg-[#463FA8] hover:bg-[#3A3392] text-white text-[12.5px] font-bold shadow-sm transition cursor-pointer"
              >
                Simpan &amp; Lanjut
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmSubmit(true)}
                className="px-5 py-2.5 rounded-full bg-[#463FA8] hover:bg-[#3A3392] text-white text-[12.5px] font-bold shadow-sm transition cursor-pointer"
              >
                Selesai &amp; Pembahasan
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Right Navigation Panel (1..20) */}
      <div className="xl:col-span-4 space-y-4">
        <div className="bg-white rounded-[24px] p-5 border border-[#ECECF6] shadow-[0_6px_26px_-12px_rgba(30,30,45,0.08)]">
          <h3 className="text-[15.5px] font-extrabold text-[#1E1E2D]">Navigasi Soal</h3>
          <p className="text-[11.5px] text-[#6C6E7E] mt-0.5 mb-4">
            Pilih nomor untuk berpindah soal secara langsung ({answeredCount}/{totalQ} terjawab).
          </p>

          <div className="grid grid-cols-5 gap-2 mb-5">
            {activePackage.questions.map((q, idx) => {
              const isCurrent = idx === currentQuestionIdx;
              const isAnswered = isQuestionAnswered(q, answers[q.id]);
              const isFlagged = !!flaggedQuestions[q.id];

              let btnStyle =
                'bg-white border border-[#E0E1EE] text-[#1E1E2D] hover:border-[#463FA8]';
              if (isCurrent) {
                btnStyle = 'bg-[#463FA8] border border-[#463FA8] text-white shadow-sm';
              } else if (isFlagged) {
                btnStyle = 'bg-[#FFF4E5] border border-[#F5C77E] text-[#B4690E]';
              } else if (isAnswered) {
                btnStyle = 'bg-[#ECF9F1] border border-[#8AD6AC] text-[#0F8B4C]';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => onChangeQuestionIdx(idx)}
                  className={`py-2 rounded-full text-[12.5px] font-bold transition cursor-pointer ${btnStyle}`}
                >
                  {q.number}
                </button>
              );
            })}
          </div>

          <div className="space-y-2 border-t border-[#F0F0F7] pt-3.5 mb-4 text-[12px] text-[#6C6E7E]">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#463FA8]" />
              <span>Sedang dibuka</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0F8B4C]" />
              <span>Sudah dijawab</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D97706]" />
              <span>Ragu-ragu</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full border border-[#B8BAD0] bg-white" />
              <span>Belum dijawab</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#F8F8FD] text-[11.5px] text-[#463FA8] font-medium mb-4">
            {user.autoShowExplanation
              ? 'Pembahasan lengkap 20 soal akan terbuka otomatis di akhir setelah selesai.'
              : 'Klik "Selesai & Lihat Pembahasan" di akhir untuk memeriksa kunci & penjelasan.'}
          </div>

          <button
            type="button"
            onClick={() => {
              if (answeredCount === totalQ) {
                onSubmitQuiz();
              } else {
                setConfirmSubmit(true);
              }
            }}
            className="w-full py-3 rounded-full bg-[#EAE7FB] hover:bg-[#DDD7F9] text-[#463FA8] font-extrabold text-[13px] inline-flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            Selesai &amp; Lihat Pembahasan
          </button>

          {confirmSubmit && (
            <div className="mt-3 p-3.5 rounded-2xl bg-[#FFF8EC] border border-[#F6D79E] text-[12px]">
              <div className="flex items-start gap-2 text-[#9A5B00] font-semibold mb-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  {answeredCount < totalQ
                    ? `Masih ada ${totalQ - answeredCount} soal belum dijawab. Yakin akhiri paket ini sekarang?`
                    : 'Semua 20 soal sudah terjawab. Kumpulkan untuk melihat skor dan pembahasan?'}
                </span>
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmSubmit(false)}
                  className="px-3 py-1.5 rounded-full bg-white text-[#6C6E7E] font-bold border border-gray-200 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmSubmit(false);
                    onSubmitQuiz();
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-[#463FA8] text-white font-bold cursor-pointer"
                >
                  Ya, Lihat Pembahasan
                </button>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onBackToSelect}
            className="w-full mt-2.5 py-2 rounded-full text-[12px] font-semibold text-[#6C6E7E] hover:text-[#463FA8] transition cursor-pointer"
          >
            ← Kembali ke Daftar Paket
          </button>
        </div>
      </div>
    </div>
  );
};
