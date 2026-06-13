import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: '고기집 | 최고의 고기 요리',
  description: '프리미엄 한우와 신선한 재료로 만드는 최고의 고기 요리',
};

export default function Home() {
  return (
    <main>
      {/* 네비게이션 */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">🍖 고기집</h1>
          <div className="space-x-4">
            <Link href="/menu" className="hover:text-red-600">메뉴</Link>
            <Link href="/gallery" className="hover:text-red-600">갤러리</Link>
            <Link href="/reservation" className="hover:text-red-600">예약</Link>
            <Link href="/location" className="hover:text-red-600">위치</Link>
          </div>
        </div>
      </nav>

      {/* 히어로 섹션 */}
      <section className="bg-gradient-to-b from-red-600 to-red-700 text-white py-20 text-center">
        <h2 className="text-5xl font-bold mb-4">프리미엄 한우 전문점</h2>
        <p className="text-xl mb-8">신선한 재료와 정성스러운 맛으로 최고의 경험을 드립니다</p>
        <Link href="/reservation">
          <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100">
            지금 예약하기
          </Button>
        </Link>
      </section>

      {/* 소개 섹션 */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold mb-8 text-center">왜 고기집을 선택해야 할까요?</h3>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl mb-4">🥩</div>
            <h4 className="text-xl font-semibold mb-2">최고급 한우</h4>
            <p className="text-gray-600">
              엄선된 최고급 한우만을 사용하여 최상의 맛을 보장합니다.
            </p>
          </div>

          <div className="text-center">
            <div className="text-4xl mb-4">👨‍🍳</div>
            <h4 className="text-xl font-semibold mb-2">숙련된 셰프</h4>
            <p className="text-gray-600">
              30년 경력의 셰프가 직접 준비하는 프리미엄 요리
            </p>
          </div>

          <div className="text-center">
            <div className="text-4xl mb-4">✨</div>
            <h4 className="text-xl font-semibold mb-2">프리미엄 분위기</h4>
            <p className="text-gray-600">
              특별한 순간을 위한 세련되고 편안한 공간
            </p>
          </div>
        </div>
      </section>

      {/* CTA 섹션 */}
      <section className="bg-gray-100 py-16 text-center">
        <h3 className="text-3xl font-bold mb-4">당신의 특별한 순간을 함께하세요</h3>
        <p className="text-gray-600 mb-8">
          생일, 기념일, 비즈니스 미팅 등 모든 순간에 최고의 경험을 제공합니다.
        </p>
        <Link href="/reservation">
          <Button size="lg" className="bg-red-600 hover:bg-red-700">
            지금 예약하기
          </Button>
        </Link>
      </section>

      {/* 푸터 */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p>&copy; 2024 고기집. All rights reserved.</p>
          <p className="text-gray-400 mt-2">📞 02-1234-5678 | 📧 contact@gogi.kr</p>
        </div>
      </footer>
    </main>
  );
}
