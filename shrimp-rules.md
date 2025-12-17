# 프로젝트 개발 규칙

> **이 문서는 AI 에이전트를 위한 프로젝트별 개발 규칙입니다.**
> 일반적인 개발 지식은 포함하지 않으며, 이 프로젝트의 특정 규칙과 제약사항만 정의합니다.

## 프로젝트 개요

### 기술 스택
- **프레임워크**: Next.js 16.0.10 (App Router 전용)
- **React**: 19.2.1
- **TypeScript**: strict 모드 활성화
- **스타일링**: Tailwind CSS 4 + CSS 변수 기반 테마
- **UI 컴포넌트**: shadcn/ui (new-york 스타일)
- **폰트**: Geist Sans, Geist Mono (Google Fonts)
- **아이콘**: lucide-react
- **유틸리티**: clsx, tailwind-merge, class-variance-authority

### 아키텍처
```
app/              # App Router 라우트 (Pages Router 사용 금지)
├── layout.tsx    # 루트 레이아웃 (Geist 폰트, 메타데이터)
├── page.tsx      # 홈 페이지
└── globals.css   # 전역 CSS 변수 및 테마

components/       # 재사용 가능한 컴포넌트 (아직 생성 전)
└── ui/           # shadcn/ui 컴포넌트 전용 (수동 생성 금지)

lib/              # 유틸리티 함수
└── utils.ts      # cn() 함수

public/           # 정적 파일
docs/             # 프로젝트 문서
```

---

## 파일 구조 및 명명 규칙

### 파일 생성 위치

| 파일 타입 | 위치 | 명명 규칙 |
|---------|------|----------|
| 페이지 | `app/[route]/page.tsx` | 소문자, 하이픈 구분 |
| 레이아웃 | `app/[route]/layout.tsx` | 고정 파일명 |
| 공용 컴포넌트 | `components/[Name].tsx` | PascalCase |
| shadcn/ui 컴포넌트 | `components/ui/[name].tsx` | kebab-case (자동 생성) |
| 유틸리티 함수 | `lib/[name].ts` | kebab-case |
| 타입 정의 | 컴포넌트 파일 내 또는 `lib/types.ts` | PascalCase (interface/type) |

### 경로 별칭

**필수 사용**: `@/*` 별칭으로 프로젝트 루트 참조

✅ **DO:**
```tsx
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
```

❌ **DON'T:**
```tsx
import { Button } from "../components/ui/button"  // 상대 경로 금지
import { cn } from "../../lib/utils"              // 상대 경로 금지
```

---

## 컴포넌트 작성 규칙

### 서버 컴포넌트 vs 클라이언트 컴포넌트

**기본값**: 모든 컴포넌트는 서버 컴포넌트

**클라이언트 컴포넌트 조건** (다음 중 하나라도 해당 시 `'use client'` 추가):
- `useState`, `useEffect`, `useContext` 등 React 훅 사용
- 이벤트 핸들러 (`onClick`, `onChange` 등)
- 브라우저 API (`window`, `localStorage` 등)
- `useRouter` (next/navigation)

✅ **DO: 서버 컴포넌트 (기본)**
```tsx
// app/about/page.tsx
export default function AboutPage() {
  return <div>About</div>
}
```

✅ **DO: 클라이언트 컴포넌트**
```tsx
// components/Counter.tsx
'use client'

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}
```

❌ **DON'T: 서버 컴포넌트에서 훅 사용**
```tsx
// app/page.tsx
import { useState } from 'react'  // 오류 발생

export default function Home() {
  const [state, setState] = useState(0)  // 서버 컴포넌트에서 불가능
  return <div>{state}</div>
}
```

### Props 타입 정의

**규칙**: 컴포넌트 파일 내에서 `interface` 정의

✅ **DO:**
```tsx
// components/UserCard.tsx
interface UserCardProps {
  name: string
  email: string
  avatar?: string
}

export default function UserCard({ name, email, avatar }: UserCardProps) {
  return <div>{name}</div>
}
```

---

## 스타일링 규칙

### 우선순위
1. **Tailwind CSS 클래스** (최우선)
2. **CSS 변수** (테마 색상)
3. **globals.css 추가** (최후 수단)

### 조건부 스타일링

**필수**: `cn()` 함수 사용

✅ **DO:**
```tsx
import { cn } from "@/lib/utils"

<div className={cn(
  "base-class",
  isActive && "active-class",
  variant === "primary" && "primary-class"
)} />
```

