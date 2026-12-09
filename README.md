# Studio Pro by ItsMoFahad (v1.2.0)

**Studio Pro by ItsMoFahad** is a native Windows desktop companion suite for **CorelDRAW (X4 – 2026)** and **Adobe Illustrator (CS6 – CC 2026+)** that combines five production-ready design and manufacturing engines into a single workspace with live interactive preview, one-click host injection, and industry-standard exports.

---

## Included Modules

| Module | Purpose | Key Outputs |
| :--- | :--- | :--- |
| **Halftone FX** | Vector & monochrome halftone screening, FM dithering, and continuous variable-width line ribbons | Native CorelDRAW / Illustrator vector curves, SVG, PNG, 600 DPI 1-bpp Mono TIFF |
| **Rhinestone Pro** | Hotfix rhinestone & stud layout generator with interactive Drop/Erase editing & costing | Native CorelDRAW / Illustrator shapes, Plotter Cut Hairline, SVG |
| **Embroidery Studio** | Stitch planning with Tatami Fill, Satin Border, underlay, and 3D thread mockup | Machine `.DST`, Vector SVG, 3D Mockup PNG, Host Inject |
| **Zig-Zag Path** | Parametric wave, zig-zag, castellated, EKG, and decorative outline generator | Native CorelDRAW / Illustrator curves, 600 DPI Mono TIFF, SVG, DXF |
| **Typography & ASCII Studio** | Monospace ASCII portraits, rotated Word-Cloud art, tonal wavy text rows, and envelope-warped vector fills | Converted curve SVG, Editable Text SVG, `.TXT`, PNG, 1-bpp Mono TIFF, Host Inject |

---

## System Requirements

- **Operating System:** Windows 7 SP1 / Windows 10 / Windows 11 (64-bit recommended)
- **Runtime:** Microsoft .NET Framework 4.8 *(pre-installed on Windows 10 & Windows 11)*
- **Host Application:** CorelDRAW **X4, X5, X6, X7, X8, 2017, 2018, 2019, 2020, 2021 – 2026** *(auto-detected via Windows Registry; no external `.gms` macro installation required)*
- **Internet:** Required for sign-up/sign-in, license activation, and periodic sync *(up to 7 days offline grace after verification)*

---

## Download & Installation

