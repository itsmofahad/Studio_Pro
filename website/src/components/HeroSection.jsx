import React from "react";
import { Download, Sparkles } from "lucide-react";

export default function HeroSection({ release }) {
  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 lg:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left: Bold Hero Copy & Direct Download CTA */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Latest Release v{release.latestVersion} • Ready for Windows</span>
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Studio{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Pro
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Windows Desktop Automation Suite for{" "}
            <strong className="text-white">CorelDRAW (X4 – 2026+)</strong> &amp;{" "}
            <strong className="text-white">Adobe Illustrator (CS6 – CC 2026+)</strong>.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={release.downloadUrl}
              download
              className="gradient-pill inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-cyan-500/25 transition"
            >
              <Download className="h-4 w-4" />
              <span>Download Now (v{release.latestVersion})</span>
            </a>

            <a
              href={release.portableUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-6 py-3.5 text-sm font-semibold text-slate-200 hover:border-cyan-400/50 hover:text-white transition"
            >
              <span>Portable (.ZIP)</span>
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
            <span>Windows 7, 10 &amp; 11</span>
            <span>•</span>
            <span>30-Day Free Trial</span>
          </div>
        </div>

        {/* Right: Floating App Window Mockup (Screenshot 1) */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md">
            <div className="glass-card rounded-2xl p-5 shadow-2xl shadow-black/60">
              {/* Window Controls */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="text-[11px] font-medium text-slate-400">Studio Pro — Live Bridge</span>
              </div>

              {/* Floating Preview Card */}
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#090D18] p-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-indigo-500 text-xs font-extrabold text-slate-950">
                      CDR
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">CorelDRAW X4–2026</div>
                      <div className="text-[11px] text-emerald-400">Connected • Single Undo</div>
                    </div>
                  </div>
                  <div className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#090D18] p-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2A1506] border border-amber-500/40 text-xs font-extrabold text-amber-400">
                      Ai
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">Adobe Illustrator CC</div>
                      <div className="text-[11px] text-cyan-300">COM Bridge Ready</div>
                    </div>
                  </div>
                  <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400" />
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#090D18] p-3.5">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>Halftone / Rhinestone / DST / ASCII</span>
                    <span className="text-cyan-300 font-semibold">Live Preview</span>
                  </div>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-500" />
                  </div>
                </div>

                <a
                  href={release.downloadUrl}
                  download
                  className="gradient-pill mt-2 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold text-slate-950 transition"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Install Studio Pro v{release.latestVersion}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
