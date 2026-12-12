import React, { useState } from 'react';
import { Lightbulb, History, BarChart3, Eye, Trash2, TrendingUp } from 'lucide-react';
import type { AttemptRecord, QuizPackage, QuestionKind } from '../types';
import { formatDurationMMSS, isQuestionCorrect } from '../utils/scoring';

interface AnalisisPageProps {
  attempts: AttemptRecord[];
  packages: QuizPackage[];
  targetScore: number | null;
  onUpdateTargetScore: (newTarget: number | null) => void;
  onBacaMateri: (chapterId: string) => void;
  onLatihanUlang: (packageId: string) => void;
  onOpenReview: (attempt: AttemptRecord) => void;
  onDeleteAttempt: (attemptId: string) => void;
}

const KIND_LABELS: Record<QuestionKind, string> = {
  pg: 'Pilihan Ganda',
  'sebab-akibat': 'Sebab – Akibat',
  mcma: 'PG Kompleks (MCMA)',
  kategori: 'Tabel Kategori',
};

export const AnalisisPage: React.FC<AnalisisPageProps> = ({
  attempts,
  packages,
  targetScore,
  onUpdateTargetScore,
  onBacaMateri,
  onLatihanUlang,
  onOpenReview,
  onDeleteAttempt,
}) => {
  const [tab, setTab] = useState<'era' | 'riwayat'>('era');
  const [targetInput, setTargetInput] = useState<string>(
    targetScore !== null && targetScore > 0 ? String(targetScore) : ''
  );

  const hasAttempts = attempts.length > 0;
  const hasTarget = targetScore !== null && targetScore > 0;

  const avgScore = hasAttempts
    ? attempts.reduce((sum, a) => sum + a.score, 0) / attempts.length
    : 0;

  const totalCorrect = attempts.reduce((sum, a) => sum + a.correctCount, 0);
  const totalQ = attempts.reduce((sum, a) => sum + a.totalQuestions, 0);
  const accuracyPct = totalQ > 0 ? Math.round((totalCorrect / totalQ) * 100) : 0;

  const totalSec = attempts.reduce((sum, a) => sum + a.durationSeconds, 0);
  const avgSecPerQ = totalQ > 0 ? Math.round(totalSec / totalQ) : 0;

  const getEraScore = (eraKey: QuizPackage['eraKey']) => {
    const matching = attempts.filter((a) => a.eraKey === eraKey);
    if (matching.length === 0) return 0;
    const avg = matching.reduce((s, a) => s + a.score, 0) / matching.length;
    return Math.round(avg);
  };

  const eraBars = [
    {
      label: 'Dasar Ilmu Sejarah & Praaksara (Kelas 10)',
      pct: getEraScore('praaksara'),
      chapterId: 'set-02',
      packageId: 'paket-1',
    },
    {
      label: 'Kerajaan Hindu-Buddha & Islam Nusantara (Kelas 10)',
      pct: getEraScore('kerajaan'),
      chapterId: 'set-03',
      packageId: 'paket-2',
    },
    {
      label: 'Kolonialisme & Imperialisme Barat (Kelas 11)',
      pct: getEraScore('kolonial'),
      chapterId: 'set-05',
      packageId: 'paket-3',
    },
    {
      label: 'Pergerakan Nasional & Proklamasi (Kelas 11–12)',
      pct: getEraScore('pergerakan'),
      chapterId: 'set-08',
      packageId: 'paket-4',
    },
    {
      label: 'Demokrasi, Orde Baru, Reformasi & Dunia (Kelas 12)',
      pct: getEraScore('kontemporer'),
      chapterId: 'set-16',
      packageId: 'paket-5',
    },
  ];

  const kindStats: Record<QuestionKind, { total: number; correct: number }> = {
    pg: { total: 0, correct: 0 },
    'sebab-akibat': { total: 0, correct: 0 },
    mcma: { total: 0, correct: 0 },
    kategori: { total: 0, correct: 0 },
  };
  attempts.forEach((att) => {
    const pkg = packages.find((p) => p.id === att.packageId);
    if (!pkg) return;
    pkg.questions.forEach((q) => {
      kindStats[q.kind].total += 1;
      if (isQuestionCorrect(q, att.answers[q.id])) {
        kindStats[q.kind].correct += 1;
      }
    });
  });

  const lowestEra = [...eraBars].sort((a, b) => a.pct - b.pct)[0];

  const getBarColor = (pct: number) => {
    if (pct === 0) return { bar: 'bg-[#D9D9E8]', text: 'text-[#8B8D9B]' };
    if (pct >= 85) return { bar: 'bg-[#0F8B4C]', text: 'text-[#0F8B4C]' };
    if (pct >= 75) return { bar: 'bg-[#463FA8]', text: 'text-[#463FA8]' };
    return { bar: 'bg-[#9C5D00]', text: 'text-[#9C5D00]' };
  };

  const rankEstimate = !hasAttempts
    ? '-'
    : avgScore >= 90
    ? '#4'
    : avgScore >= 85
    ? '#9'
    : avgScore >= 70
    ? '#18'
    : '#35';

  const chartAttempts = attempts.slice(-8);
  const svgW = 540;
  const svgH = 150;
  const padX = 28;
  const padY = 18;
  const plotW = svgW - padX * 2;
  const plotH = svgH - padY * 2;
  const targetY =
    hasTarget ? padY + plotH - (Math.min(100, Math.max(0, targetScore!)) / 100) * plotH : null;

  const points = chartAttempts.map((a, idx) => {
    const x =
      chartAttempts.length === 1
        ? padX + plotW / 2
        : padX + (idx / (chartAttempts.length - 1)) * plotW;
    const y = padY + plotH - (Math.min(100, Math.max(0, a.score)) / 100) * plotH;
    return { x, y, score: a.score, label: `#${idx + 1}` };
  });

  const polylineStr = points.map((p) => `${p.x},${p.y}`).join(' ');

  const handleSaveTargetInline = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = targetInput.trim();
    if (!raw) {
      onUpdateTargetScore(null);
      return;
    }
    const n = Number(raw);
    if (!Number.isNaN(n) && n >= 1 && n <= 100) {
      onUpdateTargetScore(Math.round(n * 10) / 10);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top 4 KPI Cards (Dimulai dari 0) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-[#F4F3FC] rounded-[20px] p-5 border border-[#E7E5F9]">
          <div className="text-[12px] font-semibold text-[#6C6E7E]">Rata-rata Skor TKA</div>
          <div className="text-[28px] font-extrabold text-[#463FA8] mt-1">
            {avgScore.toFixed(1).replace('.', ',')}
          </div>
          <div className="text-[11.5px] font-semibold text-[#6C6E7E] mt-1">
            {hasTarget ? `Target kamu: ${targetScore}` : 'Target belum ditetapkan'}
          </div>
        </div>

        <div className="bg-[#FBF2F8] rounded-[20px] p-5 border border-[#F5E1EE]">
          <div className="text-[12px] font-semibold text-[#6C6E7E]">Akurasi Jawaban</div>
          <div className="text-[28px] font-extrabold text-[#463FA8] mt-1">{accuracyPct}%</div>
          <div className="text-[11.5px] text-[#6C6E7E] mt-1">
            {totalCorrect} dari {totalQ} soal benar
          </div>
        </div>

        <div className="bg-[#FDF3F3] rounded-[20px] p-5 border border-[#F8E2E2]">
          <div className="text-[12px] font-semibold text-[#6C6E7E]">Waktu Rata-rata / Soal</div>
          <div className="text-[28px] font-extrabold text-[#463FA8] mt-1">{avgSecPerQ}d</div>
          <div className="text-[11.5px] text-[#6C6E7E] mt-1">Target ideal di bawah 60 detik</div>
        </div>

        <div className="bg-[#ECF9F1] rounded-[20px] p-5 border border-[#D4F1E0]">
          <div className="text-[12px] font-semibold text-[#6C6E7E]">Peringkat Tryout</div>
          <div className="text-[28px] font-extrabold text-[#0F8B4C] mt-1">{rankEstimate}</div>
          <div className="text-[11.5px] text-[#0F8B4C] mt-1">
            {hasAttempts ? 'Dari 180 peserta SMA' : 'Kerjakan 1 paket untuk peringkat'}
          </div>
        </div>
      </div>

      {/* Sub Tabs + Inline Target Control */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex bg-[#F5F6FA] p-1 rounded-full">
          <button
            type="button"
            onClick={() => setTab('era')}
            className={`px-5 py-2 rounded-full text-[12.5px] font-bold inline-flex items-center gap-2 transition cursor-pointer ${
              tab === 'era'
                ? 'bg-[#463FA8] text-white shadow-xs'
                : 'text-[#6C6E7E] hover:text-[#1E1E2D]'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            Penguasaan per Era
          </button>
          <button
            type="button"
            onClick={() => setTab('riwayat')}
            className={`px-5 py-2 rounded-full text-[12.5px] font-bold inline-flex items-center gap-2 transition cursor-pointer ${
              tab === 'riwayat'
                ? 'bg-[#463FA8] text-white shadow-xs'
                : 'text-[#6C6E7E] hover:text-[#1E1E2D]'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            Riwayat Tryout ({attempts.length})
          </button>
        </div>

        <form onSubmit={handleSaveTargetInline} className="flex items-center gap-2">
          <span className="text-[12px] font-semibold text-[#6C6E7E]">Target Skor TKA:</span>
          <input
            type="number"
            step="0.5"
            min={1}
            max={100}
            value={targetInput}
            onChange={(e) => setTargetInput(e.target.value)}
            placeholder="0 (belum diatur)"
            className="w-28 px-3 py-1.5 rounded-full bg-[#FAFBFD] border border-[#E2E3F0] text-[12.5px] font-bold text-[#1E1E2D] focus:outline-none focus:border-[#463FA8]"
          />
          <button
            type="submit"
            className="px-3.5 py-1.5 rounded-full bg-[#463FA8] hover:bg-[#3A3392] text-white text-[12px] font-bold cursor-pointer"
          >
            Tetapkan
          </button>
        </form>
      </div>

      {tab === 'era' ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            <div className="xl:col-span-7 bg-white rounded-[22px] p-6 border border-[#ECECF6] shadow-[0_6px_24px_-12px_rgba(30,30,45,0.08)]">
              <h3 className="text-[16px] font-extrabold text-[#1E1E2D] mb-5">
                Skor Ketuntasan Tiap Bab
              </h3>

              <div className="space-y-4">
                {eraBars.map((item) => {
                  const colors = getBarColor(item.pct);
                  return (
                    <div key={item.label}>
                      <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                        <span className="font-bold text-[#1E1E2D]">{item.label}</span>
                        <span className={`font-extrabold ${colors.text}`}>{item.pct}%</span>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-[#F1F1F8] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${colors.bar} transition-all duration-500`}
                          style={{ width: `${item.pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="xl:col-span-5 bg-[#FDF3F3] rounded-[22px] p-6 border border-[#F7DFDF]">
              <div className="flex items-center gap-2 text-[#463FA8] font-extrabold text-[15.5px] mb-2.5">
                <Lightbulb className="w-4 h-4" />
                <span>Fokus Perbaikan Berikutnya</span>
              </div>
              {!hasAttempts ? (
                <p className="text-[13px] text-[#4A4C5E] leading-relaxed mb-5">
                  Semua statistik masih dimulai dari <strong>0</strong>. Baca materi bab awal lalu kerjakan paket latihan 20 soal pertamamu untuk melihat peta penguasaan tiap era sejarah!
                </p>
              ) : (
                <p className="text-[13px] text-[#4A4C5E] leading-relaxed mb-5">
                  Akurasi pada materi <strong>{lowestEra.label}</strong> saat ini sebesar{' '}
                  <strong>{lowestEra.pct}%</strong>. Ulangi ringkasan linimasa materi lalu kerjakan kembali paket 20 soal latihan beserta pembahasan akhirnya.
                </p>
              )}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onBacaMateri(hasAttempts ? lowestEra.chapterId : 'set-01')}
                  className="px-4 py-2 rounded-full bg-white hover:bg-[#F5F6FA] text-[#1E1E2D] text-[12.5px] font-bold border border-[#E5E5F0] transition cursor-pointer"
                >
                  Baca Materi
                </button>
                <button
                  type="button"
                  onClick={() => onLatihanUlang(hasAttempts ? lowestEra.packageId : 'paket-4')}
                  className="px-4 py-2 rounded-full bg-[#463FA8] hover:bg-[#3A3392] text-white text-[12.5px] font-bold transition cursor-pointer"
                >
                  {hasAttempts ? 'Latihan Ulang' : 'Mulai Latihan Pertama'}
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Analytics Row */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            <div className="xl:col-span-7 bg-white rounded-[22px] p-6 border border-[#ECECF6] shadow-[0_6px_24px_-12px_rgba(30,30,45,0.08)]">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#463FA8]" />
                  <h3 className="text-[15.5px] font-extrabold text-[#1E1E2D]">
                    Tren Perkembangan Skor Tryout
                  </h3>
                </div>
                <span className="text-[11px] font-semibold text-[#6C6E7E]">
                  {hasTarget ? `Garis putus = Target (${targetScore})` : 'Target belum ditetapkan'}
                </span>
              </div>

              {chartAttempts.length === 0 ? (
                <div className="py-10 text-center text-[12.5px] text-[#6C6E7E]">
                  Belum ada tryout selesai. Kerjakan paket 20 soal pertama untuk melihat grafik skor.
                </div>
              ) : (
                <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-auto overflow-visible">
                  {targetY !== null && (
                    <line
                      x1={padX}
                      x2={svgW - padX}
                      y1={targetY}
                      y2={targetY}
                      stroke="#0F8B4C"
                      strokeDasharray="5 5"
                      strokeWidth="1.5"
                    />
                  )}
                  {points.length > 1 && (
                    <polyline
                      fill="none"
                      stroke="#463FA8"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={polylineStr}
                    />
                  )}
                  {points.map((pt, i) => (
                    <g key={i}>
                      <circle cx={pt.x} cy={pt.y} r="5" fill="#463FA8" stroke="#FFFFFF" strokeWidth="2" />
                      <text
                        x={pt.x}
                        y={pt.y - 10}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="700"
                        fill="#1E1E2D"
                      >
                        {pt.score}
                      </text>
                      <text
                        x={pt.x}
                        y={svgH - 2}
                        textAnchor="middle"
                        fontSize="10"
                        fill="#8B8D9B"
                      >
                        {pt.label}
                      </text>
                    </g>
                  ))}
                </svg>
              )}
            </div>

            <div className="xl:col-span-5 bg-white rounded-[22px] p-6 border border-[#ECECF6] shadow-[0_6px_24px_-12px_rgba(30,30,45,0.08)]">
              <h3 className="text-[15.5px] font-extrabold text-[#1E1E2D] mb-4">
                Akurasi per Tipe Soal TKA
              </h3>
              <div className="space-y-3">
                {(Object.keys(kindStats) as QuestionKind[]).map((k) => {
                  const st = kindStats[k];
                  const pct = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
                  return (
                    <div key={k} className="p-3 rounded-xl bg-[#FAFBFD] border border-[#ECECF6]">
                      <div className="flex items-center justify-between text-[12.5px] mb-1">
                        <span className="font-bold text-[#1E1E2D]">{KIND_LABELS[k]}</span>
                        <span className="font-extrabold text-[#463FA8]">
                          {st.total > 0 ? `${pct}% (${st.correct}/${st.total})` : '0% (0/0)'}
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-[#EAE9F6] overflow-hidden">
                        <div className="h-full rounded-full bg-[#463FA8]" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-[22px] p-6 border border-[#ECECF6] shadow-[0_6px_24px_-12px_rgba(30,30,45,0.08)]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[16px] font-extrabold text-[#1E1E2D]">
              Riwayat Pengerjaan Paket (20 Soal)
            </h3>
          </div>

          {attempts.length === 0 ? (
            <div className="p-8 text-center text-[13px] text-[#6C6E7E]">
              Belum ada riwayat pengerjaan tryout. Mulai paket latihan 20 soal pertamamu!
            </div>
          ) : (
            <div className="space-y-3">
              {[...attempts].reverse().map((att) => {
                const pkgExists = packages.some((p) => p.id === att.packageId);
                return (
                  <div
                    key={att.id}
                    className="p-4 rounded-2xl bg-[#FAFBFD] border border-[#ECECF6] flex flex-wrap items-center justify-between gap-4"
                  >
                    <div>
                      <div className="text-[14px] font-extrabold text-[#1E1E2D]">
                        {att.packageTitle}
                      </div>
                      <div className="text-[12px] text-[#6C6E7E] mt-0.5">
                        {new Date(att.dateIso).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}{' '}
                        • {att.correctCount}/{att.totalQuestions} Benar • Durasi{' '}
                        {formatDurationMMSS(att.durationSeconds)}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <div className="px-3.5 py-1.5 rounded-full bg-[#F4F3FC] text-[#463FA8] font-extrabold text-[13px]">
                        Skor {att.score.toFixed(1).replace('.', ',')}
                      </div>
                      {pkgExists && Object.keys(att.answers).length > 0 && (
                        <button
                          type="button"
                          onClick={() => onOpenReview(att)}
                          className="px-3.5 py-1.5 rounded-full bg-[#463FA8] hover:bg-[#3A3392] text-white text-[12px] font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Lihat Pembahasan
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onDeleteAttempt(att.id)}
                        className="p-2 rounded-full bg-white hover:bg-[#FDF3F3] text-[#8B8D9B] hover:text-[#C93B3B] border border-[#ECECF6] transition cursor-pointer"
                        title="Hapus riwayat ini"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