❌ **DON'T:**
```tsx
<div className={`base-class ${isActive ? 'active-class' : ''}`} />  // cn() 사용 안 함
<div style={{ color: 'red' }} />  // 인라인 스타일 금지
```

### CSS 변수 및 테마

**색상 시스템**: `globals.css`에 정의된 CSS 변수 사용 (oklch 색상 공간)

**다중 파일 조정 필수**: 색상 변경 시 `:root`와 `.dark` 섹션 **모두** 수정

✅ **DO: globals.css 수정**
```css
:root {
  --primary: oklch(0.205 0 0);        /* 라이트 모드 */
}

.dark {
  --primary: oklch(0.922 0 0);        /* 다크 모드 */
}
```

**Tailwind 클래스**: `bg-primary`, `text-foreground`, `border-border` 등 사용

### 다크 모드

**활성화 방법**: `.dark` 클래스 토글 (next-themes 라이브러리 사용 가능)

✅ **DO:**
```tsx
<div className="bg-white dark:bg-black text-black dark:text-white">
  Content
</div>
```

❌ **DON'T:**
```tsx
// @media (prefers-color-scheme: dark) 사용 금지
// CSS 파일에서 직접 다크 모드 정의 금지
```

### 폰트

**시스템**: Geist Sans (본문), Geist Mono (코드)

**CSS 변수**: `--font-geist-sans`, `--font-geist-mono`

**Tailwind 클래스**: `font-sans`, `font-mono`

✅ **DO:**
```tsx
<p className="font-sans">일반 텍스트</p>
<code className="font-mono">코드 블록</code>
```

**수정 금지**: `app/layout.tsx`의 폰트 설정 변경 금지

---

## 라우팅 규칙 (App Router)

### 페이지 생성

**필수 파일**: `page.tsx`

✅ **DO:**
```
app/
├── page.tsx           # / 경로
├── about/
│   └── page.tsx       # /about 경로
└── blog/
    ├── page.tsx       # /blog 경로
    └── [slug]/
        └── page.tsx   # /blog/[slug] 동적 경로
```

❌ **DON'T:**
```
pages/                 # Pages Router 사용 금지
app/about.tsx          # page.tsx 파일명 필수
```

### 레이아웃

**공유 레이아웃**: 각 라우트에 `layout.tsx` 생성 가능

✅ **DO:**
```tsx
// app/dashboard/layout.tsx
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div>
      <nav>Dashboard Nav</nav>
      {children}
    </div>
  )
}
```

### 메타데이터

**정의 위치**: 각 `page.tsx` 또는 `layout.tsx`에서 `export const metadata`

✅ **DO:**
```tsx
// app/about/page.tsx
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About",
  description: "About page",
}

export default function AboutPage() {
  return <div>About</div>
}
```

---

## 이미지 최적화

### 필수 사용: `next/image`

**금지**: HTML `<img>` 태그 사용 금지

✅ **DO:**
```tsx
import Image from "next/image"

<Image
  src="/logo.png"
  alt="Logo"
  width={100}
  height={100}
  priority  // LCP 이미지인 경우
/>
```

❌ **DON'T:**
```tsx
<img src="/logo.png" alt="Logo" />  // HTML img 태그 금지
```

### public 폴더 경로

**경로 형식**: `/filename.ext` (절대 경로)

✅ **DO:**
```tsx
<Image src="/next.svg" alt="Next.js" width={100} height={20} />
```

❌ **DON'T:**
```tsx
<Image src="public/next.svg" ... />    // 잘못된 경로
<Image src="../public/next.svg" ... />  // 상대 경로 금지
```

---

## shadcn/ui 컴포넌트

### 추가 방법

**명령어**: `npx shadcn@latest add [컴포넌트명]`

✅ **DO:**
```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add input
```

❌ **DON'T:**
```tsx
// components/ui/ 디렉토리에 수동으로 파일 생성 금지
// components.json 설정 수정 금지
```

### 스타일

**고정 스타일**: new-york (변경 금지)

**커스터마이징**: 생성된 컴포넌트 파일 직접 수정 가능

---

## TypeScript 규칙

### strict 모드

**활성화 상태**: `tsconfig.json`에서 `"strict": true`

**필수 준수**:
- 모든 타입 명시적 정의
- `any` 타입 사용 금지 (불가피한 경우만 허용)
- null/undefined 체크 필수

### 타입 Import

**타입만 import**: `import type` 사용

✅ **DO:**
```tsx
import type { Metadata } from "next"
import type { ReactNode } from "react"
```

