'use client';

import { useEffect, useState } from 'react';
import { DESKTOP_DOWNLOAD } from '@/lib/site-config';

/**
 * The download buttons for Trendly Studio.
 *
 * ── Why this is a client component ─────────────────────────────────────
 * "Which one do I need?" is the whole friction of distributing a desktop
 * app yourself, and on a Mac the honest answer depends on the machine:
 * an Intel build on Apple Silicon runs under Rosetta, and an Apple
 * Silicon build on an Intel Mac does not run at all. The site is a static
 * export, so the guess has to happen in the browser.
 *
 * It is a GUESS, and the page says so. `navigator.platform` reports
 * "MacIntel" on Apple Silicon too — Apple kept it for compatibility — so
 * the only usable signal is how many cores the machine claims, since
 * every Apple Silicon Mac has at least 8 and the Intel Macs still in use
 * mostly have 4. Wrong often enough that both buttons are always
 * visible; right often enough to save most people a decision.
 */
type Guess = 'mac-arm' | 'mac-intel' | 'linux' | 'other' | null;

function guessPlatform(): Guess {
  if (typeof navigator === 'undefined') return null;
  const ua = navigator.userAgent;
  if (/Linux/i.test(ua) && !/Android/i.test(ua)) return 'linux';
  if (/Mac/i.test(ua)) {
    return (navigator.hardwareConcurrency ?? 0) >= 8 ? 'mac-arm' : 'mac-intel';
  }
  return 'other';
}

export default function DesktopDownload() {
  // Null on the server and on the first paint, so the markup the export
  // ships matches what React hydrates — highlighting a button during SSR
  // would be a hydration mismatch on every machine that guesses
  // differently from the build server.
  const [guess, setGuess] = useState<Guess>(null);
  useEffect(() => setGuess(guessPlatform()), []);

  if (!DESKTOP_DOWNLOAD.AVAILABLE) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
        <div className="font-semibold text-slate-900">Almost ready</div>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Trendly Studio is in final testing. It is not downloadable yet — rather than hand you a
          link that fails, we would rather say so. The web app does everything the studio does
          except render video locally.
        </p>
        <a
          href="/contact"
          className="mt-4 inline-flex text-sm font-semibold text-brand-700 underline-offset-2 hover:underline"
        >
          Tell us to let you know →
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Platform
        name="macOS"
        note="macOS 11 Big Sur or later"
        buttons={[
          { label: 'Apple Silicon', sub: 'M1 and later', href: DESKTOP_DOWNLOAD.MAC_ARM, primary: guess === 'mac-arm' },
          { label: 'Intel', sub: '2020 and earlier', href: DESKTOP_DOWNLOAD.MAC_INTEL, primary: guess === 'mac-intel' },
        ]}
      />
      <Platform
        name="Linux"
        note="AppImage runs anywhere; the .deb is for Ubuntu and Debian"
        buttons={[
          { label: 'AppImage', sub: 'x64', href: DESKTOP_DOWNLOAD.LINUX_APPIMAGE, primary: guess === 'linux' },
          { label: '.deb', sub: 'x64', href: DESKTOP_DOWNLOAD.LINUX_DEB, primary: false },
          { label: 'AppImage', sub: 'arm64', href: DESKTOP_DOWNLOAD.LINUX_APPIMAGE_ARM, primary: false },
          { label: '.deb', sub: 'arm64', href: DESKTOP_DOWNLOAD.LINUX_DEB_ARM, primary: false },
        ]}
      />
      {guess === 'other' && (
        <p className="text-sm text-slate-500">
          Windows is not out yet. The web app works in the meantime, and the studio is next on the
          list once code signing is sorted.
        </p>
      )}
    </div>
  );
}

function Platform({
  name,
  note,
  buttons,
}: {
  name: string;
  note: string;
  buttons: { label: string; sub: string; href: string; primary: boolean }[];
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="font-semibold text-slate-900">{name}</div>
        <div className="text-xs text-slate-500">{note}</div>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        {buttons.map((b) => (
          <a
            key={`${b.label}-${b.sub}`}
            href={b.href}
            className={
              b.primary
                ? 'inline-flex flex-col rounded-xl bg-brand-600 px-4 py-2.5 text-white transition-colors hover:bg-brand-700'
                : 'inline-flex flex-col rounded-xl border border-slate-200 px-4 py-2.5 text-slate-900 transition-colors hover:border-slate-300 hover:bg-slate-50'
            }
          >
            <span className="text-sm font-semibold">{b.label}</span>
            <span className={b.primary ? 'text-xs text-white/80' : 'text-xs text-slate-500'}>{b.sub}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
