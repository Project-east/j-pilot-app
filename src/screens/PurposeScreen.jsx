import React from "react";
import { T, display, ui } from "../theme";
import { PURPOSES } from "../data";

export function PurposeScreen({ region, onPick }) {
  return (
    <div className="px-5 pt-5 pb-4">
      <div style={{ ...ui, color: T.sage }} className="text-xs tracking-widest uppercase mb-1">{region.name} · {region.kanji}</div>
      <div style={{ ...display, color: T.sumi }} className="text-2xl mb-5">What do you feel like?</div>
      <div className="grid grid-cols-2 gap-3">
        {PURPOSES.map((p) => {
          const Icon = p.icon;
          return (
            <button
              key={p.id}
              onClick={() => onPick(p)}
              className="rounded-2xl p-4 flex flex-col items-start gap-3"
              style={{ background: T.ink }}
            >
              <div className="rounded-full p-2" style={{ background: "rgba(246,241,230,0.12)" }}>
                <Icon size={18} color={T.washi} />
              </div>
              <div>
                <div style={{ ...display, color: T.washi }} className="text-base">{p.label}</div>
                <div style={{ ...ui, color: T.sand }} className="text-[11px]">{p.kanji}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
