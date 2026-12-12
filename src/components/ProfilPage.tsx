import React, { useState } from 'react';
import { Award, Check, Flame, Lock, LogOut, RotateCcw, ShieldCheck } from 'lucide-react';
import type { AttemptRecord, HistoryChapter, UserProfile } from '../types';
import { StudentAvatar } from './Illustrations';

interface ProfilPageProps {
  user: UserProfile;
  chapters: HistoryChapter[];
  completedSections: Record<string, boolean>;
  attempts: AttemptRecord[];
  onSaveProfile: (updated: UserProfile) => void;
  onResetDemo: () => void;
  onLogout: () => void;
}

export const ProfilPage: React.FC<ProfilPageProps> = ({
  user,
  chapters,
  completedSections,
  attempts,
  onSaveProfile,
  onResetDemo,
  onLogout,
}) => {
  const [name, setName] = useState(user.name);
  const [school, setSchool] = useState(user.school);
  const [classLabel, setClassLabel] = useState(user.classLabel);
  const [nisn, setNisn] = useState(user.nisn);
  const [activeGrade, setActiveGrade] = useState<UserProfile['activeGrade']>(user.activeGrade);
  const [targetScore, setTargetScore] = useState<string>(
    user.targetScore !== null && user.targetScore > 0 ? String(user.targetScore) : ''
  );
  const [dailyReminder, setDailyReminder] = useState<boolean>(user.dailyReminder);
  const [autoShowExplanation, setAutoShowExplanation] = useState<boolean>(user.autoShowExplanation);
  const [savedToast, setSavedToast] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [targetError, setTargetError] = useState('');

  const displayName = user.name.trim() || 'Tanpa Nama';
  const displayClass = user.classLabel.trim() || 'Kelas belum diisi';
  const displaySchool = user.school.trim() || 'Sekolah belum diisi';
  const displayNisn = user.nisn.trim() || 'Belum diisi';

  const hasHighScore = attempts.some((a) => a.score >= 85);
  const kerajaanChapters = chapters.filter((c) => c.eraKey === 'kerajaan');
  const totalKerajaanSections = kerajaanChapters.reduce((sum, c) => sum + c.sections.length, 0);
  const doneKerajaanSections = kerajaanChapters.reduce(
    (sum, c) => sum + c.sections.filter((s) => completedSections[s.id]).length,
    0
  );
  const unlockedNusantara =
    totalKerajaanSections > 0 && doneKerajaanSections >= totalKerajaanSections;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const rawTarget = targetScore.trim();
    let parsedTarget: number | null = null;
    if (rawTarget !== '') {
      const n = Number(rawTarget);
      if (Number.isNaN(n) || n < 1 || n > 100) {
        setTargetError('Target skor harus bernilai antara 1 hingga 100.');
        return;
      }
      parsedTarget = Math.round(n * 10) / 10;
    }

    setTargetError('');
    onSaveProfile({
      ...user,
      name: name.trim(),
      school: school.trim(),
      classLabel: classLabel.trim(),
      nisn: nisn.trim(),
      activeGrade,
      targetScore: parsedTarget,
      dailyReminder,
      autoShowExplanation,
    });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Top Profile Banner */}
      <div className="bg-[#F4F3FC] rounded-[24px] p-6 border border-[#E6E3FA] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <StudentAvatar name={displayName} size="lg" />
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-[20px] font-extrabold text-[#1E1E2D]">{displayName}</h2>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                  user.streakDays > 0
                    ? 'bg-[#ECF9F1] text-[#0F8B4C]'
                    : 'bg-white text-[#6C6E7E] border border-[#E5E2FA]'
                }`}
              >
                Streak {user.streakDays} Hari
              </span>
            </div>
            <div className="text-[12.5px] text-[#6C6E7E] mt-0.5">
              {displayClass} • {displaySchool}
            </div>
            <div className="text-[11.5px] font-bold text-[#463FA8] mt-1">
              NISN {displayNisn}
            </div>
          </div>
        </div>

        <div className="text-left sm:text-right">
          <div className="text-[11.5px] font-medium text-[#6C6E7E]">Total Jam Belajar</div>
          <div className="text-[24px] font-extrabold text-[#463FA8] mt-0.5">
            {user.studyHours.toFixed(1).replace('.', ',')} Jam
          </div>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSave}
          className="xl:col-span-7 bg-white rounded-[24px] p-6 border border-[#ECECF6] shadow-[0_6px_24px_-12px_rgba(30,30,45,0.08)] space-y-5"
        >
          <h3 className="text-[16px] font-extrabold text-[#1E1E2D]">
            Identitas, Target &amp; Preferensi Belajar
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11.5px] font-semibold text-[#6C6E7E] mb-1.5">
                Nama Lengkap Siswa
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tanpa Nama (isi nama kamu)"
                className="w-full px-4 py-2.5 rounded-full bg-[#FAFBFD] border border-[#E4E5F2] text-[13px] font-semibold text-[#1E1E2D] focus:outline-none focus:border-[#463FA8]"
              />
            </div>

            <div>
              <label className="block text-[11.5px] font-semibold text-[#6C6E7E] mb-1.5">
                Asal Sekolah
              </label>
              <input
                type="text"
                value={school}
                onChange={(e) => setSchool(e.target.value)}
                placeholder="Belum diisi"
                className="w-full px-4 py-2.5 rounded-full bg-[#FAFBFD] border border-[#E4E5F2] text-[13px] font-semibold text-[#1E1E2D] focus:outline-none focus:border-[#463FA8]"
              />
            </div>

            <div>
              <label className="block text-[11.5px] font-semibold text-[#6C6E7E] mb-1.5">
                Kelas / Peminatan
              </label>
              <input
                type="text"
                value={classLabel}
                onChange={(e) => setClassLabel(e.target.value)}
                placeholder="Belum diisi"
                className="w-full px-4 py-2.5 rounded-full bg-[#FAFBFD] border border-[#E4E5F2] text-[13px] font-semibold text-[#1E1E2D] focus:outline-none focus:border-[#463FA8]"
              />
            </div>

            <div>
              <label className="block text-[11.5px] font-semibold text-[#6C6E7E] mb-1.5">
                NISN
              </label>
              <input
                type="text"
                value={nisn}
                onChange={(e) => setNisn(e.target.value)}
                placeholder="Belum diisi"
                className="w-full px-4 py-2.5 rounded-full bg-[#FAFBFD] border border-[#E4E5F2] text-[13px] font-semibold text-[#1E1E2D] focus:outline-none focus:border-[#463FA8]"
              />
            </div>

            <div>
              <label className="block text-[11.5px] font-semibold text-[#6C6E7E] mb-1.5">
                Jenjang Kelas Aktif
              </label>
              <select
                value={activeGrade}
                onChange={(e) => setActiveGrade(e.target.value as UserProfile['activeGrade'])}
                className="w-full px-4 py-2.5 rounded-full bg-[#FAFBFD] border border-[#E4E5F2] text-[13px] font-semibold text-[#1E1E2D] focus:outline-none focus:border-[#463FA8]"
              >
                <option value="">Belum dipilih</option>
                <option value="Kelas 10 SMA">Kelas 10 SMA</option>
                <option value="Kelas 11 SMA">Kelas 11 SMA</option>
                <option value="Kelas 12 SMA">Kelas 12 SMA</option>
              </select>
            </div>

            <div>
              <label className="block text-[11.5px] font-semibold text-[#6C6E7E] mb-1.5">
                Target Skor TKA Sejarah (Atur Sendiri)
              </label>
              <input
                type="number"
                step="0.5"
                min={1}
                max={100}
                value={targetScore}
                onChange={(e) => {
                  setTargetScore(e.target.value);
                  setTargetError('');
                }}
                placeholder="Belum ditetapkan (1–100)"
                className="w-full px-4 py-2.5 rounded-full bg-[#FAFBFD] border border-[#E4E5F2] text-[13px] font-semibold text-[#1E1E2D] focus:outline-none focus:border-[#463FA8]"
              />
              {targetError && (
                <p className="text-[11px] text-red-600 font-semibold mt-1">{targetError}</p>
              )}
            </div>
          </div>

          <div
            onClick={() => setDailyReminder((v) => !v)}
            className="p-4 rounded-2xl bg-[#FAFBFD] border border-[#ECECF6] flex items-center justify-between gap-4 cursor-pointer hover:border-[#C7C2F2] transition"
          >
            <div>
              <div className="text-[13.5px] font-bold text-[#1E1E2D]">Pengingat Latihan Harian</div>
              <div className="text-[11.5px] text-[#6C6E7E] mt-0.5">
                Kirim notifikasi pukul 19.00 WIB untuk menjaga streak belajar.
              </div>
            </div>
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition ${
                dailyReminder ? 'bg-[#463FA8] text-white' : 'border border-gray-300 bg-white'
              }`}
            >
              {dailyReminder && <Check className="w-3.5 h-3.5 stroke-[3]" />}
            </div>
          </div>

          <div
            onClick={() => setAutoShowExplanation((v) => !v)}
            className="p-4 rounded-2xl bg-[#FAFBFD] border border-[#ECECF6] flex items-center justify-between gap-4 cursor-pointer hover:border-[#C7C2F2] transition"
          >
            <div>
              <div className="text-[13.5px] font-bold text-[#1E1E2D]">
                Tampilkan Pembahasan Otomatis
              </div>
              <div className="text-[11.5px] text-[#6C6E7E] mt-0.5">
                Buka ringkasan jawaban benar &amp; pembahasan 20 soal langsung di akhir paket.
              </div>
            </div>
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition ${
                autoShowExplanation ? 'bg-[#463FA8] text-white' : 'border border-gray-300 bg-white'
              }`}
            >
              {autoShowExplanation && <Check className="w-3.5 h-3.5 stroke-[3]" />}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onLogout}
                className="px-4 py-2 rounded-full bg-[#FDF3F3] hover:bg-[#FADEDE] text-[#B43C3C] text-[12.5px] font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Keluar Akun
              </button>
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="px-3.5 py-2 rounded-full bg-[#F5F6FA] hover:bg-[#ECEAF9] text-[#6C6E7E] text-[12px] font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset ke 0
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onResetDemo();
                    setName('');
                    setSchool('');
                    setClassLabel('');
                    setNisn('');
                    setActiveGrade('');
                    setTargetScore('');
                    setDailyReminder(false);
                    setAutoShowExplanation(false);
                    setConfirmReset(false);
                  }}
                  className="px-3.5 py-2 rounded-full bg-[#FFF3E0] text-[#B4690E] text-[12px] font-bold cursor-pointer"
                >
                  Yakin Reset ke 0?
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              {savedToast && (
                <span className="text-[12px] font-bold text-[#0F8B4C]">
                  ✓ Pengaturan tersimpan
                </span>
              )}
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[#463FA8] hover:bg-[#3A3392] text-white text-[13px] font-bold shadow-sm transition cursor-pointer"
              >
                Simpan Pengaturan
              </button>
            </div>
          </div>
        </form>

        {/* Right: Lencana Pencapaian */}
        <div className="xl:col-span-5 bg-white rounded-[24px] p-6 border border-[#ECECF6] shadow-[0_6px_24px_-12px_rgba(30,30,45,0.08)] space-y-3.5">
          <h3 className="text-[16px] font-extrabold text-[#1E1E2D] mb-1">
            Lencana Pencapaian
          </h3>

          <div
            className={`p-4 rounded-2xl border flex items-center gap-3.5 ${
              unlockedNusantara
                ? 'bg-[#ECF9F1] border-[#D4F1E0]'
                : 'bg-[#FAFBFD] border-[#ECECF6] opacity-75'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                unlockedNusantara ? 'bg-[#0F8B4C] text-white' : 'bg-[#EAEBF3] text-[#8E90A0]'
              }`}
            >
              {unlockedNusantara ? <ShieldCheck className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
            </div>
            <div>
              <div className="text-[13.5px] font-extrabold text-[#1E1E2D]">
                Penjelajah Nusantara {unlockedNusantara ? '(Terbuka!)' : '(Terkunci)'}
              </div>
              <div className={`text-[11.5px] ${unlockedNusantara ? 'text-[#0F8B4C]' : 'text-[#6C6E7E]'}`}>
                Tuntas 100% bab Kerajaan Nusantara ({doneKerajaanSections}/{totalKerajaanSections} subtopik)
              </div>
            </div>
          </div>

          <div
            className={`p-4 rounded-2xl border flex items-center gap-3.5 ${
              user.streakDays >= 5
                ? 'bg-[#F4F3FC] border-[#E5E2FA]'
                : 'bg-[#FAFBFD] border-[#ECECF6] opacity-75'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                user.streakDays >= 5 ? 'bg-[#463FA8] text-white' : 'bg-[#EAEBF3] text-[#8E90A0]'
              }`}
            >
              {user.streakDays >= 5 ? <Flame className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
            </div>
            <div>
              <div className="text-[13.5px] font-extrabold text-[#1E1E2D]">
                Konsisten 5 Hari {user.streakDays >= 5 ? '(Terbuka!)' : '(Terkunci)'}
              </div>
              <div className={`text-[11.5px] ${user.streakDays >= 5 ? 'text-[#463FA8]' : 'text-[#6C6E7E]'}`}>
                Belajar berturut-turut ({user.streakDays}/5 hari minggu ini)
              </div>
            </div>
          </div>

          <div
            className={`p-4 rounded-2xl border flex items-center gap-3.5 ${
              hasHighScore
                ? 'bg-[#FFF8EC] border-[#F6D79E]'
                : 'bg-[#FAFBFD] border-[#ECECF6] opacity-75'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                hasHighScore ? 'bg-[#D97706] text-white' : 'bg-[#EAEBF3] text-[#8E90A0]'
              }`}
            >
              {hasHighScore ? <Award className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
            </div>
            <div>
              <div className="text-[13.5px] font-extrabold text-[#1E1E2D]">
                Pejuang 1945 {hasHighScore ? '(Terbuka!)' : '(Terkunci)'}
              </div>
              <div className="text-[11.5px] text-[#6C6E7E]">
                Selesaikan satu paket 20 soal dengan skor ≥ 85
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
