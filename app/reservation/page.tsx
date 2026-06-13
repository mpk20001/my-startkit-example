import ReservationForm from '@/components/ReservationForm';

export const metadata = {
  title: '예약 | 고기집',
  description: '고기집 테이블 예약',
};

export default function ReservationPage() {
  return (
    <main>
      {/* 헤더 */}
      <section className="bg-gradient-to-r from-red-600 to-red-700 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold">예약하기</h1>
          <p className="mt-2 text-red-100">특별한 순간을 함께하기 위해 예약해주세요</p>
        </div>
      </section>

      {/* 예약 폼 */}
      <section className="max-w-2xl mx-auto px-4 py-16">
        <ReservationForm />
      </section>

      {/* 연락처 안내 */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8 text-center">직접 연락하기</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <h3 className="font-semibold mb-2">📞 전화</h3>
              <p className="text-gray-600">02-1234-5678</p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold mb-2">📧 이메일</h3>
              <p className="text-gray-600">contact@gogi.kr</p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold mb-2">⏰ 영업시간</h3>
              <p className="text-gray-600">11:00 ~ 22:00</p>
              <p className="text-gray-600 text-sm">(월요일 휴무)</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
