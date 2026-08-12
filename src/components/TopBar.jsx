import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { T, display, ui } from "../theme";

export function TopBar({ title, onBack, right, crumbs }) {
  return (
    <div style={{ background: T.ink }} className="px-5 pt-6 pb-5">
      <div className="relative flex items-center justify-center" style={{ minHeight: 26 }}>
        <div className="absolute left-0">
          {onBack ? (
            <button onClick={onBack} className="p-1 rounded-full" style={{ color: T.washi }} aria-label="Back">
              <ChevronLeft size={22} />
            </button>
          ) : (
            <div style={{ width: 22 }} />
          )}
        </div>
        <div className="text-center px-10 min-w-0">
          <div style={{ ...display, color: T.washi }} className="text-xl leading-tight truncate">{title}</div>
        </div>
        <div className="absolute right-0">{right}</div>
      </div>
      {crumbs && crumbs.length > 0 && (
        <div className="flex items-center justify-center flex-wrap gap-1 mt-3">
          {crumbs.map((c, i) => (
            <React.Fragment key={i}>
              {i > 0 && <ChevronRight size={11} color={T.sand} style={{ opacity: 0.6 }} />}
              {c.onClick ? (
                <button
                  onClick={c.onClick}
                  style={{ ...ui, color: T.sand, fontSize: 11 }}
                  className="underline decoration-dotted underline-offset-2"
                >
                  {c.label}
                </button>
              ) : (
                <span style={{ ...ui, color: T.washi, fontSize: 11 }}>{c.label}</span>
              )}
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
