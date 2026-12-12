import React from 'react';

export const BrandLogoIcon: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <div
    className={`flex items-center justify-center rounded-xl bg-white text-[#463FA8] shadow-sm ${className}`}
  >
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2.1">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 7h6M9 11h4" strokeLinecap="round" />
    </svg>
  </div>
);

export const StudentAvatar: React.FC<{ name: string; size?: 'sm' | 'lg' }> = ({
  name,
  size = 'sm',
}) => {
  const dim = size === 'lg' ? 'w-16 h-16' : 'w-9 h-9';
  return (
    <div
      className={`${dim} rounded-full overflow-hidden bg-gradient-to-br from-[#D8D5F8] to-[#B7B2EC] flex items-center justify-center shrink-0 ring-2 ring-white shadow-sm`}
      title={name}
    >
      <svg viewBox="0 0 64 64" className="w-full h-full">
        <rect width="64" height="64" fill="#E4E2F8" />
        {/* Shoulders */}
        <path d="M12 64c2-13 10-18 20-18s18 5 20 18H12z" fill="#6D728E" />
        <path d="M24 46l8 8 8-8" fill="#FFFFFF" />
        {/* Hair back */}
        <path d="M19 28c0-9 6-16 13-16s13 7 13 16v14H19V28z" fill="#2A263D" />
        {/* Face */}
        <circle cx="32" cy="30" r="10" fill="#F2C8A8" />
        {/* Hair bangs */}
        <path d="M22 27c2-7 8-10 14-9 4 1 7 4 7 9-3-3-7-4-11-3-4 1-7 2-10 3z" fill="#2A263D" />
        {/* Eyes & smile */}
        <circle cx="28.5" cy="30" r="1.1" fill="#2A263D" />
        <circle cx="35.5" cy="30" r="1.1" fill="#2A263D" />
        <path d="M29 34.5c2 1.8 4 1.8 6 0" stroke="#A6654E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
};

export const CandiIllustration: React.FC<{ className?: string }> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 220 130" className={className} fill="none">
    <rect width="220" height="130" rx="12" fill="#F4F4FC" />
    {/* Sunburst behind stupa */}
    <circle cx="110" cy="24" r="14" fill="#FDE6A8" opacity="0.85" />
    <path d="M110 4v6M126 10l-4 4M94 10l4 4" stroke="#EAB308" strokeWidth="2" strokeLinecap="round" />
    {/* Decorative clouds/swirls */}
    <path d="M40 94c-6 0-8-8-2-10 4-1 7 2 5 5" stroke="#D1C49A" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M180 94c6 0 8-8 2-10-4-1-7 2-5 5" stroke="#D1C49A" strokeWidth="1.8" strokeLinecap="round" />
    {/* Base tiers */}
    <rect x="46" y="106" width="128" height="14" rx="2" fill="#525F82" />
    <rect x="56" y="92" width="108" height="14" rx="2" fill="#5D6B91" />
    <rect x="68" y="78" width="84" height="14" rx="2" fill="#6878A0" />
    <rect x="82" y="65" width="56" height="13" rx="2" fill="#7787B0" />
    {/* Small stupas */}
    <path d="M62 92v-7a4 4 0 0 1 8 0v7h-8zM150 92v-7a4 4 0 0 1 8 0v7h-8z" fill="#465173" />
    <path d="M74 78v-7a4 4 0 0 1 8 0v7h-8zM138 78v-7a4 4 0 0 1 8 0v7h-8z" fill="#465173" />
    {/* Main central stupa */}
    <path d="M94 65v-16c0-9 7-16 16-16s16 7 16 16v16H94z" fill="#3B4563" />
    <rect x="108" y="20" width="4" height="14" rx="1" fill="#3B4563" />
    {/* Subtle arches */}
    <rect x="105" y="108" width="10" height="12" rx="1" fill="#353E59" />
    <rect x="106" y="94" width="8" height="12" rx="1" fill="#3F4968" />
    <rect x="107" y="80" width="6" height="12" rx="1" fill="#485478" />
  </svg>
);

