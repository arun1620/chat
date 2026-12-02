import { useState } from 'react';
import { CheckCheck, Lock, MessageSquare, Mic, Moon, Sun, Users } from 'lucide-react';

interface AuthScreenProps {
  onSignIn: () => Promise<void>;
  isDark: boolean;
  onToggleTheme: () => void;
  authError: string | null;
}

export function AuthScreen({ onSignIn, isDark, onToggleTheme, authError }: AuthScreenProps) {
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      await onSignIn();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F0F2F5] dark:bg-[#0B141A] text-slate-900 dark:text-slate-100">
      {/* Top Emerald Accent Strip + Minimal Top Bar */}
      <div className="h-52 bg-[#00A884] dark:bg-[#005C4B] w-full shrink-0">
        <header className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between gap-8">
          <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <div className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center text-white">
              <MessageSquare className="w-5 h-5" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-white">
              ChatLine
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            className="min-h-[40px] min-w-[40px] rounded-xl bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </header>
      </div>

      {/* Elevated Main Card Overlapping the Emerald Band */}
      <main className="flex-1 px-4 -mt-28 pb-12 flex items-start justify-center">
        <div className="w-full max-w-4xl bg-white dark:bg-[#111B21] rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-lg overflow-hidden grid md:grid-cols-5">
          {/* Left Column: Sign In */}
          <div className="md:col-span-3 p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight text-balance">
                Real-time conversations across every device.
              </h1>
              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Sign in with your Google account to message friends directly, create group rooms, share photos and voice notes, and track live read receipts.
              </p>

              <div className="mt-8 space-y-4">
                <button
                  type="button"
                  onClick={handleLogin}
                  disabled={loading}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-[#00A884] hover:bg-[#008F72] disabled:opacity-60 text-white font-medium text-sm flex items-center justify-center gap-3 transition-colors cursor-pointer shadow-sm"
                >
                  <svg className="w-5 h-5 bg-white rounded-full p-0.5 shrink-0" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  <span className="whitespace-nowrap">
                    {loading ? 'Connecting account...' : 'Continue with Google'}
                  </span>
                </button>

                {authError && (
                  <p className="text-sm text-rose-600 dark:text-rose-400">
                    {authError}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span>Cloud-synced messages · Private email isolation · Instant multi-device access</span>
            </div>
          </div>

          {/* Right Column: Live Conversation Preview */}
          <div className="md:col-span-2 chat-wallpaper-classic p-6 flex flex-col justify-center gap-3 border-t md:border-t-0 md:border-l border-slate-200/80 dark:border-slate-800">
            <div className="self-start max-w-[85%] bg-white dark:bg-[#202C33] rounded-xl rounded-tl-sm px-3.5 py-2.5 shadow-xs">
              <p className="text-xs font-semibold text-[#00A884]">Priya</p>
              <p className="text-sm text-slate-800 dark:text-slate-100 mt-0.5">
                Are you joining the evening call?
              </p>
              <span className="block text-right text-[11px] font-mono-nums text-slate-400 mt-1">
                18:40
              </span>
            </div>

            <div className="self-end max-w-[85%] bg-[#D9FDD3] dark:bg-[#005C4B] rounded-xl rounded-tr-sm px-3.5 py-2.5 shadow-xs">
              <p className="text-sm text-slate-900 dark:text-slate-100">
                Yes! Sending the voice summary now.
              </p>
              <div className="flex items-center justify-end gap-1 mt-1">
                <span className="text-[11px] font-mono-nums text-slate-600 dark:text-slate-300">
                  18:41
                </span>
                <CheckCheck className="w-3.5 h-3.5 text-[#53BDEB]" />
              </div>
            </div>

            <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300">
              <div className="bg-white/85 dark:bg-[#202C33]/90 rounded-xl p-3 flex items-center gap-2">
                <Users className="w-4 h-4 text-[#00A884] shrink-0" />
                <span>Group rooms</span>
              </div>
              <div className="bg-white/85 dark:bg-[#202C33]/90 rounded-xl p-3 flex items-center gap-2">
                <Mic className="w-4 h-4 text-[#00A884] shrink-0" />
                <span>Voice notes</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
