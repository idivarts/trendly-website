import PageShell, { PageHero } from '@/components/PageShell';
import ScrollReveal from '@/components/ScrollReveal';
import DesktopDownload from '@/components/DesktopDownload';
import CTA from '@/components/CTA';
import JsonLd, { breadcrumbSchema, faqSchema } from '@/components/JsonLd';
import { DESKTOP_DOWNLOAD } from '@/lib/site-config';

/*
 * Its own page, not a section of /download.
 *
 * /download is written and indexed around the phone apps — its title,
 * its description and its FAQ are all about iOS and Android. Folding a
 * desktop app into it would dilute a page that already ranks for what it
 * is about, and the desktop app needs room the phone page has no use
 * for: which Mac you have, what the "unidentified developer" warning
 * means, and why this is not in the App Store.
 */
export const metadata = {
  title: 'Download Trendly Studio for Mac and Linux — desktop video editor',
  description:
    'Trendly Studio is the desktop app for making social video: an AI assistant that edits your timeline, your own local Claude or Codex if you have one, and rendering that runs on your machine. Free with your Trendly account.',
};

const faqs = [
  {
    q: 'Why is this not in the App Store?',
    a: 'The studio runs code-editing agents against real project files on your disk, which the App Store sandbox does not allow. Downloading it directly is the only way it can do what it does. It is signed and notarized by Apple, so macOS still verifies it before it runs.',
  },
  {
    q: 'macOS says the developer cannot be verified. Now what?',
    a: 'That warning means the build is not notarized, and ours is — so if you see it, the file did not finish downloading or came from somewhere other than this page. Download it again from here.',
  },
  {
    q: 'Which Mac build do I need?',
    a: 'Apple Silicon if your Mac is an M1 or later, which is any Mac from late 2020 on. Intel otherwise. The page guesses from your browser and highlights one, but it is a guess — if the app will not open, try the other.',
  },
  {
    q: 'Does it update itself?',
    a: 'Yes. It checks a few times a day, downloads in the background, and asks once when a version is ready. If you ignore it, the update applies the next time you quit.',
  },
  {
    q: 'Do I need a separate account?',
    a: 'No. Sign in with the Trendly account you already use on the web, and your brands and designs are there.',
  },
  {
    q: 'What about Windows?',
    a: 'Not yet. The packaging and the updater are the same work on Windows; the hold-up is code-signing certificates, which are harder to get for an India-registered company. It is planned, not abandoned.',
  },
];

const features = [
  {
    t: 'An assistant that edits, not suggests',
    d: 'Ask for a cut, a caption or an animation and it changes the timeline. You watch the scene update rather than copying a prompt somewhere else.',
  },
  {
    t: 'Your own Claude or Codex',
    d: 'If you have a coding agent installed, the studio can drive it instead of ours. Your agent, your subscription, your machine — we never see or store its credentials.',
  },
  {
    t: 'Rendering on your machine',
    d: 'Frames are composed locally, so a long reel is bounded by your CPU rather than a queue. Nothing uploads until you publish.',
  },
  {
    t: 'The same workspace as the web',
    d: 'Your calendar, content and brand kit are the same records. Start a design on the web, finish it in the studio, publish from either.',
  },
];

export default function DesktopDownloadPage() {
  return (
    <PageShell>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Download', path: '/download' },
            { name: 'Desktop', path: '/download/desktop' },
          ]),
          faqSchema(faqs),
        ]}
      />

      <PageHero
        eyebrow="Desktop app"
        title="Trendly Studio for Mac and Linux"
        highlight="Mac and Linux"
        subtitle="The video side of Trendly, on your own machine — an AI assistant that edits the timeline directly, and rendering that does not wait in a queue."
      />

      <section className="pb-16 sm:pb-20">
        <div className="container-px">
          <ScrollReveal className="mx-auto max-w-2xl">
            <DesktopDownload />
            {/* Only beside real buttons. Under "not downloadable yet", a line
                about what happens once installed reads as a contradiction. */}
            {DESKTOP_DOWNLOAD.AVAILABLE && (
              <p className="mt-6 text-center text-sm text-slate-500">
                Free with your Trendly account. Updates itself once installed.
              </p>
            )}
          </ScrollReveal>
        </div>
      </section>

      <section className="border-y border-slate-200/70 bg-white py-16 sm:py-24">
        <div className="container-px">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">Why a desktop app</span>
            <h2 className="h-display mt-3 text-3xl sm:text-4xl">What it does that the browser cannot</h2>
            <p className="mt-4 text-slate-600">
              Everything else in Trendly works in a tab. Video is the exception — it wants your files
              and your processor.
            </p>
          </ScrollReveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {features.map((f, i) => (
              <ScrollReveal key={f.t} delay={i * 60}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
                  <div className="font-semibold text-slate-900">{f.t}</div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.d}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-px">
          <ScrollReveal className="mx-auto max-w-3xl">
            <h2 className="h-display text-center text-3xl sm:text-4xl">Questions about the studio</h2>
            <div className="mt-10 space-y-4">
              {faqs.map((f) => (
                <div key={f.q} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
                  <div className="font-semibold text-slate-900">{f.q}</div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTA />
    </PageShell>
  );
}
