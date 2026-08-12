import React from "react";
import { Star } from "lucide-react";
import { T } from "../theme";

export function FavStar({ active, onClick }) {
  return (
    <button
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      className="rounded-full p-1.5 shrink-0"
      style={{ background: active ? "rgba(190,75,60,0.12)" : "rgba(0,0,0,0.04)" }}
      aria-label="Save"
    >
      <Star size={14} color={T.vermil} fill={active ? T.vermil : "none"} />
    </button>
  );
}