export const ScrollQuillIllustration: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 80 80" className={className} fill="none">
    <rect width="80" height="80" rx="14" fill="#FBF7FC" />
    {/* Scroll paper */}
    <rect x="20" y="22" width="38" height="40" rx="4" fill="#FDF8EE" stroke="#D8C7A6" strokeWidth="2" />
    <path d="M27 32h24M27 39h20M27 46h15" stroke="#C5B28E" strokeWidth="2.5" strokeLinecap="round" />
    {/* Quill */}
    <path d="M58 18c-8 4-16 14-18 26l6 2c6-7 13-17 12-28z" fill="#5D54C4" />
    <path d="M40 44l-4 10 8-6" fill="#463FA8" />
    {/* Wax seal */}
    <circle cx="52" cy="54" r="6" fill="#E05A5A" />
  </svg>
);

export const GlobeIllustration: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 80 80" className={className} fill="none">
    <rect width="80" height="80" rx="14" fill="#FDF7F7" />
    {/* Globe stand */}
    <path d="M40 58v9M31 67h18" stroke="#6B7280" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M22 22a22 22 0 0 0 36 32" stroke="#9CA3AF" strokeWidth="2.5" strokeLinecap="round" />
    {/* Sphere */}
    <circle cx="40" cy="37" r="18" fill="#E0EDFA" stroke="#4F79B5" strokeWidth="2" />
    {/* Continents */}
    <path d="M31 28c4-2 8 0 10 3s-2 7-5 8-6-3-5-11z" fill="#6BB88A" />
    <path d="M44 38c3-1 7 2 6 6s-5 5-8 3-1-8 2-9z" fill="#6BB88A" />
  </svg>
);

export const ChapterThumbnail: React.FC<{
  type: 'candi' | 'scroll' | 'globe' | 'ship' | 'flag' | 'monument';
}> = ({ type }) => {
  if (type === 'scroll') return <ScrollQuillIllustration className="w-20 h-20" />;
  if (type === 'globe') return <GlobeIllustration className="w-20 h-20" />;
  if (type === 'ship') {
    return (
      <svg viewBox="0 0 80 80" className="w-20 h-20" fill="none">
        <rect width="80" height="80" rx="14" fill="#F4F2FC" />
        <path d="M18 52h44l-6 10H24l-6-10z" fill="#7C5C43" />
        <path d="M39 18v34" stroke="#4A3728" strokeWidth="2.5" />
        <path d="M40 20l18 20H40V20z" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.5" />
        <path d="M38 25l-13 15h13V25z" fill="#EAE7FA" stroke="#C7C1EE" strokeWidth="1.5" />
        <path d="M14 64c6 2 10-2 16 0s10-2 16 0 10-2 16 0" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'flag') {
    return (
      <svg viewBox="0 0 80 80" className="w-20 h-20" fill="none">
        <rect width="80" height="80" rx="14" fill="#FBF2F8" />
        <rect x="24" y="16" width="3.5" height="48" rx="1.5" fill="#4B5563" />
        <path d="M27.5 18h30l-4 10 4 10h-30V18z" fill="#EF4444" />
        <path d="M27.5 28h30l-4 10h-26V28z" fill="#FFFFFF" />
        <rect x="27.5" y="18" width="30" height="20" stroke="#E5E7EB" strokeWidth="1" />
      </svg>
    );
  }
  if (type === 'monument') {
    return (
      <svg viewBox="0 0 80 80" className="w-20 h-20" fill="none">
        <rect width="80" height="80" rx="14" fill="#FDF3F3" />
        <rect x="20" y="58" width="40" height="6" rx="2" fill="#CBD5E1" />
        <rect x="28" y="48" width="24" height="10" rx="1" fill="#94A3B8" />
        <path d="M36 48l2-26h4l2 26h-8z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
        <circle cx="40" cy="18" r="4" fill="#F59E0B" />
      </svg>
    );
  }
  return (
    <div className="w-20 h-20 rounded-[14px] overflow-hidden bg-white p-1.5 shadow-xs border border-indigo-100/60 flex items-center justify-center">
      <CandiIllustration className="w-full h-full object-cover" />
    </div>
  );
};
