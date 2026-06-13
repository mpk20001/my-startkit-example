export const metadata = {
  title: '갤러리 | 고기집',
  description: '고기집의 음식과 매장 사진',
};

// 임시 갤러리 데이터 (실제로는 Sanity에서 관리)
const galleryItems = [
  {
    id: 1,
    title: '특선 한우 등심 구이',
    category: '요리',
    image: '🥩',
  },
  {
    id: 2,
    title: '프리미엄 갈비세트',
    category: '요리',
    image: '🔥',
  },
  {
    id: 3,
    title: '매장 내부',
    category: '매장',
    image: '🏢',
  },
  {
    id: 4,
    title: '한우 채끝 구이',
    category: '요리',
    image: '🍖',
  },
  {
    id: 5,
    title: '프리미엄 식사 세트',
    category: '요리',
    image: '🍽️',
  },
  {
    id: 6,
    title: '편안한 테이블석',
    category: '매장',
    image: '🪑',
  },
];

export default function GalleryPage() {
  return (
    <main>
      {/* 헤더 */}
      <section className="bg-gradient-to-r from-red-600 to-red-700 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold">갤러리</h1>
          <p className="mt-2 text-red-100">고기집의 정성스러운 음식과 분위기를 만나보세요</p>
        </div>
      </section>

      {/* 갤러리 */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="bg-gray-100 rounded-lg overflow-hidden hover:shadow-xl transition h-64 flex flex-col items-center justify-center cursor-pointer"
            >
              <div className="text-6xl mb-4">{item.image}</div>
              <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
              <span className="text-sm text-gray-500 mt-2">{item.category}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 설명 섹션 */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">매장 소개</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            고기집은 프리미엄 한우를 사용하여 최고의 맛을 제공합니다.
            넓고 쾌적한 공간에서 가족, 친구, 동료들과 함께 특별한 시간을 보낼 수 있습니다.
          </p>
        </div>
      </section>

      {/* 예약 CTA */}
      <section className="bg-gradient-to-r from-red-600 to-red-700 text-white py-12 text-center">
        <h2 className="text-3xl font-bold mb-4">지금 방문해보세요</h2>
        <p className="mb-6 text-red-100">최고의 경험이 기다리고 있습니다</p>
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
