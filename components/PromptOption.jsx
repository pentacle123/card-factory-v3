"use client";

import { useState } from "react";

const LABELS = ["A", "B", "C"];
const COLORS = ["#00e0f0", "#a78bfa", "#f0a040"];
const COLORS_RGB = ["0,224,240", "167,139,250", "240,160,64"];

export default function PromptOption({
  option,
  index,
  selected,
  onSelect,
  onCopy,
  copied,
}) {
  const [expanded, setExpanded] = useState(false);
  const promptText = option.prompt || "";
  const isLong = promptText.length > 200;
  const color = COLORS[index];
  const rgb = COLORS_RGB[index];

  return (
    <div
      onClick={() => onSelect(index)}
      className="rounded-xl cursor-pointer transition-all"
      style={{
        padding: "16px",
        border: selected
          ? `2px solid ${color}`
          : "1px solid rgba(255,255,255,0.06)",
        background: selected
          ? `rgba(${rgb}, 0.04)`
          : "rgba(255,255,255,0.02)",
      }}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <span
            className="w-6 h-6 rounded-md text-xs font-extrabold flex items-center justify-center"
            style={{
              background: `rgba(${rgb}, 0.15)`,
              color,
            }}
          >
            {LABELS[index]}
          </span>
          <span className="text-sm font-semibold" style={{ color }}>
            {option.direction}
          </span>
          <span
            className="px-1.5 py-0.5 rounded text-[9px] font-semibold"
            style={{
              background: "rgba(232,168,0,0.12)",
              color: "#e8a800",
            }}
          >
            카피 포함
          </span>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onCopy();
          }}
          className="px-2.5 py-1 rounded-md text-[11px] font-medium"
          style={{
            border: "none",
            background: copied
              ? "rgba(0,224,240,0.15)"
              : "rgba(255,255,255,0.06)",
            color: copied ? "#00e0f0" : "rgba(250,250,250,0.4)",
            cursor: "pointer",
          }}
        >
          {copied ? "✓ 복사됨" : "복사"}
        </button>
      </div>

      {/* Prompt Text */}
      <div
        className="text-[11px] leading-relaxed italic break-words relative"
        style={{
          color: "rgba(250,250,250,0.5)",
          maxHeight: expanded ? "none" : "80px",
          overflow: "hidden",
        }}
      >
        {promptText}
        {isLong && !expanded && (
          <div
            className="absolute bottom-0 left-0 right-0 h-8"
            style={{
              background: "linear-gradient(transparent, rgba(10,10,12,0.95))",
            }}
          />
        )}
      </div>

      {isLong && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setExpanded(!expanded);
          }}
          className="mt-1 px-2 py-0.5 rounded text-[10px]"
          style={{
            border: "none",
            background: "transparent",
            color: "rgba(250,250,250,0.3)",
            cursor: "pointer",
          }}
        >
          {expanded ? "접기 ▲" : "펼치기 ▼"}
        </button>
      )}

      {/* Rationale */}
      <div
        className="mt-1.5 text-[10px] leading-relaxed"
        style={{ color: "rgba(250,250,250,0.25)" }}
      >
        💡 {option.rationale}
      </div>
    </div>
  );
}
