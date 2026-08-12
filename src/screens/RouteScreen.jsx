import React, { useState } from "react";
import { Clock, Wallet, AlertCircle, Zap, PiggyBank } from "lucide-react";
import { T, display, ui, mono } from "../theme";
import { STATION } from "../data";
import { RouteDiagram } from "../components/RouteDiagram";
import { FavStar } from "../components/FavStar";

export function RouteScreen({ region, place, isFav, onToggleFav }) {
  const hasChoice = !!place.routes;
  const [choice, setChoice] = useState("fastest");
  const routeData = hasChoice ? place.routes[choice] : place.route;

  return (
    <div className="px-5 pt-5 pb-4">
      <div className="flex items-center justify-between mb-1">
        <div style={{ ...ui, color: T.sage }} className="text-xs tracking-widest uppercase">Getting there</div>
        <FavStar active={isFav} onClick={() => onToggleFav(place)} />
      </div>
      <div style={{ ...display, color: T.sumi }} className="text-2xl mb-1">{place.name}</div>
      <div style={{ ...ui, color: T.sumi }} className="text-xs opacity-70 mb-4">from {STATION[region.id]}</div>

      {hasChoice && (
        <div className="flex rounded-full overflow-hidden mb-4" style={{ border: `1px solid ${T.sand}` }}>
          <button
            onClick={() => setChoice("fastest")}
            className="flex-1 flex items-center justify-center gap-1.5 py-2"
            style={{ background: choice === "fastest" ? T.ink : "transparent", color: choice === "fastest" ? T.washi : T.sumi, ...ui, fontSize: 12 }}
          >
            <Zap size={13} /> Fastest
          </button>
          <button
            onClick={() => setChoice("cheapest")}
            className="flex-1 flex items-center justify-center gap-1.5 py-2"
            style={{ background: choice === "cheapest" ? T.ink : "transparent", color: choice === "cheapest" ? T.washi : T.sumi, ...ui, fontSize: 12 }}
          >
            <PiggyBank size={13} /> Cheapest
          </button>
        </div>
      )}

      <RouteDiagram routeData={routeData} />

      <div className="flex gap-3">
        <div className="flex-1 rounded-xl p-3 flex items-center gap-2" style={{ background: T.ink }}>
          <Clock size={16} color={T.washi} />
          <div>
            <div style={{ ...mono, color: T.washi }} className="text-sm">{routeData.time}</div>
            <div style={{ ...ui, color: T.sand }} className="text-[10px]">travel time</div>
          </div>
        </div>
        <div className="flex-1 rounded-xl p-3 flex items-center gap-2" style={{ background: T.ink }}>
          <Wallet size={16} color={T.washi} />
          <div>
            <div style={{ ...mono, color: T.washi }} className="text-sm">{routeData.fare}</div>
            <div style={{ ...ui, color: T.sand }} className="text-[10px]">IC card fare</div>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-xl p-3 flex gap-2 items-start" style={{ background: "rgba(190,75,60,0.08)" }}>
        <AlertCircle size={15} color={T.vermil} className="mt-0.5 shrink-0" />
        <div style={{ ...ui, color: T.sumi }} className="text-[11px] leading-snug opacity-80">
          Tap your IC card (Suica / ICOCA / PASMO) on both the entry and exit gates — fares are calculated automatically.
        </div>
      </div>
    </div>
  );
}
