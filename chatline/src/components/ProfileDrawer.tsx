import { useState } from 'react';
import { Check, Volume2, VolumeX, X } from 'lucide-react';
import { SCHEMA_LIMITS, type PublicProfile, type WallpaperTheme } from '../types/chat';
import { Avatar } from './Avatar';

const ABOUT_PRESETS = [
  'Available on ChatLine',
  'At work',
  'In a meeting',
  'Busy — text only',
  'Battery about to die',
];

interface ProfileDrawerProps {
  profile: PublicProfile;
  wallpaper: WallpaperTheme;
  soundEnabled: boolean;
  onChangeWallpaper: (theme: WallpaperTheme) => void;
  onToggleSound: () => void;
  onSaveProfile: (updates: {
    displayName: string;
    handle: string;
    about: string;
    photoURL: string;
  }) => Promise<void>;
  onClose: () => void;
}

export function ProfileDrawer({
  profile,
  wallpaper,
  soundEnabled,
  onChangeWallpaper,
  onToggleSound,
  onSaveProfile,
  onClose,
}: ProfileDrawerProps) {
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [handle, setHandle] = useState(profile.handle);
  const [about, setAbout] = useState(profile.about);
  const [saving, setSaving] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim() || saving) return;
    setSaving(true);
    try {
      await onSaveProfile({
        displayName: displayName.trim(),
        handle: handle.trim(),
        about: about.trim(),
        photoURL: profile.photoURL,
      });
      setSavedBanner(true);
      setTimeout(() => setSavedBanner(false), 2000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex justify-start"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm h-full bg-white dark:bg-[#111B21] border-r border-slate-200 dark:border-slate-800 flex flex-col shadow-xl"
      >
        <div className="h-16 px-5 bg-[#00A884] dark:bg-[#202C33] text-white flex items-center justify-between shrink-0">
          <h2 className="font-display text-base font-semibold">Profile & Settings</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile drawer"
            className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-white/15 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="flex-1 overflow-y-auto chat-scroll p-5 space-y-6">
          <div className="flex flex-col items-center text-center">
            <Avatar
              name={displayName || profile.displayName}
              src={profile.photoURL}
              size="xl"
              isOnline={profile.isOnline}
            />
            <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
              @{handle || profile.handle}
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Display Name
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                maxLength={SCHEMA_LIMITS.DISPLAY_NAME_MAX}
                required
                className="w-full h-10 px-3 rounded-xl bg-[#F0F2F5] dark:bg-[#202C33] text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#00A884]/40"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Public Handle
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-sm text-slate-400">@</span>
                <input
                  type="text"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value.replace(/[^a-zA-Z0-9_.-]/g, ''))}
                  maxLength={SCHEMA_LIMITS.HANDLE_MAX}
                  required
                  className="w-full h-10 pl-7 pr-3 rounded-xl bg-[#F0F2F5] dark:bg-[#202C33] text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#00A884]/40"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                About Status
              </label>
              <input
                type="text"
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                maxLength={SCHEMA_LIMITS.ABOUT_MAX}
                className="w-full h-10 px-3 rounded-xl bg-[#F0F2F5] dark:bg-[#202C33] text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#00A884]/40"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {ABOUT_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAbout(preset)}
                    className={`px-2.5 py-1 rounded-lg text-xs border transition-colors cursor-pointer ${
                      about === preset
                        ? 'bg-[#00A884]/15 border-[#00A884] text-[#00A884]'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full h-10 rounded-xl bg-[#00A884] hover:bg-[#008F72] disabled:opacity-60 text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {savedBanner ? (
                <>
                  <Check className="w-4 h-4" />
                  Saved
                </>
              ) : saving ? (
                'Saving...'
              ) : (
                'Save Profile'
              )}
            </button>
          </div>

          <div className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-4">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                Chat Wallpaper
              </p>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'classic', label: 'Classic' },
                    { id: 'minimal', label: 'Minimal' },
                    { id: 'emerald', label: 'Emerald' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onChangeWallpaper(item.id)}
                    className={`py-2 px-3 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                      wallpaper === item.id
                        ? 'border-[#00A884] bg-[#00A884]/10 text-[#00A884]'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={onToggleSound}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F0F2F5] dark:bg-[#202C33] flex items-center justify-between text-sm text-slate-800 dark:text-slate-100 cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-[#00A884]" />
                ) : (
                  <VolumeX className="w-4 h-4 text-slate-400" />
                )}
                Incoming message chime
              </span>
              <span className="text-xs font-medium text-[#00A884]">
                {soundEnabled ? 'On' : 'Off'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
