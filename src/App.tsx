import { Check, Download } from 'lucide-react';
import { BYTEFLOW_CONFIG } from './config';
import { PhonePreview } from './components/PhonePreview';

export default function App() {
  return (
    <div
      id="top"
      className="flex min-h-screen flex-col bg-[#F5F7FA] text-slate-900"
    >
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-[#F5F7FA]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            ByteFlow
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden sm:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#preview"
              className="transition-colors hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              Preview
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href={BYTEFLOW_CONFIG.apkUrl}
              download={BYTEFLOW_CONFIG.apkFileName}
              className="liquid-cta inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download APK</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section: 2-Column Balanced Desktop, 1-Column Mobile */}
      <main className="mx-auto flex w-full max-w-6xl flex-1 items-center px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          {/* Left Column: Info & Download CTA */}
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-2 font-mono text-xs tabular-nums text-slate-600">
              <span className="font-semibold text-[#0066E6]">
                {BYTEFLOW_CONFIG.version}
              </span>
              <span aria-hidden="true">·</span>
              <span>{BYTEFLOW_CONFIG.minAndroid}</span>
              <span aria-hidden="true">·</span>
              <span>APK Resmi</span>
            </div>

            <h1
              className="mt-4 font-display font-extrabold tracking-tight text-slate-950"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                lineHeight: 1.08,
                textWrap: 'balance',
              }}
            >
              ByteFlow
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {BYTEFLOW_CONFIG.subtitle}
            </p>

            {/* Primary Download APK CTA */}
            <div className="mt-8 flex flex-col items-start gap-3">
              <a
                href={BYTEFLOW_CONFIG.apkUrl}
                download={BYTEFLOW_CONFIG.apkFileName}
                className="liquid-cta inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl px-7 py-3.5 font-display text-sm font-semibold text-white transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 sm:text-base"
              >
                <Download className="h-4.5 w-4.5" />
                <span>Download ByteFlow APK</span>
              </a>

              <p className="text-xs font-medium text-slate-500 sm:text-sm">
                {BYTEFLOW_CONFIG.pricingNote}
              </p>
            </div>
          </div>

          {/* Right Column: 9:16 Phone Video Preview */}
          <div id="preview" className="flex flex-col items-center">
            <PhonePreview />
          </div>
        </div>
      </main>

      {/* Minimalist Footer */}
      <footer className="border-t border-slate-200/80 py-7">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-display font-semibold text-slate-800">
              ByteFlow
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{BYTEFLOW_CONFIG.version}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Check className="h-3 w-3 text-[#0066E6]" />
              {BYTEFLOW_CONFIG.minAndroid}
            </span>
          </div>

          <p className="text-xs font-medium text-slate-600">
            {BYTEFLOW_CONFIG.developerCredit}
          </p>
        </div>
      </footer>
    </div>
  );
}
