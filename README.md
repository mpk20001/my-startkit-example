# 고기집 홈페이지

프리미엄 한우 전문점 홈페이지 (Next.js 15 + TypeScript + Tailwind CSS)

## 🚀 프로젝트 시작

### 1. 개발 서버 실행

```bash
npm run dev
```

`http://localhost:3000`에서 홈페이지를 확인할 수 있습니다.

### 2. 환경 변수 설정

`.env.local` 파일에 다음 값들을 추가하세요:

```
# Sanity.io
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
SANITY_API_TOKEN=your_api_token

# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key

# Resend
RESEND_API_KEY=your_key

# Kakao Maps
NEXT_PUBLIC_KAKAO_MAP_KEY=your_key
```

---

## 🔗 외부 서비스 연동 가이드

### Sanity.io (메뉴 CMS)

1. [Sanity 계정 생성](https://www.sanity.io/)
2. 프로젝트 생성
3. 프로젝트 ID와 API 토큰 복사
4. `.env.local`에 추가

메뉴 데이터 구조:

```
Menu {
  _id: string
  name: string (메뉴 이름)
  category: string (카테고리)
  price: number (가격)
  description: string (설명)
  image: Image (이미지)
}
```

### Supabase (예약 데이터 저장)

1. [Supabase 계정 생성](https://supabase.com/)
2. 새 프로젝트 생성
3. SQL Editor에서 다음 테이블 생성:

```sql
CREATE TABLE reservations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  date DATE NOT NULL,
  time TIME NOT NULL,
  guests INTEGER NOT NULL,
  message TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Resend (이메일 발송)

1. [Resend 계정 생성](https://resend.com/)
2. API 키 발급
3. `.env.local`에 `RESEND_API_KEY` 추가

### Kakao Maps (위치 표시)

1. [Kakao Developers 등록](https://developers.kakao.com/)
2. 애플리케이션 생성
3. JavaScript 키 복사
4. `.env.local`에 추가

---

## 📁 프로젝트 구조

```
my-startkit-example/
├── app/                          # Next.js App Router
│   ├── page.tsx                  # 메인 홈페이지
│   ├── menu/page.tsx             # 메뉴 페이지
│   ├── gallery/page.tsx          # 갤러리 페이지
│   ├── reservation/page.tsx      # 예약 페이지
│   ├── location/page.tsx         # 위치 페이지
│   └── globals.css               # 전역 스타일
├── components/
│   ├── ReservationForm.tsx       # 예약 폼 컴포넌트
│   └── ui/                       # shadcn/ui 컴포넌트
├── lib/
│   ├── supabase.ts               # Supabase 클라이언트
│   ├── sanity.ts                 # Sanity CMS 클라이언트
│   └── utils.ts                  # 유틸리티 함수
├── .env.local                    # 환경 변수
└── package.json
```

---

## 🛠️ 사용 기술

| 항목 | 기술 |
|------|------|
| 프레임워크 | Next.js 15 |
| 언어 | TypeScript |
| 스타일링 | Tailwind CSS + shadcn/ui |
| 폼 | React Hook Form + Zod |
| CMS | Sanity.io |
| 데이터베이스 | Supabase (PostgreSQL) |
| 이메일 | Resend |
| 지도 | Kakao Maps API |
| 배포 | Vercel |

---

## 📋 다음 단계

1. ✅ 프로젝트 초기화 완료
2. ⬜ Sanity.io에서 메뉴 데이터 추가
3. ⬜ Supabase 테이블 생성 및 권한 설정
4. ⬜ Resend로 이메일 템플릿 작성
5. ⬜ Kakao Maps API 키 설정
6. ⬜ 로컬에서 `npm run dev`로 테스트
7. ⬜ Vercel에 배포

---

## 🎨 커스터마이징

- **색상 변경**: `globals.css` 및 각 페이지의 Tailwind 클래스 수정
- **메뉴 데이터**: Sanity.io 스튜디오에서 직접 관리
- **예약 폼**: `components/ReservationForm.tsx` 수정
- **매장 정보**: 각 페이지의 하드코딩된 값 교체

---

## 📞 지원

질문이나 문제가 있으면 다음을 확인하세요:

- [Next.js 문서](https://nextjs.org/docs)
- [Tailwind CSS 문서](https://tailwindcss.com/docs)
- [Sanity.io 문서](https://www.sanity.io/docs)
- [Supabase 문서](https://supabase.com/docs)

---

**Happy Coding! 🍖**
