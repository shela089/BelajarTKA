import React, { useState } from 'react';
import {
  LayoutGrid,
  BookOpen,
  FileText,
  BarChart3,
  User,
  Search,
  Bell,
  Clock,
  Menu,
  X,
  ArrowUpRight,
  History,
  Target,
  Pencil,
} from 'lucide-react';
import type { HistoryChapter, PageId, QuizPackage, UserProfile } from '../types';
import type { TimelineEvent } from '../data/timelineAndFlashcards';
import { BrandLogoIcon, StudentAvatar } from './Illustrations';
import { formatDurationMMSS } from '../utils/scoring';

interface GlobalSearchResults {
  chapters: HistoryChapter[];
  packages: QuizPackage[];
  events: TimelineEvent[];
}

interface AppShellProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  user: UserProfile;
  currentAvgScore: number;
  onUpdateTargetScore: (newTarget: number | null) => void;
  pageTitle: string;
  pageSubtitle: string;
  quizTimerSeconds?: number | null;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  globalSearchResults: GlobalSearchResults;
  onOpenChapter: (id: string) => void;
  onStartPackage: (id: string) => void;
  onOpenTimeline: () => void;
  unreadNotifCount: number;
  onClearNotifs: () => void;
  attemptsCount: number;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: PageId; href: string; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', href: './home.html', label: 'Home', icon: LayoutGrid },
  { id: 'materi', href: './materi.html', label: 'Materi', icon: BookOpen },
  { id: 'latihan', href: './latihan.html', label: 'Latihan Soal', icon: FileText },
  { id: 'analisis', href: './analisis.html', label: 'Analisis Hasil', icon: BarChart3 },
  { id: 'profil', href: './profil.html', label: 'Profil Saya', icon: User },
];

