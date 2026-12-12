import React, { useState } from 'react';
import { Eye, EyeOff, Check, UserCircle2 } from 'lucide-react';
import { BrandLogoIcon, CandiIllustration } from './Illustrations';

interface AuthScreenProps {
  onLogin: (payload: { name?: string; email: string; grade?: '' | 'Kelas 10 SMA' | 'Kelas 11 SMA' | 'Kelas 12 SMA' }) => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [grade, setGrade] = useState<'' | 'Kelas 10 SMA' | 'Kelas 11 SMA' | 'Kelas 12 SMA'>('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [forgotNotice, setForgotNotice] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMsg('Email dan kata sandi wajib diisi.');
      return;
    }
    setErrorMsg('');
    if (mode === 'register') {
      onLogin({
        name: fullName.trim(),
        email: email.trim(),
        grade,
      });
    } else {
      onLogin({ email: email.trim() });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#F3F4FA] flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-[920px] bg-white rounded-[28px] shadow-[0_20px_60px_-15px_rgba(70,63,168,0.16)] overflow-hidden grid grid-cols-1 md:grid-cols-12">
        {/* Left Indigo Hero Panel */}
        <div className="md:col-span-5 bg-[#463FA8] text-white p-8 flex flex-col justify-between">
          <div>
            {/* Brand */}
            <div className="flex items-center gap-3 mb-8">
              <BrandLogoIcon />
              <div>
                <div className="font-bold text-[17px] leading-tight">BelajarTKA</div>
                <div className="text-[11px] text-indigo-200 font-medium">TKA Sejarah SMA</div>
              </div>
            </div>

            <h1 className="text-[28px] font-bold leading-[1.2] tracking-tight mb-3">
              Pahami alur sejarah tanpa hafalan kaku.
            </h1>
            <p className="text-[13px] leading-relaxed text-indigo-100/90">
              Ringkasan bab Kelas 10–12, linimasa peristiwa penting, dan latihan soal HOTS (20 soal/paket) dengan pembahasan di akhir.
            </p>
          </div>

          {/* Center Preview Card */}
          <div className="mt-8 bg-[#5750B8] rounded-2xl p-4 border border-white/10">
            <div className="bg-[#F6F6FC] rounded-xl overflow-hidden h-[145px] flex items-center justify-center p-2">
              <CandiIllustration className="w-full h-full" />
            </div>
            <div className="mt-3.5 flex items-center justify-between text-[11.5px] font-semibold text-indigo-100">
              <span>Kurikulum Merdeka &amp; K-13</span>
              <span className="text-white">120+ Soal TKA</span>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="md:col-span-7 p-8 sm:p-11 flex flex-col justify-center">
          {/* Segmented Toggle */}
          <div className="inline-flex bg-[#F5F6FA] p-1 rounded-full self-start mb-7">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg('');
              }}
              className={`px-6 py-2 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                mode === 'login'
                  ? 'bg-[#463FA8] text-white shadow-sm'
                  : 'text-[#6C6E7E] hover:text-[#1E1E2D]'
              }`}
            >
              Masuk
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setErrorMsg('');
              }}
              className={`px-6 py-2 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                mode === 'register'
                  ? 'bg-[#463FA8] text-white shadow-sm'
                  : 'text-[#6C6E7E] hover:text-[#1E1E2D]'
              }`}
            >
              Daftar Akun
            </button>
          </div>

          <h2 className="text-[24px] font-bold text-[#1E1E2D] mb-1">
            {mode === 'login' ? 'Selamat datang kembali' : 'Buat Akun Siswa'}
          </h2>
          <p className="text-[13px] text-[#6C6E7E] mb-6">
            {mode === 'login'
              ? 'Masuk dengan akun siswa untuk melanjutkan progres belajarmu.'
              : 'Lengkapi data dirimu untuk mulai latihan TKA Sejarah SMA.'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[12px] font-semibold text-[#1E1E2D] mb-1.5">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Masukkan nama lengkap"
                    className="w-full px-4 py-3 rounded-full bg-[#F5F6FA] border border-[#E6E7F2] text-[13.5px] text-[#1E1E2D] focus:outline-none focus:border-[#463FA8] focus:bg-white transition"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-[#1E1E2D] mb-1.5">
                    Jenjang Kelas
                  </label>
                  <select
                    value={grade}
                    onChange={(e) =>
                      setGrade(e.target.value as '' | 'Kelas 10 SMA' | 'Kelas 11 SMA' | 'Kelas 12 SMA')
                    }
                    className="w-full px-4 py-3 rounded-full bg-[#F5F6FA] border border-[#E6E7F2] text-[13.5px] text-[#1E1E2D] focus:outline-none focus:border-[#463FA8] focus:bg-white transition"
                  >
                    <option value="">Pilih Jenjang Kelas</option>
                    <option value="Kelas 10 SMA">Kelas 10 SMA</option>
                    <option value="Kelas 11 SMA">Kelas 11 SMA</option>
                    <option value="Kelas 12 SMA">Kelas 12 SMA</option>
                  </select>
                </div>
              </div>
            )}

            <div>
              <label className="block text-[12px] font-semibold text-[#1E1E2D] mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@sekolah.sch.id"
                className="w-full px-4 py-3 rounded-full bg-[#F5F6FA] border border-[#E6E7F2] text-[13.5px] text-[#1E1E2D] focus:outline-none focus:border-[#463FA8] focus:bg-white transition"
              />
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#1E1E2D] mb-1.5">
                Kata Sandi
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="w-full px-4 py-3 pr-11 rounded-full bg-[#F5F6FA] border border-[#E6E7F2] text-[13.5px] text-[#1E1E2D] focus:outline-none focus:border-[#463FA8] focus:bg-white transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6C6E7E] hover:text-[#463FA8] cursor-pointer"
                  aria-label="Tampilkan kata sandi"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {mode === 'login' && (
              <div className="flex items-center justify-between text-[12px] pt-1">
                <button
                  type="button"
                  onClick={() => setRememberMe((v) => !v)}
                  className="flex items-center gap-2 text-[#6C6E7E] cursor-pointer"
                >
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center transition ${
                      rememberMe ? 'bg-[#463FA8] text-white' : 'border border-gray-300 bg-white'
                    }`}
                  >
                    {rememberMe && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                  </span>
                  Ingat sesi saya
                </button>
                <button
                  type="button"
                  onClick={() => setForgotNotice((v) => !v)}
                  className="font-semibold text-[#463FA8] hover:underline cursor-pointer"
                >
                  Lupa kata sandi?
                </button>
              </div>
            )}

            {forgotNotice && (
              <div className="text-[12px] bg-[#F4F3FC] text-[#463FA8] px-3.5 py-2.5 rounded-xl border border-[#DFDCF8]">
                Mode demo aktif: langsung klik tombol <strong>Masuk ke BelajarTKA</strong> untuk masuk ke akun siswa.
              </div>
            )}

            {errorMsg && (
              <div className="text-[12px] bg-red-50 text-red-600 px-3.5 py-2.5 rounded-xl border border-red-200">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#463FA8] hover:bg-[#3A3392] text-white font-semibold text-[13.5px] shadow-md shadow-indigo-900/15 transition cursor-pointer mt-2"
            >
              {mode === 'login' ? 'Masuk ke BelajarTKA' : 'Daftar & Mulai Belajar'}
            </button>

            <div className="relative flex items-center py-1.5">
              <div className="flex-grow border-t border-gray-200" />
              <span className="mx-3 text-[12px] text-[#8E90A0]">atau</span>
              <div className="flex-grow border-t border-gray-200" />
            </div>

            <button
              type="button"
              onClick={() => onLogin({ email: 'akun@belajar.id' })}
              className="w-full py-3 rounded-full bg-white hover:bg-[#F8F8FD] border border-[#E0E1EE] text-[#1E1E2D] font-semibold text-[13px] flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <UserCircle2 className="w-4 h-4 text-[#463FA8]" />
              Lanjutkan dengan Akun Belajar.id
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
