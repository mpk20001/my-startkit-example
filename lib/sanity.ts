import { createClient } from 'next-sanity';

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01',
  useCdn: true,
});

// 메뉴 아이템 타입 정의
export interface MenuItem {
  _id: string;
  name: string;
  description?: string;
  price: number;
  category: string;
  image?: {
    asset: {
      url: string;
    };
  };
}

// 메뉴 쿼리
export async function getMenu() {
  return client.fetch(
    `*[_type == "menu"] | order(category asc) {
      _id,
      name,
      description,
      price,
      category,
      image {
        asset -> {
          url
        }
      }
    }`
  );
}
