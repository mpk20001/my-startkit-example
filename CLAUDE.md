# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

프리미엄 한우 전문점 홈페이지 (고기집). Next.js 15 기반의 풀스택 애플리케이션으로 메뉴, 갤러리, 예약, 위치 정보를 제공합니다.

**주의**: Next.js 15는 16.2.9 버전으로, 과거 버전과 주요 차이가 있습니다. 코드를 작성하기 전에 `node_modules/next/dist/docs/`의 관련 가이드를 읽으세요.

## 기술 스택

| 항목 | 버전/기술 |
|------|----------|
| 프레임워크 | Next.js 16.2.9 (App Router) |
| 언어 | TypeScript 5 |
| UI 라이브러리 | React 19.2.4 |
| 스타일링 | Tailwind CSS 4 |
| UI 컴포넌트 | shadcn/ui, Base UI |
| 폼 | React Hook Form 7 + Zod 4 |
| CMS | Sanity.io (via next-sanity) |
| 데이터베이스 | Supabase (PostgreSQL) |
| 이메일 | Resend |
| 지도 | Kakao Maps API |
| 패키지 관리 | npm (package-lock.json 사용) |

## 자주 사용되는 명령어

```bash
# 개발 서버 시작 (localhost:3000)
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 빌드 결과 실행
npm start

# 린트 검사 (ESLint)
npm run lint
```

## 아키텍처 개요

### 디렉토리 구조

- **app/** - Next.js App Router pages
  - `page.tsx` - 메인 홈페이지 (네비게이션, 히어로 섹션, 소개)
  - `menu/page.tsx` - 메뉴 페이지 (Sanity CMS에서 데이터 fetch)
  - `gallery/page.tsx` - 갤러리 페이지
  - `reservation/page.tsx` - 예약 페이지 (ReservationForm 컴포넌트 포함)
  - `location/page.tsx` - 위치/매장 정보 페이지 (Kakao Maps)
  - `layout.tsx` - 루트 레이아웃 (Geist 폰트 설정)
  - `globals.css` - 전역 스타일

- **components/** - React 컴포넌트
  - `ReservationForm.tsx` - 예약 폼 (클라이언트 컴포넌트, React Hook Form + Zod)
  - `ui/` - shadcn/ui 컴포넌트

- **lib/** - 유틸리티 및 클라이언트 설정
  - `sanity.ts` - Sanity CMS 클라이언트, Menu 타입 정의, getMenu() 쿼리
  - `supabase.ts` - Supabase 클라이언트, Reservation 타입 정의
  - `utils.ts` - cn() 헬퍼 (clsx + tailwind-merge)

- **.claude/** - Claude Code 설정
- **public/** - 정적 파일 (이미지 등)
- **node_modules/** - 의존성 (package-lock.json 기반 설치)

### 페이지별 데이터 흐름

1. **메뉴 페이지** (`app/menu/page.tsx`)
   - Sanity CMS에서 menu 타입 데이터를 GROQ 쿼리로 fetch
   - 카테고리별, 가격별 정렬
   - 서버 컴포넌트에서 데이터 fetch → 클라이언트로 전달

2. **예약 페이지** (`app/reservation/page.tsx`)
   - `ReservationForm` 클라이언트 컴포넌트 사용
   - 폼 검증: React Hook Form + Zod
   - 제출 시 Supabase `reservations` 테이블에 INSERT
   - 선택적으로 Resend API로 확인 이메일 발송

3. **기타 페이지** (갤러리, 위치)
   - 갤러리: 정적 이미지 또는 Sanity에서 fetch
   - 위치: Kakao Maps 임베드, 주소/연락처 정보

### 외부 서비스 통합

#### Sanity.io (메뉴 CMS)
- 프로젝트 설정: `lib/sanity.ts`
- Menu 스키마:
  ```typescript
  _id: string
  name: string (메뉴 이름)
  category: string (한우, 해물 등)
  price: number
  description?: string
  image?: { asset: { url: string } }
  ```
- GROQ 쿼리: `*[_type == "menu"] | order(category asc)`
- 환경변수: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION`

#### Supabase (예약 데이터 저장)
- 프로젝트 설정: `lib/supabase.ts`
- 테이블명: `reservations`
- Reservation 스키마:
  ```typescript
  id: uuid (PK)
  name: text
  email: text
  phone: text
  date: date
  time: time
  guests: integer (1-20)
  message?: text
  created_at: timestamp
  ```
- 환경변수: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`

#### Resend (이메일)
- 환경변수: `RESEND_API_KEY`
- 사용처: `ReservationForm.tsx`의 확인 이메일 발송 (현재 주석 처리)

#### Kakao Maps API
- 환경변수: `NEXT_PUBLIC_KAKAO_MAP_KEY`
- 사용처: `location/page.tsx`

### 폼 검증 패턴

예약 폼 (`ReservationForm.tsx`)의 검증 스키마 예시:
```typescript
const reservationSchema = z.object({
  name: z.string().min(2, '이름을 입력해주세요'),
  email: z.string().email('올바른 이메일을 입력해주세요'),
  phone: z.string().min(10, '전화번호를 입력해주세요'),
  date: z.string().min(1, '날짜를 선택해주세요'),
  time: z.string().min(1, '시간을 선택해주세요'),
  guests: z.number().min(1).max(20, '1~20명 사이로 선택해주세요'),
  message: z.string().optional(),
});
```

## 환경 설정

`.env.local` 파일 템플릿:
```
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
SANITY_API_TOKEN=your_api_token

NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key

RESEND_API_KEY=your_key

NEXT_PUBLIC_KAKAO_MAP_KEY=your_key
```

## 코딩 규칙

- **언어**: 코드 주석, 커밋 메시지, 문서는 한국어
- **변수/함수명**: camelCase, 컴포넌트는 PascalCase (영어)
- **들여쓰기**: 2칸
- **타입**: any 금지, 항상 명시적 타입 사용
- **컴포넌트**: 'use client' 지시문으로 클라이언트 컴포넌트 명시 (ReservationForm 같은 상호작용 컴포넌트)
- **응답형**: Tailwind CSS로 모든 페이지 반응형 필수

## 주의사항

1. **Next.js 16.2.9 차이점** - `node_modules/next/dist/docs/` 참고
   - 레이아웃, 데이터 페칭, 렌더링 패턴이 이전 버전과 다를 수 있음
2. **환경변수**: `NEXT_PUBLIC_` 접두사가 붙으면 클라이언트에서 접근 가능
3. **Sanity CMS**: GROQ 쿼리는 fetch할 때마다 실행되므로, 빈번한 요청 시 캐싱 고려
4. **Supabase**: anon_key는 클라이언트 키이므로, 서버 운영만 가능한 작업은 API 라우트 사용
5. **폼 검증**: Zod 스키마는 프론트엔드에서만 검증하므로, 서버에서도 검증 필수
