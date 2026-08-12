import React, { useState } from "react";
import { List, Map as MapIcon } from "lucide-react";
import { T, display, ui } from "../theme";
import { PLACES } from "../data";
import { PlaceCard } from "../components/PlaceCard";
import { MapView } from "../components/MapView";

export function PlacesScreen({ region, purpose, favorites, onToggleFav, onPick }) {
  const list = PLACES[region.id][purpose.id];
  const isTransport = purpose.id === "transport";
  const canMap = !isTransport && list.some((pl) => pl.pos);
  const [view, setView] = useState("list");

  return (
    <div className="px-5 pt-5 pb-4">
      <div className="flex items-center justify-between mb-1">
        <div style={{ ...ui, color: T.sage }} className="text-xs tracking-widest uppercase">{purpose.label} in {region.name}</div>
        {canMap && (
          <div className="flex rounded-full overflow-hidden" style={{ border: `1px solid ${T.sand}` }}>
            <button
              onClick={() => setView("list")}
              className="px-2 py-1 flex items-center gap-1"
              style={{ background: view === "list" ? T.ink : "transparent", color: view === "list" ? T.washi : T.sumi }}
            >
              <List size={12} />
            </button>
            <button
              onClick={() => setView("map")}
              className="px-2 py-1 flex items-center gap-1"
              style={{ background: view === "map" ? T.ink : "transparent", color: view === "map" ? T.washi : T.sumi }}
            >
              <MapIcon size={12} />
            </button>
          </div>
        )}
      </div>
      <div style={{ ...display, color: T.sumi }} className="text-2xl mb-5">
        {isTransport ? `${list.length} destinations` : `${list.length} spots nearby`}
      </div>

      {view === "map" && canMap && (
        <MapView
          region={region}
          list={list}
          favorites={favorites}
          onToggleFav={onToggleFav}
          onPick={onPick}
        />
      )}

      <div className="flex flex-col gap-3">
        {list.map((pl, i) => (
          <PlaceCard
            key={i}
            pl={pl}
            isTransport={isTransport}
            isFav={favorites.has(pl.name)}
            onToggleFav={onToggleFav}
            onPick={onPick}
          />
        ))}
      </div>
    </div>
  );
}
