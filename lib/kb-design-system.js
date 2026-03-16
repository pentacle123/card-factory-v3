// ─── KB증권 Visual Identity System ───
// 6장 카드뉴스 분석 기반 추출

export const KB_VISUAL_DNA = {
  texture: "matte clay-textured, no reflections, no glossy surface, soft plastic feel",
  colors: "warm beige, golden yellow (#e8a800), cream white, pale mint green",
  shape: "chunky rounded shapes, large border-radius, puffy 3D forms",
  angle: "front-facing with slight top-down angle (about 15-20 degrees)",
  shadow: "very soft diffused shadow beneath objects, no hard shadows",
  background: "pale mint-to-cream smooth gradient, no patterns, clean negative space",
  style: "Pixar-inspired soft render, Nintendo-like friendly aesthetic, minimal composition",
  mood: "warm, trustworthy, approachable, premium but not luxury",
  donts: "no metallic shine, no neon colors, no complex scenes, no realistic textures, no dark backgrounds",
};

export const KB_PROMPT_SUFFIX =
  "matte clay texture, no reflections, no glossy surface, chunky rounded shapes, very soft diffused shadow beneath, pale mint-to-cream gradient background, front-facing slight top-down angle, warm pastel color harmony, Pixar-inspired soft render, minimal clean composition, warm beige and golden yellow accent colors, 1080x1080 square format";

export const COVER_IDEAS = {
  event: [
    {
      id: "gift-burst",
      name: "선물 폭발형",
      desc: "선물상자가 열리며 혜택이 쏟아지는 역동적 비주얼",
      visual: "🎁",
      bgStyle: "radial-gradient(ellipse at 50% 120%, #fff9e0 0%, #e8f4f0 50%, #d4eae4 100%)",
    },
    {
      id: "countdown",
      name: "카운트다운형",
      desc: "긴급함을 주는 타이머 + D-day 강조",
      visual: "⏰",
      bgStyle: "linear-gradient(180deg, #fff5e0 0%, #ffe8c0 30%, #e8f4f0 100%)",
    },
    {
      id: "benefit-stack",
      name: "혜택 나열형",
      desc: "3가지 핵심 혜택을 뱃지로 한눈에",
      visual: "✨",
      bgStyle: "linear-gradient(180deg, #e8f4f0 0%, #d4eae4 30%, #e0eee8 100%)",
    },
    {
      id: "question",
      name: "질문 유도형",
      desc: "궁금증을 자극해 스와이프를 유도",
      visual: "🤔",
      bgStyle: "linear-gradient(180deg, #f0f0e8 0%, #e4e8d8 30%, #d8e0d0 100%)",
    },
  ],
  newsletter: [
    {
      id: "magazine",
      name: "매거진형",
      desc: "잡지 표지처럼 세련된 타이포 중심",
      visual: "📰",
      bgStyle: "linear-gradient(180deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
      darkMode: true,
    },
    {
      id: "keyword",
      name: "키워드형",
      desc: "핵심 키워드 3개를 크게 보여주는 구성",
      visual: "🔑",
      bgStyle: "linear-gradient(180deg, #e8f0f4 0%, #d4e0ea 30%, #c8d8e8 100%)",
    },
    {
      id: "chart",
      name: "차트형",
      desc: "주요 지수 움직임 시각화",
      visual: "📊",
      bgStyle: "linear-gradient(180deg, #e8f4f0 0%, #d0e8e0 50%, #c0dcd4 100%)",
    },
    {
      id: "number",
      name: "숫자 강조형",
      desc: "핵심 수치 하나를 임팩트 있게",
      visual: "🚀",
      bgStyle: "linear-gradient(180deg, #f4f0e8 0%, #e8e0d4 30%, #dcd4c8 100%)",
    },
  ],
};

export const TONES = [
  { id: "friendly", label: "친근한", emoji: "😊" },
  { id: "professional", label: "전문적인", emoji: "💼" },
  { id: "witty", label: "위트있는", emoji: "✨" },
  { id: "emotional", label: "감성적인", emoji: "💫" },
];