### 공용 타입

**위치**: `lib/types.ts` (필요 시 생성)

✅ **DO:**
```tsx
// lib/types.ts
export interface User {
  id: string
  name: string
  email: string
}

// components/UserCard.tsx
import type { User } from "@/lib/types"
```

---

## 다중 파일 조정 규칙

### globals.css 색상 변경

**필수**: `:root`와 `.dark` 섹션 **모두** 수정

✅ **DO:**
```css
/* globals.css */
:root {
  --primary: oklch(0.205 0 0);  /* 라이트 모드 변경 */
}

.dark {
  --primary: oklch(0.922 0 0);  /* 다크 모드도 함께 변경 */
}
```

### 새 라우트 추가

**필수 파일**:
1. `app/[route]/page.tsx` 생성
2. 필요 시 `app/[route]/layout.tsx` 생성
3. 메타데이터는 각 `page.tsx`에서 정의

### 새 유틸리티 함수

**추가 위치**: `lib/[name].ts`

✅ **DO:**
```tsx
// lib/format.ts
export function formatDate(date: Date): string {
  return date.toLocaleDateString('ko-KR')
}

// 사용
import { formatDate } from "@/lib/format"
```

---

## 언어 및 커밋 규칙

### 코드 작성

- **코드 주석**: 한국어
- **변수/함수명**: 영어 (camelCase, PascalCase)
- **커밋 메시지**: 한국어

✅ **DO:**
```tsx
// 사용자 정보를 가져오는 함수
function getUserInfo(userId: string) {
  // 데이터베이스에서 조회
  return db.users.findById(userId)
}
```

❌ **DON'T:**
```tsx
// Get user information (영어 주석 금지)
function 사용자정보가져오기(userId: string) {  // 한글 함수명 금지
  return db.users.findById(userId)
}
```

### Git 커밋

**형식**: 한국어, 명령형

✅ **DO:**
```bash
git commit -m "사용자 프로필 페이지 추가"
git commit -m "로그인 버그 수정"
```

❌ **DON'T:**
```bash
git commit -m "Add user profile page"  # 영어 금지
git commit -m "사용자 프로필 페이지를 추가했습니다"  # 과거형 금지
```

---

## 금지 사항

### 절대 금지

❌ **Pages Router 사용**
```
pages/              # 이 디렉토리 생성 금지
pages/index.tsx     # Pages Router 파일 금지
```

❌ **인라인 스타일**
```tsx
<div style={{ color: 'red' }} />  # style 속성 사용 금지
```

❌ **HTML img 태그**
```tsx
<img src="/logo.png" />  # next/image 사용 필수
```

❌ **상대 경로 import**
```tsx
import { Button } from "../components/ui/button"  # @/* 별칭 사용 필수
```

❌ **components/ui/ 수동 생성**
```tsx
// components/ui/my-button.tsx 직접 생성 금지
// npx shadcn@latest add 명령 사용 필수
```

❌ **any 타입 남용**
```tsx
function handleData(data: any) {  // 가능한 한 구체적 타입 정의
  // ...
}
```

### 설정 파일 수정 금지

- `components.json` (shadcn/ui 설정)
- `app/layout.tsx`의 폰트 설정
- `tsconfig.json`의 경로 별칭 (`@/*`)

---

## AI 의사결정 기준

### 컴포넌트 타입 선택

```
상태/이벤트 필요?
├─ 예 → 'use client' 추가 (클라이언트 컴포넌트)
└─ 아니오 → 서버 컴포넌트 (기본)
```

### 스타일링 방법

```
스타일 적용 순서:
1. Tailwind 클래스 있나? → 사용
2. CSS 변수로 가능? → bg-primary 같은 클래스 사용
3. 둘 다 안 됨 → globals.css에 새 CSS 변수 추가
```

### 파일 생성 위치

```
생성할 파일 타입?
├─ 페이지 → app/[route]/page.tsx
├─ 공용 컴포넌트 → components/[Name].tsx
├─ UI 컴포넌트 → npx shadcn@latest add [name]
└─ 유틸리티 → lib/[name].ts
```

### 이미지 처리

```
이미지 사용?
├─ 예 → next/image 사용
├─ public 폴더 → src="/filename.ext"
└─ width, height, alt 필수 지정
```

---

## 참조 문서

- **프로젝트 가이드**: `CLAUDE.md`
- **Next.js 상세 가이드**: `docs/nextjs.md`
- **기술 스택 정보**: `README.md`
