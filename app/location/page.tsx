import Script from 'next/script';

export const metadata = {
  title: '위치 | 고기집',
  description: '고기집 위치 및 연락처',
};

export default function LocationPage() {
  return (
    <main>
      {/* 헤더 */}
      <section className="bg-gradient-to-r from-red-600 to-red-700 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold">위치</h1>
          <p className="mt-2 text-red-100">저희를 찾아오세요</p>
        </div>
      </section>

      {/* 지도 & 정보 */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          {/* 지도 자리 (Kakao Maps API 연동 후 구현) */}
          <div className="bg-gray-100 rounded-lg overflow-hidden h-96 flex items-center justify-center">
            <div id="map" style={{ width: '100%', height: '100%' }}></div>
          </div>

          {/* 정보 */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-4">고기집</h2>
              <p className="text-gray-600">프리미엄 한우 전문점</p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">📍 주소</h3>
              <p className="text-gray-600">
                서울시 강남구 테헤란로 123, 3층<br />
                (대략적인 예시 주소입니다)
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">📞 연락처</h3>
              <p className="text-gray-600">02-1234-5678</p>
              <p className="text-gray-600">📧 contact@gogi.kr</p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">⏰ 영업시간</h3>
              <p className="text-gray-600">
                평일: 11:00 ~ 22:00<br />
                주말: 11:00 ~ 23:00<br />
                <span className="text-red-600 font-semibold">월요일 휴무</span>
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">🚗 주차</h3>
              <p className="text-gray-600">
                건물 지하 주차장 완비<br />
                (2시간 무료 주차)
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">🚇 대중교통</h3>
              <p className="text-gray-600">
                강남역 4번 출구에서 도보 5분<br />
                신논현역 1번 출구에서 도보 8분
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 예약 CTA */}
      <section className="bg-gray-50 py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">지금 예약하고 방문해보세요</h2>
        <a
          href="/reservation"
          className="inline-block bg-red-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-red-700 transition"
        >
          예약하기
        </a>
      </section>

      {/* Kakao Maps 스크립트 (환경 변수 설정 후 활성화) */}
      <Script
        src={`//dapi.kakao.com/v2/maps/sdk.js?appkey=${process.env.NEXT_PUBLIC_KAKAO_MAP_KEY}`}
        strategy="afterInteractive"
        onLoad={() => {
          if (typeof window !== 'undefined' && window.kakao) {
            const container = document.getElementById('map');
            if (container) {
              const options = {
                center: new window.kakao.maps.LatLng(37.4979, 127.0276),
                level: 3,
              };
              const map = new window.kakao.maps.Map(container, options);

              // 마커 추가
              const markerPosition = new window.kakao.maps.LatLng(37.4979, 127.0276);
              const marker = new window.kakao.maps.Marker({
                position: markerPosition,
              });
              marker.setMap(map);
            }
          }
        }}
      />
    </main>
  );
}
