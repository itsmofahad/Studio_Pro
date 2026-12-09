"use client";

import React from "react";
import { Download } from "lucide-react";
import { githubAsset } from "../lib/release";

export default function Navbar({ version, downloadUrl }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/70 bg-[#070913]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#" className="flex items-center gap-3">
          <img
            src={githubAsset("logo/logo.svg")}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "/logo/logo.svg";
            }}
            alt="Studio Pro Logo"
            width={36}
            height={36}
            className="h-9 w-9 rounded-xl border border-cyan-400/35 bg-slate-900/80 object-contain p-1"
          />
          <div>
            <div className="text-sm font-bold tracking-tight text-white">Studio Pro</div>
            <div className="text-[11px] text-slate-400">by ItsMoFahad</div>
          </div>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
          <a href="#features" className="hover:text-white transition-colors">
            Features
          </a>
          <a href="#suite" className="hover:text-white transition-colors">
            Suite
          </a>
          <a href="#workflow" className="hover:text-white transition-colors">
            Workflow
          </a>
          <a href="#download" className="hover:text-white transition-colors">
            Download
          </a>
        </nav>

        <a
          href={downloadUrl}
          download
          className="gradient-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Download v{version}</span>
        </a>
      </div>
    </header>
  );
}
