import React from "react";
import { T, ui, mono } from "../theme";

export function RouteDiagram({ routeData }) {
  const stops = routeData.stops;
  return (
    <div className="rounded-2xl p-5 mb-4" style={{ background: T.washiSoft, border: `1px solid ${T.sand}` }}>
      <div style={{ ...ui, color: T.sage }} className="text-[11px] mb-4 tracking-wide uppercase">{routeData.line || routeData.label}</div>
      <div className="flex flex-col">
        {stops.map((s, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="flex flex-col items-center" style={{ width: 14 }}>
              <div
                style={{
                  width: 12, height: 12, borderRadius: "50%",
                  background: i === stops.length - 1 ? routeData.color : T.washiSoft,
                  border: `2.5px solid ${routeData.color}`,
                }}
              />
              {i < stops.length - 1 && <div style={{ width: 2.5, height: 34, background: routeData.color }} />}
            </div>
            <div style={{ ...ui, color: T.sumi }} className={`text-sm pb-4 ${i === stops.length - 1 ? "font-medium" : ""}`}>
              {s}
              {i === 0 && <span style={{ ...mono, color: T.sage }} className="ml-2 text-[10px]">START</span>}
              {i === stops.length - 1 && <span style={{ ...mono, color: T.vermil }} className="ml-2 text-[10px]">ARRIVE</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
