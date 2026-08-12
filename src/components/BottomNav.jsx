import React from "react";
import { MapPin, Star, BookOpen } from "lucide-react";
import { T, ui } from "../theme";

export function BottomNav({ tab, setTab, savedCount }) {
  const items = [
    { id: "explore", label: "Explore", icon: MapPin },
    { id: "saved", label: "Saved", icon: Star },
    { id: "culture", label: "Manners", icon: BookOpen },
  ];
  return (
    <div style={{ background: T.washiSoft, borderTop: `1px solid ${T.sand}` }} className="flex px-2 py-2">
      {items.map((it) => {
        const Icon = it.icon;
        const active = tab === it.id;
        return (
          <button
            key={it.id}
            onClick={() => setTab(it.id)}
            className="flex-1 flex flex-col items-center gap-1 py-1.5 rounded-xl relative"
            style={{ color: active ? T.vermil : T.sumi, opacity: active ? 1 : 0.55 }}
          >
            <Icon size={20} fill={it.id === "saved" && savedCount > 0 ? "currentColor" : "none"} />
            <span style={{ ...ui }} className="text-[11px]">{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}
