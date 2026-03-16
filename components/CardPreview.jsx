"use client";

export default function CardPreview({ card, index, total, brandName, coverTemplate }) {
  const isCover = index === 0;
  const bgGradient =
    isCover && coverTemplate?.bgStyle
      ? coverTemplate.bgStyle
      : "linear-gradient(180deg, #e8f4f0 0%, #d4eae4 30%, #e0eee8 100%)";
  const isDark = isCover && coverTemplate?.darkMode;

  return (
    <div
      style={{ background: bgGradient }}
      className="w-full aspect-square rounded-2xl overflow-hidden relative flex flex-col"
    >
      {/* Header */}
      <div className="flex justify-between items-center px-6 pt-5">
        <div
          className="flex items-center gap-1.5 text-sm font-bold"
          style={{ color: "#e8a800" }}
        >
          <span className="text-base">✦</span>
          <span>{brandName || "KB증권"}</span>
        </div>
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white"
          style={{
            background: isDark
              ? "rgba(255,255,255,0.1)"
              : "rgba(107,107,90,0.65)",
          }}
        >
          {index + 1}/{total}
        </div>
      </div>

      {/* Category Badge */}
      {card.category && (
        <div
          className="mx-6 mt-4 px-4 py-2 rounded-lg text-xs font-semibold w-fit"
          style={{
            background: isDark ? "rgba(232,168,0,0.2)" : "#f5e6a0",
            color: isDark ? "#f5b800" : "#6b5a00",
          }}
        >
          {card.category}
        </div>
      )}

      {/* Content */}
      <div
        className={`flex-1 flex flex-col ${
          isCover ? "justify-center" : "justify-start"
        } items-center px-8 py-5 text-center`}
      >
        <h2
          className={`${
            isCover ? "text-2xl" : "text-xl"
          } font-extrabold leading-snug tracking-tight mb-2 whitespace-pre-line`}
          style={{ color: isDark ? "#fff" : "#2a2a2a" }}
        >
          {card.title}
        </h2>

        {card.highlight && (
          <div
            className="text-[26px] font-black mb-2"
            style={{ color: isDark ? "#f5b800" : "#e8a800" }}
          >
            {card.highlight}
          </div>
        )}

        <p
          className="text-sm leading-relaxed max-w-[90%] whitespace-pre-line"
          style={{ color: isDark ? "rgba(255,255,255,0.7)" : "#5a5a5a" }}
        >
          {card.body}
        </p>

        {card.bubble && (
          <div className="relative mt-3.5">
            <div
              className="px-4 py-2 rounded-full text-sm font-semibold text-white"
              style={{
                background: isDark
                  ? "rgba(255,255,255,0.1)"
                  : "rgba(107,107,90,0.75)",
              }}
            >
              {card.bubble}
            </div>
            <div
              className="absolute -bottom-1.5 left-6 w-0 h-0"
              style={{
                borderLeft: "6px solid transparent",
                borderRight: "6px solid transparent",
                borderTop: `8px solid ${
                  isDark
                    ? "rgba(255,255,255,0.1)"
                    : "rgba(107,107,90,0.75)"
                }`,
              }}
            />
          </div>
        )}

        {/* Visual Placeholder */}
        <div
          className="mt-5 w-36 h-36 rounded-3xl flex items-center justify-center text-6xl"
          style={{
            background: isDark
              ? "rgba(255,255,255,0.05)"
              : "linear-gradient(135deg, rgba(245,230,160,0.25), rgba(232,168,0,0.08))",
            border: isDark
              ? "1px solid rgba(255,255,255,0.06)"
              : "1px solid rgba(232,168,0,0.12)",
          }}
        >
          {card.emoji || "🎯"}
        </div>
      </div>

      {/* Footer */}
      {card.footer && (
        <div
          className="px-6 py-3.5 text-[11px] text-center"
          style={{ color: isDark ? "rgba(255,255,255,0.3)" : "#999" }}
        >
          {card.footer}
        </div>
      )}
    </div>
  );
}
