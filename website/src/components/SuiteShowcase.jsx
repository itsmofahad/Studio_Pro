"use client";

import React from "react";
import { Layers, Cpu, Zap, CheckCircle2 } from "lucide-react";
import { githubAsset } from "../lib/release";

export default function SuiteShowcase() {
  return (
    <>
      {/* Section: Embroidery & Rhinestone Suite (Screenshot 3) */}
      <section id="suite" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Embroidery &amp; Rhinestone Suite
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Designed for CorelDRAW X4–2026+ &amp; Adobe Illustrator CS6–CC 2026+
          </p>
        </div>

        <div className="mt-10 grid items-center gap-6 lg:grid-cols-12">
          {/* Left Callouts */}
          <div className="space-y-4 lg:col-span-3">
            <div className="glass-card rounded-xl p-4">
              <div className="flex items-center gap-2.5 text-cyan-300">
                <Zap className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-wider">100% Automated Paths</span>
              </div>
              <p className="mt-1.5 text-xs text-slate-400">
                Converts any closed shape or curve into production-ready stitches or stone layouts.
              </p>
            </div>

            <div className="glass-card rounded-xl p-4">
              <div className="flex items-center gap-2.5 text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Single-Undo Inject</span>
              </div>
              <p className="mt-1.5 text-xs text-slate-400">
                Every CorelDRAW / Illustrator injection wraps cleanly in one Ctrl+Z undo step.
              </p>
            </div>
          </div>

          {/* Center Workspace Mockup */}
          <div className="lg:col-span-6">
            <div className="glass-card overflow-hidden rounded-2xl border border-slate-700/60 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800 bg-[#0B101D] px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                </div>
                <span className="text-[11px] font-medium text-slate-400">Studio Pro Workspace</span>
                <span className="text-[10px] font-semibold text-emerald-400">Live COM Sync</span>
              </div>

              <div className="bg-[#090D18] p-3">
                <img
                  src={githubAsset("images/Screenshot 2026-12-09 122053.png")}
                  alt="Studio Pro Workspace Preview"
                  loading="lazy"
                  className="w-full rounded-xl border border-slate-800 object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Callouts */}
          <div className="space-y-4 lg:col-span-3">
            <div className="glass-card rounded-xl p-4">
              <div className="flex items-center gap-2.5 text-violet-300">
                <Layers className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Multi-Host Bridge</span>
              </div>
              <p className="mt-1.5 text-xs text-slate-400">
                Auto-detects installed CorelDRAW and Adobe Illustrator versions with zero manual setup.
              </p>
            </div>

            <div className="glass-card rounded-xl p-4">
              <div className="flex items-center gap-2.5 text-amber-300">
                <Cpu className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-wider">600 DPI Film Output</span>
              </div>
              <p className="mt-1.5 text-xs text-slate-400">
                Export true 1-bpp Monochrome TIFFs, cut-ready SVGs, DXFs, and Tajima .DST files.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Halftone & Zig-Zag + Workflow Diagram (Screenshot 5) */}
      <section id="workflow" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Halftone &amp; Zig-Zag Path Automation
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Seamless bridge between your favorite vector design apps and Studio Pro engines.
          </p>
        </div>

        {/* Visual Dual Showcase */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="glass-card rounded-2xl p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">Zig-Zag &amp; Wave Paths</div>
            <p className="mt-1 text-xs text-slate-400">
              Triangle, wave, sawtooth, scallop, and EKG contour deformations with smart anti-overlap.
            </p>
            <div className="mt-4 flex h-36 items-center justify-center rounded-xl border border-slate-800 bg-[#090D18] p-4">
              <svg viewBox="0 0 240 80" className="h-full w-full" fill="none">
                <path
                  d="M15 55 L45 18 L75 64 L105 16 L135 60 L165 20 L195 58 L225 22"
                  stroke="#38BDF8"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15 55 Q60 10 105 45 T195 45 T225 22"
                  stroke="#818CF8"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              </svg>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-violet-300">Halftone &amp; Continuous Ribbons</div>
            <p className="mt-1 text-xs text-slate-400">
              CMYK angled screens, Floyd-Steinberg FM dither, and continuous variable-width line ribbons.
            </p>
            <div className="mt-4 flex h-36 items-center justify-center gap-8 rounded-xl border border-slate-800 bg-[#090D18] p-4">
              <svg viewBox="0 0 90 90" className="h-28 w-28" fill="none">
                {[12, 24, 36, 48, 60, 72].map((x, idx) => (
                  <rect
                    key={x}
                    x={x}
                    y={12 + (idx % 2) * 4}
                    width={idx === 2 || idx === 3 ? 7 : 3.5}
                    height={64 - (idx % 2) * 8}
                    rx="1.5"
                    fill="#38BDF8"
                  />
                ))}
              </svg>
              <svg viewBox="0 0 90 90" className="h-28 w-28" fill="none">
                {[18, 32, 46, 60, 74].map((cx) =>
                  [18, 32, 46, 60, 74].map((cy) => {
                    const dist = Math.hypot(cx - 46, cy - 46);
                    const r = Math.max(1.2, 5.2 - dist * 0.09);
                    return <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="#67E8F9" />;
                  })
                )}
              </svg>
            </div>
          </div>
        </div>

        {/* Host Bridge Connection Flow (Screenshot 5 Bottom) */}
        <div className="glass-card mt-8 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-3 rounded-xl border border-slate-700/70 bg-[#090D18] px-5 py-3.5">
              <span className="rounded-lg bg-emerald-500/20 px-2.5 py-1 text-xs font-bold text-emerald-300">
                CorelDRAW
              </span>
              <span className="text-slate-500 font-bold">+</span>
              <span className="rounded-lg bg-amber-500/20 px-2.5 py-1 text-xs font-bold text-amber-300">
                Illustrator
              </span>
            </div>

            <div className="hidden h-0.5 flex-1 bg-gradient-to-r from-emerald-400/50 via-cyan-400 to-violet-400/50 md:block" />

            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-500/15 shadow-lg shadow-cyan-500/15">
              <img
                src={githubAsset("logo/logo.svg")}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/logo/logo.svg";
                }}
                alt="Studio Pro"
                width={28}
                height={28}
                className="h-7 w-7 object-contain"
              />
            </div>

            <div className="hidden h-0.5 flex-1 bg-gradient-to-r from-cyan-400/50 via-blue-400 to-violet-400 md:block" />

            <div className="rounded-xl border border-slate-700/70 bg-[#090D18] px-6 py-3.5 text-center">
              <div className="text-sm font-bold text-white">Studio Pro</div>
              <div className="text-[11px] text-slate-400">One-Click Vector &amp; Film Output</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
