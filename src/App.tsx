import { BYTEFLOW_CONFIG, BYTEFLOW_FEATURES } from './config';
import { PhonePreview } from './components/PhonePreview';

export default function App() {
  return (
    <div
      id="top"
      className="flex min-h-screen flex-col bg-[#F5F7FA] text-slate-900"
    >
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 lg:px-8">
        {/* Responsive Layout: Top-down single column on mobile, Sticky Left Info + Right Showcase on desktop */}
        <section className="py-8 sm:py-12 lg:py-16">
          <div className="grid w-full grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-[minmax(300px,0.68fr)_1.32fr] lg:gap-14">
            {/* Left Column: Info & Buy CTA (Sticky on Desktop) */}
            <div className="flex flex-col items-start lg:sticky lg:top-16">
              <span className="font-mono text-xs font-semibold tabular-nums text-[#0071E3]">
                {BYTEFLOW_CONFIG.version}
              </span>

              <h1
                className="mt-2.5 font-display font-extrabold tracking-tight text-slate-950"
                style={{
                  fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                  lineHeight: 1.06,
                  textWrap: 'balance',
                }}
              >
                ByteFlow
              </h1>

              <p className="mt-3.5 max-w-md text-[15px] leading-relaxed text-slate-600 sm:text-[17px]">
                {BYTEFLOW_CONFIG.subtitle}
              </p>

              {/* Price above CTA with thin white border on price */}
              <div className="mt-7 flex flex-col items-start gap-3">
                <span className="liquid-glass-subtle inline-flex items-center rounded-2xl border border-white px-4 py-1.5 font-display text-2xl font-bold tracking-tight tabular-nums text-[#1D1D1F] shadow-sm sm:text-3xl">
                  {BYTEFLOW_CONFIG.price}
                </span>

                <a
                  href={BYTEFLOW_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-cta inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-8 py-3 font-display text-sm font-semibold text-white transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 sm:min-h-[50px] sm:text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2"
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 fill-current"
                  >
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.82 14.07c-.24.68-1.42 1.31-1.95 1.38-.5.07-1.13.1-1.83-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.38-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.5-.14.14-.29.29-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.08.12.08.7-.16 1.38z" />
                  </svg>
                  <span>Beli sekarang</span>
                </a>

                <p className="text-xs font-medium text-slate-500 sm:text-sm">
                  {BYTEFLOW_CONFIG.pricingNote}
                </p>
              </div>
            </div>

            {/* Right Column: Screenshots + Plain Feature List Directly Below */}
            <div className="w-full space-y-8 sm:space-y-10">
              <div id="preview" className="w-full">
                <PhonePreview />
              </div>

              <section id="fitur" className="mx-auto w-full max-w-[780px] pt-1">
                <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700 marker:text-slate-400 sm:text-[15px]">
                  {BYTEFLOW_FEATURES.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </section>
      </main>

      {/* Minimalist Footer */}
      <footer className="border-t border-slate-200/80 py-6 sm:py-7">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2.5 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-display font-semibold text-slate-800">
              ByteFlow
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{BYTEFLOW_CONFIG.version}</span>
          </div>

          <p className="text-xs font-medium text-slate-600">
            {BYTEFLOW_CONFIG.developerCredit}
          </p>
        </div>
      </footer>
    </div>
  );
}
