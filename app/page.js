"use client";

import { useState } from "react";
import { COVER_IDEAS, TONES } from "../lib/kb-design-system";
import { buildSystemPrompt, generateCardNews } from "../lib/prompt-builder";
import { copyToClipboard } from "../lib/clipboard";
import CardPreview from "../components/CardPreview";
import PromptOption from "../components/PromptOption";

// ─── Header ───
function Header({ right, children }) {
  return (
    <header className="px-6 py-3.5 border-b border-white/5 flex items-center justify-between bg-[#0a0a0c]/95 backdrop-blur-xl sticky top-0 z-50">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cf-cyan to-cf-purple flex items-center justify-center text-sm font-black text-[#0a0a0c]">
          CF
        </div>
        <span className="text-[15px] font-bold tracking-tight">{children}</span>
        <span className="text-[9px] px-2 py-0.5 bg-cf-purple/15 text-cf-purple rounded-full font-semibold">
          v3
        </span>
      </div>
      {right}
    </header>
  );
}

// ─── Ghost Button ───
function GhostBtn({ onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="px-3 py-1.5 rounded-lg border border-white/8 text-xs text-white/50 hover:text-white/70 transition-colors"
    >
      {children}
    </button>
  );
}

// ─── Main Page ───
export default function HomePage() {
  const [view, setView] = useState("home");
  const [activeTab, setActiveTab] = useState("event");
  const [brandName, setBrandName] = useState("KB증권");
  const [tone, setTone] = useState("friendly");
  const [eventInput, setEventInput] = useState({ type: "text", value: "" });
  const [newsletterText, setNewsletterText] = useState("");
  const [cards, setCards] = useState([]);
  const [selectedCard, setSelectedCard] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedCover, setSelectedCover] = useState(null);
  const [editingIdx, setEditingIdx] = useState(null);
  const [editJSON, setEditJSON] = useState("");
  const [copiedText, setCopiedText] = useState(null);
  const [selectedPrompts, setSelectedPrompts] = useState({});

  const cardCount = activeTab === "event" ? 6 : 10;
  const coverIdeas = COVER_IDEAS[activeTab] || [];

  // ─── Copy helper ───
  function doCopy(text, id) {
    copyToClipboard(text)
      .then(() => {
        setCopiedText(id);
        setTimeout(() => setCopiedText(null), 1500);
      })
      .catch(() => {
        window.prompt("복사할 텍스트:", text);
      });
  }

  // ─── Generate ───
  async function handleGenerate() {
    setLoading(true);
    setError("");

    const content = activeTab === "event" ? eventInput.value : newsletterText;
    const coverInfo = selectedCover
      ? `"${selectedCover.name}" - ${selectedCover.desc}`
      : "";

    const systemPrompt = buildSystemPrompt({
      count: cardCount,
      tone,
      brandName,
      coverInfo,
    });

    try {
      const result = await generateCardNews({ content, systemPrompt });
      setCards(result);
      setSelectedCard(0);
      setSelectedPrompts({});
      setView("result");
    } catch (err) {
      console.error(err);
      setError("생성 중 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  }

  // ─── Save edit ───
  function saveEdit() {
    if (editingIdx === null) return;
    try {
      const parsed = JSON.parse(editJSON);
      const updated = [...cards];
      updated[editingIdx] = { ...updated[editingIdx], ...parsed };
      setCards(updated);
    } catch {}
    setEditingIdx(null);
  }

  // ═══════════════ HOME ═══════════════
  if (view === "home") {
    return (
      <div className="min-h-screen">
        <Header>Card Factory</Header>
        <main className="max-w-7xl mx-auto px-5 py-6">
          {/* Hero */}
          <div className="text-center py-12 animate-fadeUp">
            <h1 className="text-3xl font-extrabold tracking-tighter bg-gradient-to-r from-cf-cyan to-cf-purple bg-clip-text text-transparent mb-2.5">
              SNS 카드뉴스 자동화
            </h1>
            <p className="text-sm text-white/40">
              카피 + KB 비주얼 아이덴티티 프롬프트 3옵션 자동 생성
            </p>
          </div>

          {/* Action Cards */}
          <div className="grid grid-cols-2 gap-4 max-w-xl mx-auto">
            {[
              {
                tab: "event",
                icon: "🎯",
                title: "DA 이벤트",
                sub: "6장 · 프롬프트 18개",
                c: "cyan",
              },
              {
                tab: "newsletter",
                icon: "📮",
                title: "뉴스레터",
                sub: "10장 · 프롬프트 30개",
                c: "purple",
              },
            ].map((item) => (
              <div
                key={item.tab}
                onClick={() => {
                  setActiveTab(item.tab);
                  setView("create");
                }}
                className={`p-7 rounded-2xl cursor-pointer text-center border transition-transform hover:scale-[1.02] ${
                  item.c === "cyan"
                    ? "bg-cf-cyan/5 border-cf-cyan/10"
                    : "bg-cf-purple/5 border-cf-purple/10"
                }`}
              >
                <div className="text-4xl mb-3.5">{item.icon}</div>
                <div className="text-base font-bold mb-1">{item.title}</div>
                <div className="text-[11px] text-white/40">{item.sub}</div>
              </div>
            ))}
          </div>

          {/* KB Visual DNA Tags */}
          <div className="max-w-xl mx-auto mt-8 p-5 rounded-2xl bg-white/[0.02] border border-white/5">
            <div className="text-xs font-semibold text-white/50 mb-3">
              🎨 KB증권 비주얼 DNA — 프롬프트 자동 반영
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                "매트 클레이 질감",
                "광택 없음",
                "골드/옐로우 강조",
                "민트 그린 배경",
                "부드러운 그림자",
                "둥근 청키 형태",
                "Pixar 스타일",
                "정면 탑다운 앵글",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-full text-[10px] font-medium"
                  style={{
                    background: "rgba(232,168,0,0.08)",
                    color: "#e8a800",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  // ═══════════════ CREATE ═══════════════
  if (view === "create") {
    return (
      <div className="min-h-screen">
        <Header
          right={
            <GhostBtn onClick={() => setView("home")}>← 홈</GhostBtn>
          }
        >
          {activeTab === "event" ? "🎯 이벤트" : "📮 뉴스레터"} 카드뉴스
        </Header>

        <main className="max-w-7xl mx-auto px-5 py-6">
          {loading ? (
            <div className="flex flex-col items-center justify-center min-h-[360px] gap-5">
              <div className="w-10 h-10 border-[3px] border-white/5 border-t-cf-cyan rounded-full animate-spin-slow" />
              <div className="text-sm">
                AI가 {cardCount}장 × 3옵션 프롬프트를 생성 중...
              </div>
              <div className="text-xs text-white/40 animate-pulse-slow">
                KB증권 비주얼 아이덴티티 반영 중
              </div>
            </div>
          ) : (
            <div className="max-w-xl mx-auto animate-fadeUp">
              {/* Brand & Tone */}
              <div className="grid grid-cols-2 gap-3 mb-5">
                <div>
                  <label className="block text-[11px] font-bold text-white/30 uppercase tracking-widest mb-2">
                    브랜드명
                  </label>
                  <input
                    className="w-full px-3.5 py-3 rounded-lg border border-white/7 bg-white/[0.03] text-sm text-white"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-white/30 uppercase tracking-widest mb-2">
                    톤앤매너
                  </label>
                  <div className="flex gap-1.5 flex-wrap">
                    {TONES.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setTone(t.id)}
                        className="px-3 py-1.5 rounded-full text-[11px] transition-colors"
                        style={{
                          border:
                            tone === t.id
                              ? "1px solid #00e0f0"
                              : "1px solid rgba(255,255,255,0.08)",
                          background:
                            tone === t.id
                              ? "rgba(0,224,240,0.08)"
                              : "transparent",
                          color:
                            tone === t.id
                              ? "#00e0f0"
                              : "rgba(250,250,250,0.4)",
                        }}
                      >
                        {t.emoji} {t.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Cover Selector */}
              <div className="mb-5">
                <label className="block text-[11px] font-bold text-white/30 uppercase tracking-widest mb-2">
                  커버 스타일
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {coverIdeas.map((idea) => (
                    <div
                      key={idea.id}
                      onClick={() =>
                        setSelectedCover(
                          selectedCover?.id === idea.id ? null : idea
                        )
                      }
                      className="p-3.5 rounded-xl cursor-pointer transition-all"
                      style={{
                        border:
                          selectedCover?.id === idea.id
                            ? "2px solid #00e0f0"
                            : "1px solid rgba(255,255,255,0.06)",
                        background:
                          selectedCover?.id === idea.id
                            ? "rgba(0,224,240,0.04)"
                            : "rgba(255,255,255,0.02)",
                      }}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">{idea.visual}</span>
                        <span className="text-sm font-semibold">
                          {idea.name}
                        </span>
                      </div>
                      <div className="text-[11px] text-white/40">
                        {idea.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Content Input */}
              <div className="mb-5">
                <label className="block text-[11px] font-bold text-white/30 uppercase tracking-widest mb-2">
                  {activeTab === "event" ? "이벤트 내용" : "뉴스레터 원문"}
                </label>
                {activeTab === "event" ? (
                  <>
                    <div className="flex gap-1 bg-white/[0.03] rounded-lg p-1 w-fit mb-2">
                      {["url", "text"].map((t) => (
                        <button
                          key={t}
                          onClick={() =>
                            setEventInput({ ...eventInput, type: t })
                          }
                          className="px-3 py-1 rounded-md text-[11px]"
                          style={{
                            border: "none",
                            background:
                              eventInput.type === t
                                ? "rgba(0,224,240,0.15)"
                                : "transparent",
                            color:
                              eventInput.type === t
                                ? "#00e0f0"
                                : "rgba(250,250,250,0.3)",
                          }}
                        >
                          {t === "url" ? "URL" : "직접 입력"}
                        </button>
                      ))}
                    </div>
                    {eventInput.type === "url" ? (
                      <input
                        className="w-full px-3.5 py-3 rounded-lg border border-white/7 bg-white/[0.03] text-sm text-white"
                        placeholder="이벤트 URL"
                        value={eventInput.value}
                        onChange={(e) =>
                          setEventInput({ ...eventInput, value: e.target.value })
                        }
                      />
                    ) : (
                      <textarea
                        className="w-full px-3.5 py-3 rounded-lg border border-white/7 bg-white/[0.03] text-sm text-white min-h-[160px] resize-y leading-relaxed"
                        placeholder="이벤트 내용 입력"
                        value={eventInput.value}
                        onChange={(e) =>
                          setEventInput({ ...eventInput, value: e.target.value })
                        }
                      />
                    )}
                  </>
                ) : (
                  <textarea
                    className="w-full px-3.5 py-3 rounded-lg border border-white/7 bg-white/[0.03] text-sm text-white min-h-[240px] resize-y leading-relaxed"
                    placeholder="뉴스레터 내용 붙여넣기"
                    value={newsletterText}
                    onChange={(e) => setNewsletterText(e.target.value)}
                  />
                )}
              </div>

              {error && (
                <div className="text-red-400 text-sm mb-3">{error}</div>
              )}

              <button
                onClick={handleGenerate}
                disabled={
                  activeTab === "event"
                    ? !eventInput.value
                    : !newsletterText
                }
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cf-cyan to-cf-purple text-[#0a0a0c] text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
              >
                ✦ {cardCount}장 카드뉴스 + 프롬프트 {cardCount * 3}개 생성
              </button>
            </div>
          )}
        </main>
      </div>
    );
  }

  // ═══════════════ RESULT ═══════════════
  if (view === "result" && cards.length > 0) {
    const currentCard = cards[selectedCard];
    const prompts = currentCard.imagePrompts || [];
    const selPromptIdx = selectedPrompts[selectedCard] ?? 0;

    return (
      <div className="min-h-screen">
        <Header
          right={
            <div className="flex gap-1.5">
              <GhostBtn onClick={() => setView("create")}>← 수정</GhostBtn>
              <GhostBtn onClick={() => setView("home")}>홈</GhostBtn>
            </div>
          }
        >
          결과 — {cards.length}장
        </Header>

        <main className="max-w-7xl mx-auto px-5 py-6">
          <div className="grid grid-cols-[1fr_400px] gap-6 items-start animate-fadeUp">
            {/* Left: Preview + Prompts */}
            <div>
              <CardPreview
                card={currentCard}
                index={selectedCard}
                total={cards.length}
                brandName={brandName}
                coverTemplate={
                  selectedCard === 0
                    ? selectedCover || coverIdeas[0]
                    : null
                }
              />

              {/* Nav Dots */}
              <div className="flex justify-center gap-1.5 items-center mt-4">
                <GhostBtn
                  onClick={() =>
                    setSelectedCard(Math.max(0, selectedCard - 1))
                  }
                >
                  ←
                </GhostBtn>
                {cards.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedCard(i)}
                    className="rounded-full transition-all"
                    style={{
                      width: selectedCard === i ? 18 : 7,
                      height: 7,
                      background:
                        selectedCard === i
                          ? "#00e0f0"
                          : "rgba(255,255,255,0.12)",
                      border: "none",
                      padding: 0,
                      cursor: "pointer",
                    }}
                  />
                ))}
                <GhostBtn
                  onClick={() =>
                    setSelectedCard(
                      Math.min(cards.length - 1, selectedCard + 1)
                    )
                  }
                >
                  →
                </GhostBtn>
              </div>

              {/* 3 Prompt Options */}
              <div className="mt-5">
                <div className="flex justify-between items-center mb-2.5">
                  <span className="text-[11px] font-bold text-white/30 uppercase tracking-widest">
                    🎨 나노바나나 프롬프트 · 3옵션
                  </span>
                  <span className="text-[10px] text-white/20">
                    KB 비주얼 DNA 적용됨
                  </span>
                </div>
                <div className="flex flex-col gap-2.5">
                  {prompts.map((opt, i) => (
                    <PromptOption
                      key={i}
                      option={opt}
                      index={i}
                      selected={selPromptIdx === i}
                      onSelect={(idx) =>
                        setSelectedPrompts({
                          ...selectedPrompts,
                          [selectedCard]: idx,
                        })
                      }
                      onCopy={() =>
                        doCopy(opt.prompt, `pr-${selectedCard}-${i}`)
                      }
                      copied={copiedText === `pr-${selectedCard}-${i}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Card List */}
            <div className="max-h-[calc(100vh-100px)] overflow-y-auto pr-1">
              <div className="text-[11px] font-bold text-white/30 uppercase tracking-widest mb-2.5">
                전체 카드
              </div>

              {cards.map((c, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedCard(i)}
                  className="p-3.5 rounded-xl mb-1.5 cursor-pointer transition-all"
                  style={{
                    border:
                      selectedCard === i
                        ? "1px solid rgba(0,224,240,0.3)"
                        : "1px solid rgba(255,255,255,0.06)",
                    background:
                      selectedCard === i
                        ? "rgba(0,224,240,0.03)"
                        : "rgba(255,255,255,0.02)",
                  }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="w-5 h-5 rounded-md text-[10px] font-bold flex items-center justify-center shrink-0"
                      style={{
                        background:
                          i === 0
                            ? "linear-gradient(135deg,#00e0f0,#a78bfa)"
                            : "rgba(255,255,255,0.06)",
                        color:
                          i === 0
                            ? "#0a0a0c"
                            : "rgba(250,250,250,0.5)",
                      }}
                    >
                      {i + 1}
                    </span>
                    <span className="text-sm font-semibold truncate">
                      {c.title}
                    </span>
                  </div>
                  <div className="text-[11px] text-white/35 leading-relaxed line-clamp-2 ml-7">
                    {c.body}
                  </div>

                  {/* Selected prompt indicator */}
                  <div className="flex gap-1 mt-1.5 ml-7">
                    {["A", "B", "C"].map((l, pi) => {
                      const colors = ["0,224,240", "167,139,250", "240,160,64"];
                      const textColors = ["#00e0f0", "#a78bfa", "#f0a040"];
                      const isSelected = (selectedPrompts[i] ?? 0) === pi;
                      return (
                        <span
                          key={l}
                          className="w-[18px] h-[18px] rounded text-[9px] font-bold flex items-center justify-center"
                          style={{
                            background: isSelected
                              ? `rgba(${colors[pi]},0.2)`
                              : "rgba(255,255,255,0.04)",
                            color: isSelected
                              ? textColors[pi]
                              : "rgba(250,250,250,0.2)",
                          }}
                        >
                          {l}
                        </span>
                      );
                    })}
                  </div>

                  <div className="flex gap-1.5 mt-1.5 ml-7">
                    <button
                      className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-cf-cyan/10 text-cf-cyan"
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingIdx(i);
                        setEditJSON(
                          JSON.stringify(
                            {
                              title: c.title,
                              highlight: c.highlight,
                              body: c.body,
                              category: c.category,
                              bubble: c.bubble,
                              footer: c.footer,
                            },
                            null,
                            2
                          )
                        );
                      }}
                    >
                      편집
                    </button>
                  </div>
                </div>
              ))}

              {/* Bulk Export */}
              <div className="flex flex-col gap-2 mt-4">
                <button
                  className="w-full py-2.5 rounded-lg text-xs font-medium bg-cf-cyan/10 text-cf-cyan"
                  onClick={() => {
                    const all = cards
                      .map((c, i) => {
                        const pi = selectedPrompts[i] ?? 0;
                        const p = c.imagePrompts?.[pi];
                        return `[Card ${i + 1} — ${p?.direction || "직관형"}]\n${p?.prompt || "N/A"}`;
                      })
                      .join("\n\n");
                    doCopy(all, "sel-prompts");
                  }}
                >
                  {copiedText === "sel-prompts"
                    ? "✓ 복사됨"
                    : "📋 선택된 프롬프트 전체 복사"}
                </button>
                <button
                  className="w-full py-2.5 rounded-lg text-xs font-medium border border-white/8 text-white/50"
                  onClick={() => {
                    const all = cards
                      .map((c, i) => {
                        const lines = [
                          `[${i + 1}/${cards.length}]`,
                          `제목: ${c.title}`,
                        ];
                        if (c.highlight) lines.push(`강조: ${c.highlight}`);
                        lines.push(`본문: ${c.body}`);
                        if (c.category) lines.push(`카테고리: ${c.category}`);
                        if (c.bubble) lines.push(`말풍선: ${c.bubble}`);
                        if (c.footer) lines.push(`유의사항: ${c.footer}`);
                        lines.push("", "프롬프트 옵션:");
                        (c.imagePrompts || []).forEach((p, pi) => {
                          lines.push(
                            `  [${["A", "B", "C"][pi]}] ${p.direction}: ${p.prompt}`
                          );
                        });
                        return lines.join("\n");
                      })
                      .join("\n\n---\n\n");
                    doCopy(all, "all-export");
                  }}
                >
                  {copiedText === "all-export"
                    ? "✓ 복사됨"
                    : "📝 전체 내보내기 (카피+프롬프트)"}
                </button>
              </div>
            </div>
          </div>
        </main>

        {/* Edit Modal */}
        {editingIdx !== null && (
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-[200]"
            onClick={() => setEditingIdx(null)}
          >
            <div
              className="bg-[#18181b] rounded-2xl p-6 w-[90%] max-w-md border border-white/8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-[11px] font-bold text-white/30 uppercase tracking-widest mb-3">
                카드 {editingIdx + 1} 편집
              </div>
              <textarea
                className="w-full px-3 py-3 rounded-lg border border-white/7 bg-white/[0.03] text-xs text-white min-h-[200px] resize-y font-mono leading-relaxed"
                value={editJSON}
                onChange={(e) => setEditJSON(e.target.value)}
              />
              <div className="flex gap-2 mt-3 justify-end">
                <GhostBtn onClick={() => setEditingIdx(null)}>취소</GhostBtn>
                <button
                  onClick={saveEdit}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-cf-cyan/10 text-cf-cyan"
                >
                  저장
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return null;
}
