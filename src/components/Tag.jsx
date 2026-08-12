import React from "react";
import { CreditCard, Leaf } from "lucide-react";
import { T, mono } from "../theme";
import { tagKind } from "../data";

export function Tag({ label }) {
  const kind = tagKind(label);
  const color = kind === "payment" ? T.sage : T.vermil;
  const Icon = kind === "payment" ? CreditCard : Leaf;
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5"
      style={{ ...mono, fontSize: 9, color, border: `1px solid ${color}`, letterSpacing: "0.02em" }}
    >
      <Icon size={9} />
      {label}
    </span>
  );
}
