import React from "react";
import { ChevronRight, Train, Footprints } from "lucide-react";
import { T, display, ui, mono } from "../theme";
import { Tag } from "./Tag";
import { FavStar } from "./FavStar";

export function PlaceCard({ pl, isTransport, isFav, onToggleFav, onPick }) {
  return (
    <button
      onClick={() => onPick(pl)}
      className="rounded-2xl p-4 flex items-start justify-between text-left w-full"
      style={{ background: T.washiSoft, border: `1px solid ${T.sand}` }}
    >
      <div className="min-w-0 flex-1">
        <div style={{ ...display, color: T.sumi }} className="text-base truncate">{pl.name}</div>
        <div style={{ ...ui, color: T.sumi }} className="text-xs opacity-70 mb-1.5">{pl.tag}</div>
        <div className="flex items-center gap-3 mb-1.5" style={{ ...mono, color: T.sage }}>
          <span className="flex items-center gap-1 text-[11px]">
            {isTransport ? <Train size={12} /> : <Footprints size={12} />}
            {isTransport ? pl.routes?.fastest?.time || pl.route?.time : pl.walk}
          </span>
          <span className="text-[11px]" style={{ color: T.vermil }}>{pl.price}</span>
        </div>
        {pl.tags && pl.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-1">
            {pl.tags.map((t, i) => <Tag key={i} label={t} />)}
          </div>
        )}
      </div>
      <div className="flex flex-col items-center gap-2 ml-2 shrink-0">
        <FavStar active={isFav} onClick={() => onToggleFav(pl)} />
        <ChevronRight size={18} color={T.sage} />
      </div>
    </button>
  );
}
