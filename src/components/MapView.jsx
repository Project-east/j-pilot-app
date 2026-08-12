import React from "react";
import { Star } from "lucide-react";
import { T, ui, mono } from "../theme";
import { STATION } from "../data";

export function MapView({ region, list, favorites, onToggleFav, onPick }) {
  const pinned = list.filter((pl) => pl.pos);
  return (
    <div
      className="relative rounded-2xl overflow-hidden mb-3"
      style={{ height: 260, background: T.washiSoft, border: `1px solid ${T.sand}` }}
    >
      <svg width="100%" height="100%" className="absolute inset-0" style={{ opacity: 0.5 }}>
        {pinned.map((pl, i) => (
          <line
            key={i}
            x1="50%" y1="95%"
            x2={`${pl.pos.x}%`} y2={`${pl.pos.y}%`}
            stroke={T.sand} strokeWidth="1.5" strokeDasharray="3,3"
          />
        ))}
      </svg>
      {/* current location marker */}
      <div className="absolute flex flex-col items-center" style={{ left: "50%", top: "95%", transform: "translate(-50%,-50%)" }}>
        <div style={{ width: 12, height: 12, borderRadius: "50%", background: T.ink, border: `2px solid ${T.washi}`, boxShadow: "0 0 0 3px rgba(33,48,63,0.25)" }} />
        <span style={{ ...mono, color: T.ink, fontSize: 8 }} className="mt-1">{STATION[region.id]}</span>
      </div>
      {pinned.map((pl, i) => {
        const fav = favorites.has(pl.name);
        return (
          <button
            key={i}
            onClick={() => onPick(pl)}
            className="absolute flex flex-col items-center"
            style={{ left: `${pl.pos.x}%`, top: `${pl.pos.y}%`, transform: "translate(-50%,-50%)" }}
          >
            <div
              className="rounded-full flex items-center justify-center"
              style={{ width: 22, height: 22, background: T.vermil, border: `2px solid ${T.washiSoft}` }}
            >
              <Star size={10} color={T.washi} fill={fav ? T.washi : "none"} />
            </div>
            <span style={{ ...ui, color: T.sumi, fontSize: 9 }} className="mt-1 max-w-[70px] truncate text-center">{pl.name}</span>
          </button>
        );
      })}
    </div>
  );
}