Download the latest build from [Releases](https://github.com/itsmofahad/Studio_Pro/releases/latest) or directly from this repository:

### Option A: Setup Wizard (Recommended)
1. Download **`Studio_Pro_by_ItsMoFahad_Setup_v1.2.0.exe`**.
2. Double-click the installer *(if Windows SmartScreen shows a prompt for an unrecognized publisher, click **More info → Run anyway**)*.
3. Follow the **Next → Choose Install Folder → Install → Finish** wizard.
4. Launch **Studio Pro by ItsMoFahad** from the Desktop or Start Menu shortcut.

### Option B: Portable Package
1. Download and extract **`Studio_Pro_by_ItsMoFahad_Portable_v1.2.0.zip`**.
2. Either run **`Install.bat`** to install cleanly with shortcuts and uninstaller, or run **`App\Studio_Pro_by_ItsMoFahad.exe`** directly.

### Uninstall
- Run **`Uninstall.bat`** inside your installation folder, or remove the Desktop/Start Menu shortcuts and application directory.

---

## Quick Start Guide

```text
1. Open Studio Pro & Sign In (or explore in Free Preview mode)
2. Select your CorelDRAW version in the top bar -> Click "Launch Corel" (or "Connect" if already open)
3. Select a vector shape, curve, or bitmap/PowerClip inside CorelDRAW
4. Choose a module from the sidebar & click "Read Selection" (or "Sample" to test offline)
5. Adjust sliders/presets with live Zoom & Pan preview
6. Click "Inject to CorelDRAW" (single Ctrl+Z in CorelDRAW undoes the entire injection) or Export
```

---

## Module Documentation

### 1. Halftone FX (Screen Print, DTF & Vector Dot Matrix)
Converts bitmaps, CorelDRAW PowerClips, gradients, and vector artwork into crisp halftone patterns:
- **Screen Control:** Supports **35 – 120 LPI**, adjustable **Min/Max Dot (mm)**, and custom **Screen Angle**.
- **Modes & Dot Shapes:** Monotone, CMYK, FM Stochastic, Radial; Circle, Square, Diamond, Line, Cross, and Custom Vector Shapes.
- **High-Density Bitmap & Film Mode:** Generates **600 DPI 1-bpp Monochrome TIFF** output suitable for film positives and screen printing, plus native CorelDRAW vector injection and SVG/PNG export.

### 2. Rhinestone Pro (Hotfix Stone Layout & Costing)
Builds precision stone layouts for apparel and craft production:
- **Standard Presets:** One-click **SS6, SS10, SS16, SS20**, or Custom diameters with configurable stone gap and border offset (mm).
- **Layout Patterns:** Centerline Contour, Island Fill, Square Grid, Honeycomb Hex, Dual Color, Gradient, Square Studs, and Auto Smart Vector.
- **Interactive Editing:** Built-in **Pan**, **Drop** (add stones by clicking), **Erase** (remove individual stones), and **`Ctrl+Z` / `Ctrl+Y`** Undo/Redo directly on the preview canvas.
- **Production Tools:** Match original vector colors, preview over fabric colors (`Dark UI`, `Black Tee`, `White Tee`, `Navy Tee`, `Gray Tee`), live **Total Stones / Gross / Film Size / Cost** readout, and **Plotter Hairline** cut export.

### 3. Embroidery Studio (Tatami, Satin & `.DST`)
Turns vector shapes and logos into machine-ready stitch plans:
- **Stitch Engines:** **Tatami Fill** (with brick-step & donut hole preservation), **Satin Border**, and **Tatami + Satin** combo with automatic underlay and pull compensation.
- **3D Thread Preview:** High-DPI 3D thread rendering to inspect stitch direction and density before exporting.
- **Exports:** Machine-ready Tajima **`.DST`** binary files, combined **`.SVG`** color paths, **300 DPI `.PNG`** thread mockups, and direct CorelDRAW injection.

### 4. Zig-Zag Path (Parametric Vector Wave & Edge FX)
Applies precision wave and decorative patterns along any open curve or closed contour:
- **Wave Profiles:** Triangle (Sharp), Smooth Wave (Cubic Bezier), Square (Castellated), Sawtooth, Scallop Arch, Double Cross, Parallel Dual, EKG Pulse, and Random Chaos.
- **Precision Controls:** `Center` / `Outer` / `Inner` alignment, Amplitude & Step/Pitch Length (mm), Phase Shift (`°`), Skew/Lean Asymmetry (`%`), Square Tooth Duty (`%`), Base Path Offset, Taper Ends, Multi-Row stacking, Envelope scaling, Corner Snap, and Smart Corner Anti-Overlap.
- **Jitter & Randomize:** Amplitude and step spacing jitter with one-click seed randomization for organic styles.
- **Outputs:** Native CorelDRAW vector curves, high-resolution **600 DPI Monochrome Bitmap/TIFF**, **`.SVG`**, and **`.DXF`**.

---

## Licensing & 30-Day Free Trial

- **Free Preview:** Open Studio Pro without signing in to preview all 4 modules using sample shapes *(exports and CorelDRAW injection remain locked)*.
- **30-Day Free Trial:** Create a free account inside the app and verify your 6-digit email OTP to unlock **CorelDRAW Injection** and **All File Exports** for 30 days.
- **Pro / Lifetime Activation:** Open the License dialog anytime and enter a valid license key to activate full access on your PC.
- **Offline Usage:** Once verified online, the app supports up to **7 days** of offline use before requiring a quick online sync.

---

## Keyboard Shortcuts & Tips

- **`Ctrl + K`:** Quick-search modules from the Dashboard.
- **Mouse Wheel / Left Drag:** Zoom around cursor and pan inside any module preview (`-` / `Fit` / `+` buttons also available).
- **One-Step Undo in CorelDRAW:** Every CorelDRAW injection is wrapped in a single Command Group, so one **`Ctrl + Z`** inside CorelDRAW reverts the entire output cleanly.
- **Heavy Artwork:** Before running very dense halftone or zig-zag injections on complex artwork, save your CorelDRAW document (`Ctrl + S`) first.
- **Theme & Window Controls:** Toggle **Dark/Light** mode, hide/show the Preview pane, or click **Pin (Always on Top)** to dock Studio Pro cleanly above CorelDRAW.

---

## Repository Contents

- `Studio_Pro_by_ItsMoFahad_Setup_v1.2.0.exe` — Windows step-by-step Setup Installer
- `Studio_Pro_by_ItsMoFahad_Portable_v1.2.0.zip` — Portable archive with `Install.bat` and `Uninstall.bat`
- `version.json` — Release manifest used by the built-in update checker
- `Web page/` — Next.js + Tailwind CSS product & direct download website

---

## Support & Contact

For license keys, studio/bulk inquiries, or technical support:
- **Email:** `design4youonline@gmail.com`
- **WhatsApp:** `+92 313 2932247`
