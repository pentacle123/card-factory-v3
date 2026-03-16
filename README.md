# Card Factory v3 — SNS 카드뉴스 자동화 플랫폼

이벤트 & 뉴스레터 → AI 카드뉴스 자동 변환  
KB증권 비주얼 아이덴티티 반영 나노바나나 프롬프트 3옵션 자동 생성

## 프로젝트 구조

```
card-factory/
├── app/
│   ├── api/generate/route.js   # Claude API 서버사이드 라우트
│   ├── globals.css              # 글로벌 스타일
│   ├── layout.js                # 앱 레이아웃
│   └── page.js                  # 메인 페이지 (Home/Create/Result)
├── components/
│   ├── CardPreview.jsx          # KB 스타일 카드 프리뷰
│   └── PromptOption.jsx         # 프롬프트 A/B/C 옵션 컴포넌트
├── lib/
│   ├── clipboard.js             # 클립보드 유틸리티 (fallback 포함)
│   ├── kb-design-system.js      # KB 비주얼 DNA, 커버 아이디어, 톤
│   └── prompt-builder.js        # Claude API 시스템 프롬프트 빌더
└── public/
```

## 로컬 개발

```bash
# 1. 의존성 설치
npm install

# 2. 환경변수 설정
cp .env.example .env.local
# .env.local 에 ANTHROPIC_API_KEY 입력

# 3. 개발 서버 실행
npm run dev
```

## Vercel 배포

```bash
# 1. GitHub 리포 생성 & 푸시
git init
git add .
git commit -m "Card Factory v3"
git remote add origin https://github.com/YOUR_USERNAME/card-factory.git
git push -u origin main

# 2. Vercel 연결
# vercel.com → New Project → GitHub 리포 선택 → Import

# 3. 환경변수 설정 (Vercel 대시보드)
# Settings → Environment Variables → ANTHROPIC_API_KEY 추가
```

## Windows CMD (Claude Code Desktop)

```cmd
cd D:\문서\제안서\2026\AI\AI TEST\card-factory
npm install
npm run dev
```

## 기능

- **DA 이벤트**: URL/텍스트 → 6장 카드뉴스 + 프롬프트 18개
- **뉴스레터**: 텍스트 → 10장 카드뉴스 + 프롬프트 30개
- **커버 스타일**: 4가지 메인 페이지 아이디어 선택
- **프롬프트 3옵션**: 직관형 / 은유형 / 감성형
- **한국어 카피 포함**: 나노바나나에 그대로 넣어서 이미지 생성 가능
- **KB 비주얼 DNA**: 매트 클레이, 골드 강조, 민트 배경 자동 반영
- **카드 편집**: JSON 기반 개별 카드 수정
- **전체 내보내기**: 선택된 프롬프트 일괄 복사

## 고도화 로드맵

- [ ] 브랜드 프리셋 관리 (KB증권 외 다른 클라이언트)
- [ ] 나노바나나 이미지 업로드 → 카드에 배경 적용
- [ ] GEO 최적화 웹 아티클 자동 생성
- [ ] 인스타그램 / 카카오 사이즈별 자동 리사이징
- [ ] 히스토리 관리 (Supabase)
