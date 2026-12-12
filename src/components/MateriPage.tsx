import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Play,
  Sparkles,
  BookOpen,
  History,
  Layers,
  StickyNote,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Shuffle,
} from 'lucide-react';
import type { GradeFilter, HistoryChapter } from '../types';
import type { HistoryFlashcard, TimelineEvent } from '../data/timelineAndFlashcards';
import { ChapterThumbnail } from './Illustrations';

interface MateriPageProps {
  chapters: HistoryChapter[];
  timeline: TimelineEvent[];
  flashcards: HistoryFlashcard[];
  activeTab: 'bab' | 'linimasa' | 'flashcard';
  onChangeTab: (tab: 'bab' | 'linimasa' | 'flashcard') => void;
  selectedChapterId: string | null;
  completedSections: Record<string, boolean>;
  notesByChapter: Record<string, string>;
  masteredFlashcards: Record<string, boolean>;
  searchQuery: string;
  onSelectChapter: (id: string | null) => void;
  onToggleSectionComplete: (sectionId: string) => void;
  onSaveNote: (chapterId: string, note: string) => void;
  onToggleFlashcardMastered: (cardId: string) => void;
  onStartPackage: (packageId: string) => void;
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

export const MateriPage: React.FC<MateriPageProps> = ({
  chapters,
  timeline,
  flashcards,
  activeTab: subTab,
  onChangeTab: setSubTab,
  selectedChapterId,
  completedSections,
  notesByChapter,
  masteredFlashcards,
  searchQuery,
  onSelectChapter,
  onToggleSectionComplete,
  onSaveNote,
  onToggleFlashcardMastered,
  onStartPackage,
}) => {
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>('Semua');
  const [timelineEraFilter, setTimelineEraFilter] = useState<string>('semua');
  const [cardDeck, setCardDeck] = useState<HistoryFlashcard[]>(flashcards);
  const [cardIdx, setCardIdx] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [noteSavedMsg, setNoteSavedMsg] = useState<boolean>(false);

  const activeChapter = chapters.find((c) => c.id === selectedChapterId) ?? null;

  // 1. CHAPTER READER VIEW
  if (activeChapter) {
    const doneCount = activeChapter.sections.filter((s) => completedSections[s.id]).length;
    const totalCount = activeChapter.sections.length;
    const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
    const currentNote = notesByChapter[activeChapter.id] ?? '';

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectChapter(null)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5F6FA] hover:bg-[#ECEAF9] text-[#463FA8] text-[13px] font-bold transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Daftar Bab
          </button>

          <button
            type="button"
            onClick={() => onStartPackage(activeChapter.recommendedPackageId)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#463FA8] hover:bg-[#3A3392] text-white text-[13px] font-bold shadow-sm transition cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Latihan 20 Soal Terkait Bab Ini
          </button>
        </div>

        {/* Hero Card */}
        <div className={`${TONE_BG[activeChapter.bgTone]} rounded-[24px] p-6 border border-black/[0.04]`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-start sm:items-center gap-4">
              <div className="hidden sm:block shrink-0">
                <ChapterThumbnail type={activeChapter.illustration} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className={`px-3 py-0.5 rounded-full text-[11px] font-bold ${BADGE_BG[activeChapter.grade]}`}>
                    {activeChapter.grade}
                  </span>
                  <span className="px-3 py-0.5 rounded-full bg-white text-[#463FA8] text-[11px] font-bold">
                    {activeChapter.setCode}
                  </span>
                  <span className="text-[12px] font-semibold text-[#6C6E7E]">
                    {doneCount}/{totalCount} Subtopik Selesai ({pct}%)
                  </span>
                </div>
                <h2 className="text-[20px] sm:text-[22px] font-extrabold text-[#1E1E2D]">
                  {activeChapter.title}
                </h2>
                <p className="text-[13px] text-[#6C6E7E] mt-1">{activeChapter.subtitle}</p>
              </div>
            </div>
          </div>

          <div className="mt-4 w-full h-2 rounded-full bg-white/80 overflow-hidden">
            <div className="h-full rounded-full bg-[#463FA8] transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-5">
          {activeChapter.sections.map((section) => {
            const isDone = !!completedSections[section.id];
            return (
              <div
                key={section.id}
                className="bg-white rounded-[22px] p-6 border border-[#ECECF6] shadow-[0_4px_20px_-10px_rgba(30,30,45,0.06)]"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <h3 className="text-[17px] font-extrabold text-[#463FA8]">{section.title}</h3>
                  <button
                    type="button"
                    onClick={() => onToggleSectionComplete(section.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-bold transition cursor-pointer ${
                      isDone
                        ? 'bg-[#ECF9F1] text-[#0F8B4C]'
                        : 'bg-[#F5F6FA] text-[#6C6E7E] hover:bg-[#ECEAF9] hover:text-[#463FA8]'
                    }`}
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        Sudah Dipelajari
                      </>
                    ) : (
                      <>
                        <Circle className="w-4 h-4" />
                        Tandai Selesai
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[13.5px] text-[#373848] leading-relaxed mb-4">
                  {section.summary}
                </p>

                <ul className="space-y-2.5 mb-4">
                  {section.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-[13px] text-[#1E1E2D] leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#463FA8] mt-2 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                {section.highlight && (
                  <div className="bg-[#F4F3FC] border border-[#E2DFF8] rounded-xl p-3.5 flex items-start gap-2.5 text-[12.5px] text-[#352F8A] mb-4">
                    <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{section.highlight}</span>
                  </div>
                )}

                {section.table && (
                  <div className="overflow-x-auto rounded-xl border border-[#ECECF6] mt-3">
                    <table className="w-full text-left border-collapse text-[12.5px]">
                      <thead>
                        <tr className="bg-[#F4F3FC] text-[#463FA8]">
                          {section.table.headers.map((h, i) => (
                            <th key={i} className="py-2.5 px-3.5 font-bold border-b border-[#E5E3FA]">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F0F0F7]">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-[#FAF9FE]">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-2.5 px-3.5 align-top ${
                                  cIdx === 0 ? 'font-bold text-[#1E1E2D]' : 'text-[#3F4152]'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Catatan Pribadi Siswa */}
        <div className="bg-[#F8F8FD] rounded-[22px] p-6 border border-[#E5E2FA]">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2 text-[#463FA8] font-extrabold text-[15px]">
              <StickyNote className="w-4 h-4" />
              <span>Catatan Belajar Pribadi ({activeChapter.setCode})</span>
            </div>
            {noteSavedMsg && (
              <span className="text-[12px] font-bold text-[#0F8B4C]">✓ Catatan tersimpan</span>
            )}
          </div>
          <textarea
            rows={3}
            value={currentNote}
            onChange={(e) => {
              onSaveNote(activeChapter.id, e.target.value);
              setNoteSavedMsg(true);
              setTimeout(() => setNoteSavedMsg(false), 1800);
            }}
            placeholder="Tulis rangkuman penting, tanggal bersejarah, atau kata kunci tokoh untuk bab ini (tersimpan otomatis)..."
            className="w-full rounded-2xl bg-white border border-[#E2DFF6] p-3.5 text-[13px] text-[#1E1E2D] focus:outline-none focus:border-[#463FA8]"
          />
        </div>
      </div>
    );
  }

  // Filter chapters
  const filteredChapters = chapters.filter((ch) => {
    const matchGrade = gradeFilter === 'Semua' || ch.grade === gradeFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      ch.title.toLowerCase().includes(q) ||
      ch.subtitle.toLowerCase().includes(q) ||
      ch.description.toLowerCase().includes(q) ||
      ch.setCode.toLowerCase().includes(q) ||
      ch.sections.some(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.points.some((p) => p.toLowerCase().includes(q))
      );
    return matchGrade && matchQuery;
  });

  // Filter timeline events
  const filteredTimeline = timeline.filter((ev) => {
    const matchEra = timelineEraFilter === 'semua' || ev.eraKey === timelineEraFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchQ =
      !q ||
      ev.title.toLowerCase().includes(q) ||
      ev.summary.toLowerCase().includes(q) ||
      ev.year.toLowerCase().includes(q) ||
      ev.keyFigures.some((f) => f.toLowerCase().includes(q));
    return matchEra && matchQ;
  });

  const currentCard = cardDeck[cardIdx] ?? cardDeck[0];
  const masteredCount = flashcards.filter((f) => masteredFlashcards[f.id]).length;

  return (
    <div className="space-y-5">
      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex bg-[#F5F6FA] p-1 rounded-full">
          <button
            type="button"
            onClick={() => setSubTab('bab')}
            className={`px-4 sm:px-5 py-2 rounded-full text-[12.5px] font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
              subTab === 'bab'
                ? 'bg-[#463FA8] text-white shadow-xs'
                : 'text-[#6C6E7E] hover:text-[#1E1E2D]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Daftar Bab (22 Set)
          </button>
          <button
            type="button"
            onClick={() => setSubTab('linimasa')}
            className={`px-4 sm:px-5 py-2 rounded-full text-[12.5px] font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
              subTab === 'linimasa'
                ? 'bg-[#463FA8] text-white shadow-xs'
                : 'text-[#6C6E7E] hover:text-[#1E1E2D]'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            Linimasa Sejarah
          </button>
          <button
            type="button"
            onClick={() => setSubTab('flashcard')}
            className={`px-4 sm:px-5 py-2 rounded-full text-[12.5px] font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
              subTab === 'flashcard'
                ? 'bg-[#463FA8] text-white shadow-xs'
                : 'text-[#6C6E7E] hover:text-[#1E1E2D]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Kartu Hafalan ({masteredCount}/{flashcards.length})
          </button>
        </div>

        {subTab === 'bab' && (
          <div className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-[#6C6E7E]">
            <BookOpen className="w-4 h-4 text-[#463FA8]" />
            <span>{filteredChapters.length} Bab Materi Sejarah (Set 01–22)</span>
          </div>
        )}
      </div>

      {/* TAB 1: DAFTAR BAB */}
      {subTab === 'bab' && (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[12.5px] font-medium text-[#6C6E7E] mr-1">Filter jenjang:</span>
            {(['Semua', 'Kelas 10', 'Kelas 11', 'Kelas 12'] as GradeFilter[]).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGradeFilter(g)}
                className={`px-4 py-1.5 rounded-full text-[12px] font-semibold transition cursor-pointer ${
                  gradeFilter === g
                    ? 'bg-[#463FA8] text-white'
                    : 'bg-[#F5F6FA] text-[#6C6E7E] hover:bg-[#ECEAF9] hover:text-[#463FA8]'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredChapters.map((ch) => {
              const done = ch.sections.filter((s) => completedSections[s.id]).length;
              const total = ch.sections.length;
              const pct = total > 0 ? Math.round((done / total) * 100) : 0;
              const hasNote = !!(notesByChapter[ch.id] && notesByChapter[ch.id].trim().length > 0);

              return (
                <div
                  key={ch.id}
                  onClick={() => onSelectChapter(ch.id)}
                  className={`${TONE_BG[ch.bgTone]} rounded-[22px] p-5 border border-black/[0.03] hover:shadow-md transition cursor-pointer flex flex-col justify-between gap-4`}
                >
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 hidden sm:block">
                      <ChapterThumbnail type={ch.illustration} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${BADGE_BG[ch.grade]}`}>
                          {ch.grade}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-white text-[#463FA8] text-[10.5px] font-bold">
                          {ch.setCode}
                        </span>
                        <span className="text-[11px] font-semibold text-[#6C6E7E]">
                          {done}/{total} Subtopik • {pct}%
                        </span>
                        {hasNote && (
                          <span className="px-2 py-0.5 rounded-full bg-[#ECF9F1] text-[#0F8B4C] text-[10px] font-bold">
                            Ada Catatan
                          </span>
                        )}
                      </div>
                      <h3 className="text-[16px] font-extrabold text-[#1E1E2D] leading-snug">
                        {ch.title}
                      </h3>
                      <p className="text-[12px] text-[#6C6E7E] mt-1 line-clamp-2">{ch.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="w-2/3 h-1.5 rounded-full bg-white overflow-hidden">
                      <div className="h-full rounded-full bg-[#463FA8]" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-[12px] font-bold text-[#463FA8]">Baca Materi →</span>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* TAB 2: LINIMASA SEJARAH */}
      {subTab === 'linimasa' && (
        <div className="space-y-5">
          <div className="bg-[#F4F3FC] rounded-[22px] p-5 border border-[#E5E2FA] flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-[17px] font-extrabold text-[#1E1E2D]">
                Linimasa Peristiwa Penting Sejarah
              </h2>
              <p className="text-[12.5px] text-[#6C6E7E] mt-0.5">
                Pahami alur kronologis &amp; hubungan kausalitas antarera dari Praaksara hingga Reformasi dan Perang Dingin.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { key: 'semua', label: 'Semua Era' },
                { key: 'praaksara', label: 'Praaksara' },
                { key: 'kerajaan', label: 'Kerajaan' },
                { key: 'kolonial', label: 'Kolonial' },
                { key: 'pergerakan', label: 'Pergerakan' },
                { key: 'kontemporer', label: 'Kontemporer & Dunia' },
              ].map((er) => (
                <button
                  key={er.key}
                  type="button"
                  onClick={() => setTimelineEraFilter(er.key)}
                  className={`px-3.5 py-1.5 rounded-full text-[11.5px] font-bold transition cursor-pointer ${
                    timelineEraFilter === er.key
                      ? 'bg-[#463FA8] text-white'
                      : 'bg-white text-[#6C6E7E] hover:text-[#463FA8]'
                  }`}
                >
                  {er.label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative pl-6 sm:pl-8 space-y-5 before:content-[''] before:absolute before:left-2.5 sm:before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#DFDCF7]">
            {filteredTimeline.map((ev) => (
              <div
                key={ev.id}
                className="relative bg-white rounded-[22px] p-5 border border-[#ECECF6] shadow-[0_4px_18px_-10px_rgba(30,30,45,0.06)]"
              >
                <span className="absolute -left-[22px] sm:-left-[26px] top-6 w-3.5 h-3.5 rounded-full bg-[#463FA8] ring-4 ring-[#ECE9FC]" />

                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#463FA8] text-white text-[11.5px] font-bold">
                      {ev.year}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F4F3FC] text-[#463FA8] text-[11px] font-bold">
                      {ev.eraLabel}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectChapter(ev.chapterId)}
                      className="px-3 py-1.5 rounded-full bg-[#F5F6FA] hover:bg-[#ECEAF9] text-[#463FA8] text-[11.5px] font-bold transition cursor-pointer"
                    >
                      Buka Materi
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartPackage(ev.packageId)}
                      className="px-3 py-1.5 rounded-full bg-[#ECF9F1] hover:bg-[#DDF2E5] text-[#0F8B4C] text-[11.5px] font-bold transition cursor-pointer"
                    >
                      Latihan 20 Soal
                    </button>
                  </div>
                </div>

                <h3 className="text-[16px] font-extrabold text-[#1E1E2D]">{ev.title}</h3>
                <p className="text-[13px] text-[#4A4C5E] leading-relaxed mt-1.5">{ev.summary}</p>

                <div className="flex flex-wrap items-center gap-1.5 mt-3">
                  <span className="text-[11px] font-bold text-[#8B8D9B] mr-1">Tokoh Kunci:</span>
                  {ev.keyFigures.map((fig) => (
                    <span
                      key={fig}
                      className="px-2.5 py-0.5 rounded-full bg-[#FAFBFD] border border-[#ECECF6] text-[11px] font-semibold text-[#3B3D4E]"
                    >
                      {fig}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: KARTU HAFALAN (FLASHCARDS) */}
      {subTab === 'flashcard' && currentCard && (
        <div className="max-w-3xl mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F4F3FC] rounded-2xl p-4 border border-[#E5E2FA]">
            <div>
              <div className="text-[14px] font-extrabold text-[#1E1E2D]">
                Kartu {cardIdx + 1} dari {cardDeck.length} • {masteredCount} Sudah Dikuasai
              </div>
              <div className="text-[12px] text-[#6C6E7E]">
                Klik kartu di bawah untuk membalik dan melihat jawaban ringkasnya.
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setCardDeck([...flashcards].sort(() => Math.random() - 0.5));
                setCardIdx(0);
                setIsFlipped(false);
              }}
              className="px-4 py-2 rounded-full bg-white hover:bg-[#ECEAF9] text-[#463FA8] text-[12px] font-bold inline-flex items-center gap-1.5 border border-[#DFDCF8] transition cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Acak Urutan
            </button>
          </div>

          <div
            onClick={() => setIsFlipped((v) => !v)}
            className={`min-h-[270px] rounded-[26px] p-7 sm:p-9 border transition cursor-pointer flex flex-col justify-between shadow-[0_10px_30px_-14px_rgba(70,63,168,0.2)] ${
              isFlipped
                ? 'bg-[#463FA8] text-white border-[#3B3596]'
                : 'bg-white text-[#1E1E2D] border-[#E4E2F6] hover:border-[#463FA8]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                    isFlipped ? 'bg-white/15 text-white' : 'bg-[#F4F3FC] text-[#463FA8]'
                  }`}
                >
                  {currentCard.grade} • {currentCard.eraLabel}
                </span>
                {masteredFlashcards[currentCard.id] && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#0F8B4C] text-white text-[10.5px] font-bold">
                    ✓ Dikuasai
                  </span>
                )}
              </div>
              <span
                className={`inline-flex items-center gap-1 text-[11.5px] font-semibold ${
                  isFlipped ? 'text-indigo-200' : 'text-[#8B8D9B]'
                }`}
              >
                <RotateCw className="w-3.5 h-3.5" />
                {isFlipped ? 'Klik untuk sisi depan' : 'Klik untuk jawaban'}
              </span>
            </div>

            {!isFlipped ? (
              <div className="my-6 text-center space-y-2.5">
                <h3 className="text-[22px] sm:text-[25px] font-extrabold text-[#1E1E2D]">
                  {currentCard.frontTitle}
                </h3>
                <p className="text-[14px] text-[#6C6E7E] max-w-xl mx-auto">
                  {currentCard.frontHint}
                </p>
              </div>
            ) : (
              <div className="my-5 space-y-3">
                <div className="text-[12px] uppercase tracking-wider font-bold text-indigo-200">
                  Penjelasan Konsep
                </div>
                <p className="text-[14.5px] leading-relaxed font-medium text-white">
                  {currentCard.backAnswer}
                </p>
                <div className="p-3 rounded-xl bg-white/10 text-[12.5px] text-indigo-100">
                  <strong>Catatan TKA:</strong> {currentCard.keyFact}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between text-[11.5px] opacity-80">
              <span>Sumber: Rangkuman Sejarah SMA</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectChapter(currentCard.chapterId);
                }}
                className={`font-bold hover:underline cursor-pointer ${
                  isFlipped ? 'text-white' : 'text-[#463FA8]'
                }`}
              >
                Baca Bab Lengkap →
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setCardIdx((i) => (i - 1 + cardDeck.length) % cardDeck.length);
                  setIsFlipped(false);
                }}
                className="px-4 py-2.5 rounded-full bg-[#F5F6FA] hover:bg-[#ECEAF9] text-[#1E1E2D] text-[12.5px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Sebelumnya
              </button>
              <button
                type="button"
                onClick={() => {
                  setCardIdx((i) => (i + 1) % cardDeck.length);
                  setIsFlipped(false);
                }}
                className="px-4 py-2.5 rounded-full bg-[#F5F6FA] hover:bg-[#ECEAF9] text-[#1E1E2D] text-[12.5px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                Berikutnya
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onToggleFlashcardMastered(currentCard.id)}
              className={`px-5 py-2.5 rounded-full text-[12.5px] font-bold inline-flex items-center gap-2 transition cursor-pointer ${
                masteredFlashcards[currentCard.id]
                  ? 'bg-[#ECF9F1] text-[#0F8B4C] border border-[#A9E0C0]'
                  : 'bg-[#463FA8] hover:bg-[#3A3392] text-white shadow-sm'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {masteredFlashcards[currentCard.id] ? 'Sudah Dikuasai (Batalkan)' : 'Tandai Sudah Hafal'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
