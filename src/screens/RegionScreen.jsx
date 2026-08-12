import React from "react";
import { T, display, ui } from "../theme";
import { REGIONS } from "../data";

export function RegionScreen({ onPick }) {
  return (
    <div className="px-5 pt-6 pb-4">
      <div style={{ ...ui, color: T.sage }} className="text-xs tracking-widest uppercase mb-1">Where are you now?</div>
      <div style={{ ...display, color: T.sumi }} className="text-2xl mb-5">Choose your area</div>
      <div className="grid grid-cols-2 gap-3">
        {REGIONS.map((r) => (
          <button
            key={r.id}
            onClick={() => !r.comingSoon && onPick(r)}
            disabled={r.comingSoon}
            className="text-left rounded-2xl p-4 overflow-hidden relative"
            style={{
              background: T.washiSoft,
              border: `1px solid ${T.sand}`,
              opacity: r.comingSoon ? 0.55 : 1,
              cursor: r.comingSoon ? "not-allowed" : "pointer",
            }}
          >
            {r.comingSoon && (
              <span
                className="absolute top-3 right-3 rounded-full px-2 py-0.5"
                style={{ fontFamily: "'JetBrains Mono', monospace", background: T.ink, color: T.washi, fontSize: 9, letterSpacing: "0.04em" }}
              >
                COMING SOON
              </span>
            )}
            <div className="flex gap-1 mb-3">
              {r.lines.map((c, i) => <span key={i} style={{ background: c, height: 4, width: 18, borderRadius: 2 }} />)}
            </div>
            <div style={{ ...display, color: T.sumi }} className="text-lg">{r.name}</div>
            <div style={{ ...ui, color: T.sage }} className="text-[11px] mb-1">{r.kanji} · {r.city}</div>
            <div style={{ ...ui, color: T.sumi }} className="text-xs opacity-70 leading-snug">{r.tag}</div>
          </button>
        ))}
      </div>
      <div style={{ ...ui, color: T.sage }} className="text-[11px] mt-4 opacity-70 leading-relaxed">
        Pilot launch: Narita Airport & Narita city. Kanto areas (Asakusa, Shibuya, Yokohama, Kamakura) are next.
      </div>
    </div>
  );
}