export const AppShell: React.FC<AppShellProps> = ({
  activePage,
  onNavigate,
  user,
  currentAvgScore,
  onUpdateTargetScore,
  pageTitle,
  pageSubtitle,
  quizTimerSeconds,
  searchQuery,
  onSearchChange,
  globalSearchResults,
  onOpenChapter,
  onStartPackage,
  onOpenTimeline,
  unreadNotifCount,
  onClearNotifs,
  attemptsCount,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [targetModalOpen, setTargetModalOpen] = useState(false);
  const [targetInput, setTargetInput] = useState<string>(
    user.targetScore !== null && user.targetScore > 0 ? String(user.targetScore) : ''
  );
  const [targetError, setTargetError] = useState('');

  const hasTarget = user.targetScore !== null && user.targetScore > 0;
  const formattedTarget = hasTarget
    ? user.targetScore!.toFixed(1).replace('.', ',')
    : '0,0';
  const formattedCurrent = currentAvgScore.toFixed(1).replace('.', ',');

  const hasSearchResults =
    globalSearchResults.chapters.length > 0 ||
    globalSearchResults.packages.length > 0 ||
    globalSearchResults.events.length > 0;

  const openTargetEditor = () => {
    setTargetInput(hasTarget ? String(user.targetScore) : '');
    setTargetError('');
    setTargetModalOpen(true);
  };

  const handleSaveTargetModal = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = targetInput.trim();
    if (!raw) {
      onUpdateTargetScore(null);
      setTargetModalOpen(false);
      return;
    }
    const num = Number(raw);
    if (Number.isNaN(num) || num < 1 || num > 100) {
      setTargetError('Masukkan angka target antara 1 sampai 100.');
      return;
    }
    onUpdateTargetScore(Math.round(num * 10) / 10);
    setTargetModalOpen(false);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between py-6">
      <div>
        <div className="flex items-center gap-3 px-6 mb-8">
          <BrandLogoIcon />
          <div>
            <div className="font-bold text-[17px] text-white leading-tight">BelajarTKA</div>
            <div className="text-[11px] text-indigo-200 font-medium">TKA Sejarah SMA</div>
          </div>
        </div>

        <nav className="space-y-1.5 pl-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  onNavigate(item.id);
                }}
                className={`w-full flex items-center gap-3 px-5 py-3 text-[13.5px] transition-all cursor-pointer rounded-l-full ${
                  isActive
                    ? 'bg-white text-[#463FA8] font-bold shadow-sm'
                    : 'text-indigo-100/90 hover:text-white hover:bg-white/10 font-medium'
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      </div>

      {/* Interactive Target Skor TKA Card */}
      <div className="px-4 mt-6">
        <div className="bg-[#5851B8] rounded-2xl p-4 text-white border border-white/15">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[11.5px] text-indigo-100/90 font-medium">Target Skor TKA</span>
            <button
              type="button"
              onClick={openTargetEditor}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 hover:bg-white/25 text-[10px] font-bold text-white transition cursor-pointer"
              title="Atur Target Skor TKA"
            >
              <Pencil className="w-2.5 h-2.5" />
              {hasTarget ? 'Ubah' : 'Atur'}
            </button>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[24px] font-extrabold tracking-tight">{formattedTarget}</span>
            <span className="text-[11px] text-indigo-100 font-medium">
              Saat ini {formattedCurrent}
            </span>
          </div>
          {!hasTarget && (
            <button
              type="button"
              onClick={openTargetEditor}
              className="mt-2 w-full py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-[11px] font-bold text-white transition cursor-pointer"
            >
              + Tetapkan Target Skor
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen w-full bg-[#463FA8] flex">
      <aside className="hidden lg:block w-[225px] shrink-0 bg-[#463FA8] sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-[240px] bg-[#463FA8] h-full z-10 shadow-xl">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-4 text-white/80 hover:text-white cursor-pointer"
              aria-label="Tutup menu"
            >
              <X className="w-5 h-5" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Modal Atur Target Skor TKA */}
      {targetModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <form
            onSubmit={handleSaveTargetModal}
            className="w-full max-w-md bg-white rounded-[24px] p-6 shadow-2xl border border-[#ECECF6] space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#F4F3FC] text-[#463FA8] flex items-center justify-center">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[16px] font-extrabold text-[#1E1E2D]">
                    Atur Target Skor TKA Sejarah
                  </h3>
                  <p className="text-[11.5px] text-[#6C6E7E]">
                    Tentukan sendiri target skor TKA (skala 1–100).
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setTargetModalOpen(false)}
                className="text-[#8B8D9B] hover:text-[#1E1E2D] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-[12px] font-bold text-[#1E1E2D] mb-1.5">
                Target Skor TKA Kamu
              </label>
              <input
                type="number"
                step="0.5"
                min={1}
                max={100}
                value={targetInput}
                onChange={(e) => {
                  setTargetInput(e.target.value);
                  setTargetError('');
                }}
                placeholder="Contoh: 85 (kosongkan untuk reset ke 0)"
                autoFocus
                className="w-full px-4 py-3 rounded-full bg-[#F5F6FA] border border-[#E2E3F0] text-[14px] font-bold text-[#1E1E2D] focus:outline-none focus:border-[#463FA8] focus:bg-white"
              />
              {targetError && (
                <p className="text-[11.5px] text-red-600 font-semibold mt-1.5">{targetError}</p>
              )}
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setTargetModalOpen(false)}
                className="px-4 py-2 rounded-full bg-[#F5F6FA] text-[#6C6E7E] text-[12.5px] font-bold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-[#463FA8] hover:bg-[#3A3392] text-white text-[12.5px] font-bold shadow-sm cursor-pointer"
              >
                Simpan Target
              </button>
            </div>
          </form>
        </div>
      )}

      <main className="flex-1 bg-white lg:rounded-l-[28px] min-h-screen overflow-x-hidden shadow-2xl">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-6">
          <header className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-xl bg-[#F4F3FC] text-[#463FA8] cursor-pointer"
                aria-label="Buka navigasi"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-[22px] sm:text-[25px] font-extrabold text-[#463FA8] leading-tight">
                  {pageTitle}
                </h1>
                <p className="text-[12.5px] text-[#6C6E7E] mt-0.5">{pageSubtitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 relative">
              {typeof quizTimerSeconds === 'number' ? (
                <div
                  className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-[13.5px] border ${
                    quizTimerSeconds <= 120
                      ? 'bg-[#FDF3F3] text-[#C93B3B] border-[#F5C6C6]'
                      : 'bg-[#F4F3FC] text-[#463FA8] border-[#E4E1F9]'
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  <span>{formatDurationMMSS(quizTimerSeconds)}</span>
                </div>
              ) : (
                <>
                  {searchOpen && (
                    <div className="relative">
                      <div className="flex items-center bg-[#F5F6FA] border border-[#E2E3F0] rounded-full px-3.5 py-1.5">
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => onSearchChange(e.target.value)}
                          placeholder="Cari materi, linimasa, paket..."
                          autoFocus
                          className="bg-transparent text-[13px] w-44 sm:w-60 focus:outline-none text-[#1E1E2D]"
                        />
                        {searchQuery && (
                          <button
                            type="button"
                            onClick={() => onSearchChange('')}
                            className="text-gray-400 hover:text-gray-600 cursor-pointer"
                            aria-label="Hapus pencarian"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      {searchQuery.trim().length > 0 && (
                        <div className="absolute right-0 top-11 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-[#ECECF6] p-3 z-50 max-h-96 overflow-y-auto">
                          {!hasSearchResults ? (
                            <div className="py-5 text-center text-[12.5px] text-[#6C6E7E]">
                              Tidak ditemukan hasil untuk &ldquo;{searchQuery}&rdquo;.
                            </div>
                          ) : (
                            <div className="space-y-3">
                              {globalSearchResults.chapters.length > 0 && (
                                <div>
                                  <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#8B8D9B] px-2 mb-1">
                                    Bab Materi Sejarah
                                  </div>
                                  {globalSearchResults.chapters.map((ch) => (
                                    <button
                                      key={ch.id}
                                      type="button"
                                      onClick={() => {
                                        setSearchOpen(false);
                                        onOpenChapter(ch.id);
                                      }}
                                      className="w-full text-left px-2.5 py-2 rounded-xl hover:bg-[#F4F3FC] flex items-center justify-between gap-2 transition cursor-pointer"
                                    >
                                      <div className="min-w-0">
                                        <div className="text-[12.5px] font-bold text-[#1E1E2D] truncate">
                                          {ch.title}
                                        </div>
                                        <div className="text-[11px] text-[#6C6E7E]">
                                          {ch.setCode} • {ch.grade}
                                        </div>
                                      </div>
                                      <ArrowUpRight className="w-3.5 h-3.5 text-[#463FA8] shrink-0" />
                                    </button>
                                  ))}
                                </div>
                              )}

                              {globalSearchResults.packages.length > 0 && (
                                <div>
                                  <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#8B8D9B] px-2 mb-1">
                                    Paket Soal (20 Soal)
                                  </div>
                                  {globalSearchResults.packages.map((pkg) => (
                                    <button
                                      key={pkg.id}
                                      type="button"
                                      onClick={() => {
                                        setSearchOpen(false);
                                        onStartPackage(pkg.id);
                                      }}
                                      className="w-full text-left px-2.5 py-2 rounded-xl hover:bg-[#ECF9F1] flex items-center justify-between gap-2 transition cursor-pointer"
                                    >
                                      <div className="min-w-0">
                                        <div className="text-[12.5px] font-bold text-[#1E1E2D] truncate">
                                          {pkg.code}: {pkg.title}
                                        </div>
                                        <div className="text-[11px] text-[#0F8B4C]">
                                          {pkg.questions.length} Soal • {pkg.durationMinutes} Menit
                                        </div>
                                      </div>
                                      <ArrowUpRight className="w-3.5 h-3.5 text-[#0F8B4C] shrink-0" />
                                    </button>
                                  ))}
                                </div>
                              )}

                              {globalSearchResults.events.length > 0 && (
                                <div>
                                  <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#8B8D9B] px-2 mb-1">
                                    Linimasa Peristiwa
                                  </div>
                                  {globalSearchResults.events.map((ev) => (
                                    <button
                                      key={ev.id}
                                      type="button"
                                      onClick={() => {
                                        setSearchOpen(false);
                                        onOpenTimeline();
                                      }}
                                      className="w-full text-left px-2.5 py-2 rounded-xl hover:bg-[#FBF2F8] flex items-center justify-between gap-2 transition cursor-pointer"
                                    >
                                      <div className="min-w-0">
                                        <div className="text-[12.5px] font-bold text-[#1E1E2D] truncate">
                                          {ev.title}
                                        </div>
                                        <div className="text-[11px] text-[#9B2C7B]">
                                          {ev.year} • {ev.eraLabel}
                                        </div>
                                      </div>
                                      <History className="w-3.5 h-3.5 text-[#9B2C7B] shrink-0" />
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen((v) => !v);
                      setNotifOpen(false);
                    }}
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition cursor-pointer ${
                      searchOpen
                        ? 'bg-[#463FA8] text-white'
                        : 'bg-[#F5F6FA] hover:bg-[#ECEAF9] text-[#463FA8]'
                    }`}
                    title="Cari Materi & Soal"
                  >
                    <Search className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setNotifOpen((v) => !v);
                      setSearchOpen(false);
                    }}
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition relative cursor-pointer ${
                      notifOpen
                        ? 'bg-[#463FA8] text-white'
                        : 'bg-[#F5F6FA] hover:bg-[#ECEAF9] text-[#463FA8]'
                    }`}
                    title="Notifikasi"
                  >
                    <Bell className="w-4 h-4" />
                    {unreadNotifCount > 0 && (
                      <span className="w-2 h-2 rounded-full bg-[#E11D48] absolute top-2 right-2 ring-2 ring-white" />
                    )}
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => onNavigate('profil')}
                className="flex items-center gap-2.5 pl-1.5 pr-3.5 py-1 rounded-full bg-[#F5F6FA] hover:bg-[#ECEAF9] transition cursor-pointer"
              >
                <StudentAvatar name={user.name} size="sm" />
                <div className="text-left hidden sm:block">
                  <div className="text-[12.5px] font-bold text-[#1E1E2D] leading-tight">
                    {user.name.trim() || 'Tanpa Nama'}
                  </div>
                  <div className="text-[10.5px] text-[#6C6E7E] leading-tight">
                    {user.classLabel.trim() || (user.activeGrade ? user.activeGrade : 'Profil belum diisi')}
                  </div>
                </div>
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-xl border border-[#ECECF6] p-4 z-50">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-[13.5px] text-[#1E1E2D]">Aktivitas Belajar</span>
                    <div className="flex items-center gap-2.5">
                      {unreadNotifCount > 0 && (
                        <button
                          type="button"
                          onClick={onClearNotifs}
                          className="text-[11px] text-[#463FA8] font-semibold hover:underline cursor-pointer"
                        >
                          Tandai dibaca
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setNotifOpen(false)}
                        className="text-[11px] text-[#6C6E7E] font-semibold cursor-pointer"
                      >
                        Tutup
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2 text-[12px] text-[#6C6E7E]">
                    {!hasTarget && (
                      <button
                        type="button"
                        onClick={() => {
                          setNotifOpen(false);
                          onClearNotifs();
                          openTargetEditor();
                        }}
                        className="w-full text-left p-2.5 rounded-xl bg-[#FFF8EC] hover:bg-[#FCEFD7] text-[#9A5B00] transition cursor-pointer"
                      >
                        <span className="font-semibold">Atur Target Skor TKA Kamu</span>
                        <p className="mt-0.5 text-[11px]">
                          Target skor masih 0. Klik untuk menentukan target sendiri →
                        </p>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        onClearNotifs();
                        onStartPackage('paket-4');
                      }}
                      className="w-full text-left p-2.5 rounded-xl bg-[#F4F3FC] hover:bg-[#EAE7FB] transition cursor-pointer"
                    >
                      <span className="font-semibold text-[#463FA8]">
                        Paket Soal TKA Sejarah Siap (20 Soal)
                      </span>
                      <p className="mt-0.5 text-[11px]">
                        Kerjakan 20 soal dan buka pembahasan lengkap di akhir →
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        onNavigate('analisis');
                      }}
                      className="w-full text-left p-2.5 rounded-xl bg-[#ECF9F1] hover:bg-[#DFF3E7] text-[#0F8B4C] transition cursor-pointer"
                    >
                      <span className="font-semibold">
                        Streak {user.streakDays} Hari • {attemptsCount} Tryout Selesai
                      </span>
                      <p className="mt-0.5 text-[11px]">
                        Rata-rata skor saat ini {formattedCurrent}. Lihat analisis →
                      </p>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </header>

          {children}
        </div>
      </main>
    </div>
  );
};
