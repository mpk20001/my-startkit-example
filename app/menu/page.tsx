export const metadata = {
  title: '메뉴 | 고기집',
  description: '프리미엄 한우 메뉴',
};

// 임시 메뉴 데이터 (Sanity 연동 후 교체)
const menus = [
  {
    category: '프리미엄 한우',
    items: [
      { name: '특선 한우 등심', price: 48000, description: '최고급 한우의 선택 부위' },
      { name: '특선 한우 채끝', price: 42000, description: '부드럽고 고소한 맛' },
      { name: '한우 갈비', price: 45000, description: '풍부한 맛의 프리미엄 갈비' },
    ],
  },
  {
    category: '돼지고기',
    items: [
      { name: '흑돼지 오겹살', price: 28000, description: '부드럽고 맛있는 흑돼지' },
      { name: '국내산 돼지 갈비', price: 25000, description: '신선한 국내산 돼지 갈비' },
    ],
  },
  {
    category: '해산물',
    items: [
      { name: '대왕새우', price: 35000, description: '신선한 대왕새우 구이' },
      { name: '전복', price: 32000, description: '남해산 신선 전복' },
    ],
  },
  {
    category: '사이드 메뉴',
    items: [
      { name: '곡물밥', price: 3000 },
      { name: '된장찌개', price: 5000 },
      { name: '계란말이', price: 4000 },
    ],
  },
];

export default function MenuPage() {
  return (
    <main>
      {/* 헤더 */}
      <section className="bg-gradient-to-r from-red-600 to-red-700 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold">메뉴</h1>
          <p className="mt-2 text-red-100">정성스럽게 준비한 프리미엄 메뉴를 소개합니다</p>
        </div>
      </section>

      {/* 메뉴 섹션 */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        {menus.map((menu) => (
          <div key={menu.category} className="mb-12">
            <h2 className="text-3xl font-bold mb-6 pb-3 border-b-2 border-red-600">
              {menu.category}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {menu.items.map((item) => (
                <div key={item.name} className="p-4 border border-gray-200 rounded-lg hover:shadow-lg transition">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold">{item.name}</h3>
                    <span className="text-red-600 font-bold text-lg">
                      ₩{item.price.toLocaleString()}
                    </span>
                  </div>
                  {item.description && (
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* 주문 안내 */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6 text-center">주문 안내</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold mb-2">🔥 고기 구성</h3>
              <p className="text-gray-600 text-sm">
                모든 고기는 테이블에서 직접 구워드리며, 신선함을 보장합니다.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">📦 최소 주문</h3>
              <p className="text-gray-600 text-sm">
                2인 이상 주문 가능하며, 그룹 예약 시 사전 예약이 필수입니다.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">💳 결제 방법</h3>
              <p className="text-gray-600 text-sm">
                현금, 카드, 간편결제 모두 가능합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-red-600 to-red-700 text-white py-12 text-center">
        <h2 className="text-3xl font-bold mb-4">맛있는 고기를 경험해보세요</h2>
        <a
          href="/reservation"
          className="inline-block bg-white text-red-600 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition"
        >
          예약하기
        </a>
      </section>
    </main>
  );
}
