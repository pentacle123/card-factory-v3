import { NextResponse } from "next/server";
import { readFileSync } from "fs";
import { join } from "path";

// 시스템 환경변수가 빈 문자열로 .env.local을 덮어쓰는 경우 대비
function getApiKey() {
  const envKey = process.env.ANTHROPIC_API_KEY;
  if (envKey) return envKey;

  // .env.local에서 직접 읽기
  try {
    const envPath = join(process.cwd(), ".env.local");
    const envContent = readFileSync(envPath, "utf-8");
    const match = envContent.match(/ANTHROPIC_API_KEY=(.+)/);
    if (match) return match[1].trim();
  } catch {}

  return null;
}

export async function POST(request) {
  try {
    const { content, systemPrompt } = await request.json();

    if (!content || !systemPrompt) {
      return NextResponse.json(
        { error: "content와 systemPrompt가 필요합니다" },
        { status: 400 }
      );
    }

    const apiKey = getApiKey();
    if (!apiKey) {
      return NextResponse.json(
        { error: "ANTHROPIC_API_KEY가 설정되지 않았습니다" },
        { status: 500 }
      );
    }

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 12000,
        system: systemPrompt,
        messages: [{ role: "user", content }],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Anthropic API error:", errorText);
      return NextResponse.json(
        { error: `API 호출 실패: ${response.status}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    const text = data.content?.map((c) => c.text || "").join("") || "";
    const clean = text.replace(/```json|```/g, "").trim();

    try {
      const parsed = JSON.parse(clean);
      if (parsed.cards?.length > 0) {
        return NextResponse.json({ cards: parsed.cards });
      } else {
        return NextResponse.json(
          { error: "카드 데이터 파싱 실패" },
          { status: 500 }
        );
      }
    } catch (parseErr) {
      console.error("JSON parse error:", parseErr);
      console.error("Raw text:", clean.substring(0, 500));
      return NextResponse.json(
        { error: "응답 JSON 파싱 실패" },
        { status: 500 }
      );
    }
  } catch (err) {
    console.error("Server error:", err.message, err.stack);
    return NextResponse.json(
      { error: `서버 오류: ${err.message}` },
      { status: 500 }
    );
  }
}
