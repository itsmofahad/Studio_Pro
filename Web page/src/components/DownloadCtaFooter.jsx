import React from "react";
import { Download } from "lucide-react";

export default function DownloadCtaFooter({ release }) {
  return (
    <>
      {/* Final Download CTA (Screenshot 4) */}
      <section id="download" className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6">
        <div className="glass-card rounded-3xl px-6 py-12 sm:px-12">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Elevate Your{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Design
            </span>{" "}
            Workflow
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300">
            {release.releaseNotes}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={release.downloadUrl}
              download
              className="gradient-pill inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-cyan-500/25 transition"
            >
              <Download className="h-4 w-4" />
              <span>Download Setup v{release.latestVersion} (.EXE)</span>
            </a>

            <a
              href={release.portableUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/90 px-6 py-3.5 text-sm font-semibold text-slate-200 hover:border-cyan-400/50 hover:text-white transition"
            >
              <span>Download Portable (.ZIP)</span>
            </a>
          </div>

          <p className="mt-4 text-xs text-slate-400">
            Windows 7, 10 &amp; 11 • 30-Day Free Trial Included
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-[#05070F] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-400 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="font-bold text-white">Studio Pro</span>
            <span>by ItsMoFahad</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="mailto:design4youonline@gmail.com" className="hover:text-white transition">
              design4youonline@gmail.com
            </a>
            <span>•</span>
            <span>v{release.latestVersion}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
