# TDEE 계산기 (TDEE Calculator)

[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)](https://tailwindcss.com/)

BMR, TDEE, BMI, 이상 체중, 매크로 영양소를 계산하는 건강 지표 계산기 웹 애플리케이션입니다.

## ✨ 주요 기능

- **🔥 BMR (기초대사량) 계산**: Mifflin-St Jeor 공식 기반 정확한 계산
- **⚡ TDEE (총 에너지 소비량) 계산**: 활동량 계수를 적용한 일일 칼로리 소비량
- **📊 BMI (체질량 지수) 계산**: 저체중/정상/과체중/비만 분류
- **🎯 이상 체중 범위**: BMI 18.5-24.9 기준 건강한 체중 범위 제시
- **🍎 매크로 영양소 권장량**: 단백질/지방/탄수화물 일일 권장 섭취량
- **📱 반응형 디자인**: 모바일, 태블릿, 데스크톱 모든 디바이스 지원
- **🌓 다크 모드**: 시스템 설정에 따른 자동 테마 전환

## 🛠️ 기술 스택

- **프레임워크**: [Next.js 16](https://nextjs.org/) (App Router)
- **UI 라이브러리**: [React 19](https://react.dev/)
- **언어**: [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **스타일링**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI 컴포넌트**: [shadcn/ui](https://ui.shadcn.com/) (new-york 스타일)
- **아이콘**: [lucide-react](https://lucide.dev/)
- **폰트**: Geist Sans, Geist Mono

## 🚀 시작하기

### 사전 요구사항

- Node.js 18.17 이상
- npm 또는 yarn

### 설치

```bash
# 저장소 클론
git clone https://github.com/osh1993/nextjs-tdee-calculator.git
cd nextjs-tdee-calculator

# 의존성 설치
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 결과를 확인하세요.

### 프로덕션 빌드

```bash
npm run build
npm run start
```

## 📖 사용 방법

1. **기본 정보 입력**
   - 성별 선택 (남성/여성)
   - 나이 (15-100세)
   - 체중 (30-300kg)
   - 키 (130-250cm)
   - 활동량 선택 (비활동적 ~ 매우 높은 활동)
   - 체지방률 (선택사항, 3-60%)

2. **계산하기 버튼 클릭**

3. **결과 확인**
   - BMR: 하루 기본 에너지 소비량
   - TDEE: 활동량 포함 총 에너지 소비량
   - BMI: 체질량 지수 및 분류
   - 이상 체중 범위
   - 매크로 영양소 권장량 (단백질/지방/탄수화물)

## 🧮 계산 공식

### BMR (기초대사량) - Mifflin-St Jeor 공식

```
남성: BMR = 10 × 체중(kg) + 6.25 × 키(cm) - 5 × 나이 + 5
여성: BMR = 10 × 체중(kg) + 6.25 × 키(cm) - 5 × 나이 - 161
```

### TDEE (총 에너지 소비량)

```
TDEE = BMR × 활동량 계수

활동량 계수:
- 비활동적 (거의 운동 안 함): 1.2
- 가벼운 활동 (주 1-3일): 1.375
- 보통 활동 (주 3-5일): 1.55
- 높은 활동 (주 6-7일): 1.725
- 매우 높은 활동 (하루 2회 운동): 1.9
```

### BMI (체질량 지수)

```
BMI = 체중(kg) / (키(m))²

분류:
- 저체중: < 18.5
- 정상: 18.5 - 24.9
- 과체중: 25 - 29.9
- 비만: ≥ 30
```

### 매크로 영양소

```
단백질: 체중(kg) × 2g
지방: TDEE × 25% ÷ 9 kcal/g
탄수화물: (TDEE - 단백질 칼로리 - 지방 칼로리) ÷ 4 kcal/g
```

## 📁 프로젝트 구조

```
├── app/
│   ├── layout.tsx              # 루트 레이아웃
│   ├── page.tsx                # 홈 페이지 (TDEE 계산기)
│   └── globals.css             # 전역 스타일
├── components/
│   ├── TdeeCalculator.tsx      # 메인 계산기 컴포넌트
│   ├── TdeeForm.tsx            # 입력 폼 컴포넌트
│   ├── TdeeResults.tsx         # 결과 표시 컴포넌트
│   └── ui/                     # shadcn/ui 컴포넌트
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── label.tsx
│       └── select.tsx
├── lib/
│   ├── tdee-calculator.ts      # 계산 로직
│   ├── types.ts                # TypeScript 타입 정의
│   └── utils.ts                # 유틸리티 함수
└── docs/
    └── nextjs.md               # Next.js 가이드
```

## 🎨 UI 컴포넌트 추가

shadcn/ui 컴포넌트를 추가하려면:

```bash
npx shadcn@latest add [컴포넌트명]
```

예시:
```bash
npx shadcn@latest add button
npx shadcn@latest add card
```

## 🔧 개발

### 린트 검사

```bash
npm run lint
```

### 타입 체크

```bash
npx tsc --noEmit
```

### 코드 스타일

- **컴포넌트**: 서버 컴포넌트 기본, 클라이언트 컴포넌트는 `'use client'` 명시
- **스타일링**: Tailwind CSS 우선, CSS 변수 활용
- **타입**: TypeScript strict 모드, 명시적 타입 정의
- **경로**: `@/*` 별칭 사용

## 📦 배포

### Vercel (권장)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/osh1993/nextjs-tdee-calculator)

### 기타 플랫폼

- [Netlify](https://www.netlify.com/)
- [Railway](https://railway.app/)
- [Render](https://render.com/)

## 🤝 기여

기여는 언제나 환영합니다!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스를 따릅니다.

## 📚 참고 문서

- [Next.js 공식 문서](https://nextjs.org/docs)
- [React 공식 문서](https://react.dev/)
- [Tailwind CSS 문서](https://tailwindcss.com/docs)
- [shadcn/ui 문서](https://ui.shadcn.com)
- [Mifflin-St Jeor 공식](https://en.wikipedia.org/wiki/Basal_metabolic_rate)

---

🤖 Generated with [Claude Code](https://claude.com/claude-code)
