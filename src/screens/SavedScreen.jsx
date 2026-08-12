import React from "react";
import { Star } from "lucide-react";
import { T, display, ui } from "../theme";

export function SavedScreen({ favorites, onOpen }) {
  const items = Array.from(favorites.values());
  return (
    <div className="px-5 pt-5 pb-4">
      <div style={{ ...ui, color: T.sage }} className="text-xs tracking-widest uppercase mb-1">Your list</div>
      <div style={{ ...display, color: T.sumi }} className="text-2xl mb-5">
        {items.length > 0 ? `${items.length} saved` : "Nothing saved yet"}
      </div>
      {items.length === 0 && (
        <div style={{ ...ui, color: T.sumi }} className="text-xs opacity-70 leading-relaxed">
          Tap the star on any spot, restaurant, or route to keep it here — handy for planning tonight at the hotel and pulling up instantly tomorrow.
        </div>
      )}
      <div className="flex flex-col gap-3">
        {items.map((f, i) => (
          <button
            key={i}
            onClick={() => onOpen(f)}
            className="rounded-2xl p-4 flex items-center justify-between text-left"
            style={{ background: T.washiSoft, border: `1px solid ${T.sand}` }}
          >
            <div className="min-w-0">
              <div style={{ ...display, color: T.sumi }} className="text-base truncate">{f.place.name}</div>
              <div style={{ ...ui, color: T.sage }} className="text-[11px]">{f.purpose.label} · {f.region.name}</div>
            </div>
            <Star size={16} color={T.vermil} fill={T.vermil} className="shrink-0 ml-2" />
          </button>
        ))}
      </div>
    </div>
  );
}
