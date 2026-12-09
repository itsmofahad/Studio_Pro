export const VERSION_MANIFEST_URL =
  "https://raw.githubusercontent.com/itsmofahad/Studio_Pro/main/version.json";

export const GITHUB_ASSET_BASE =
  (process.env.NEXT_PUBLIC_ASSET_BASE_URL ||
    "https://raw.githubusercontent.com/itsmofahad/Studio_Pro/main/Web%20page/public").replace(/\/+$/, "");

export function githubAsset(relativePath) {
  const clean = String(relativePath || "").replace(/^\/+/, "");
  return `${GITHUB_ASSET_BASE}/${clean.split("/").map(encodeURIComponent).join("/")}`;
}

export const FALLBACK_RELEASE = {
  latestVersion: "1.1.0",
  minRequiredVersion: "1.1.0",
  downloadUrl:
    "https://raw.githubusercontent.com/itsmofahad/Studio_Pro/main/Studio_Pro_by_ItsMoFahad_Setup_v1.1.0.exe",
  portableUrl:
    "https://raw.githubusercontent.com/itsmofahad/Studio_Pro/main/Studio_Pro_by_ItsMoFahad_Portable_v1.1.0.zip",
  sha256: "8ebf2b4d18107fb348915dd9f1242a7372624ad180a5ae0161d72259851ca5f7",
  releaseNotes:
    "Includes Halftone FX, Rhinestone Pro, Embroidery Studio, Zig-Zag Path, and Typography & ASCII Art Studio for CorelDRAW X4–2026 & Adobe Illustrator.",
};

export function derivePortableUrl(setupUrl, version) {
  const portableName = `Studio_Pro_by_ItsMoFahad_Portable_v${version}.zip`;
  if (setupUrl && /Studio_Pro_by_ItsMoFahad_Setup_v[^/]+\.exe$/i.test(setupUrl)) {
    return setupUrl.replace(/Studio_Pro_by_ItsMoFahad_Setup_v[^/]+\.exe$/i, portableName);
  }
  return `https://raw.githubusercontent.com/itsmofahad/Studio_Pro/main/${portableName}`;
}

export async function getLatestRelease() {
  try {
    const res = await fetch(VERSION_MANIFEST_URL, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return FALLBACK_RELEASE;
    const data = await res.json();
    const version = String(data.latestVersion || FALLBACK_RELEASE.latestVersion).trim();
    const downloadUrl =
      data.downloadUrl && /\.(exe|zip)$/i.test(String(data.downloadUrl).split("?")[0])
        ? String(data.downloadUrl).trim()
        : `https://raw.githubusercontent.com/itsmofahad/Studio_Pro/main/Studio_Pro_by_ItsMoFahad_Setup_v${version}.exe`;

    return {
      latestVersion: version,
      minRequiredVersion: String(data.minRequiredVersion || version).trim(),
      downloadUrl,
      portableUrl: derivePortableUrl(downloadUrl, version),
      sha256: String(data.sha256 || FALLBACK_RELEASE.sha256),
      releaseNotes: String(data.releaseNotes || FALLBACK_RELEASE.releaseNotes),
    };
  } catch {
    return FALLBACK_RELEASE;
  }
}
