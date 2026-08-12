import React, { useState } from "react";
import { ChevronRight } from "lucide-react";
import { T, display, ui } from "../theme";
import { MANNERS } from "../data";

export function CultureScreen() {
  const [open, setOpen] = useState(null);
  return (
    <div className="px-5 pt-5 pb-4">
      <div style={{ ...ui, color: T.sage }} className="text-xs tracking-widest uppercase mb-1">Before you go</div>
      <div style={{ ...display, color: T.sumi }} className="text-2xl mb-5">Manners & culture</div>
      <div className="flex flex-col gap-2.5">
        {MANNERS.map((m, i) => {
          const Icon = m.icon;
          const isOpen = open === i;
          return (
            <div key={i} className="rounded-2xl overflow-hidden" style={{ background: T.washiSoft, border: `1px solid ${T.sand}` }}>
              <button onClick={() => setOpen(isOpen ? null : i)} className="w-full flex items-center gap-3 p-4 text-left">
                <div className="rounded-full p-2 shrink-0" style={{ background: "rgba(85,112,92,0.12)" }}>
                  <Icon size={16} color={T.sage} />
                </div>
                <div className="flex-1 min-w-0">
                  <div style={{ ...display, color: T.sumi }} className="text-sm">{m.title}</div>
                  <div style={{ ...ui, color: T.sage }} className="text-[10px]">{m.kanji}</div>
                </div>
                <ChevronRight size={16} color={T.sage} style={{ transform: isOpen ? "rotate(90deg)" : "none", transition: "transform 0.15s" }} />
              </button>
              {isOpen && (
                <div className="px-4 pb-4" style={{ ...ui, color: T.sumi }}>
                  <div className="text-xs leading-relaxed opacity-80 pl-11">{m.body}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
