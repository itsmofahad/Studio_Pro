import React from "react";
import { githubAsset } from "../lib/release";

const FEATURES = [
  {
    title: "Vector & Embroidery",
    desc: "Tatami fill & satin border stitch planner with underlay, 3D thread preview, and Tajima .DST export.",
    image: githubAsset("images/Screenshot 2026-12-09 122033.png"),
  },
  {
    title: "Rhinestone Automation",
    desc: "Hex & contour hotfix stone layouts with Drop/Erase editing, clash auto-fix, and plotter cut SVG.",
    image: githubAsset("images/RHINESTONE.jpg"),
  },
  {
    title: "Halftone FX",
    desc: "CMYK & FM halftone screens, continuous modulated line ribbons, and 600 DPI 1-bpp Mono TIFF.",
    image: githubAsset("images/HALFTONE FX.jpg"),
  },
  {
    title: "Zig-Zag & Typography",
    desc: "Parametric zig-zag waves, ASCII portraits, rotated word-clouds, and envelope-warped vector fills.",
    image: githubAsset("images/ZIG-ZAG PATH.jpg"),
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Powerful Automation Features
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Built for screen printers, DTF shops, embroiderers, and vector designers.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="glass-card flex flex-col overflow-hidden rounded-2xl p-4 transition hover:border-cyan-400/40"
          >
            <div className="mb-4 h-40 overflow-hidden rounded-xl border border-slate-800 bg-[#090D18]">
              <img
                src={f.image}
                alt={f.title}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <h3 className="text-base font-bold text-white">{f.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
