import { Client } from '@notionhq/client';

export const getProducts = async (): Promise<any[]> => {
  const apiKey = process.env.NOTION_API_KEY || process.env.NOTION_TOKEN;
  const databaseId = process.env.NOTION_DATABASE_ID;

  if (!apiKey || !databaseId) {
    console.error("❌ Notion Config Missing");
    return [];
  }

  const notion = new Client({ auth: apiKey });
  let resolvedDatabaseId = databaseId.replace(/-/g, '');

  try {
    // Check if it's a database or page
    try {
      await notion.databases.retrieve({ database_id: resolvedDatabaseId });
    } catch (e) {
      console.log(`⚠️ Falling back to search for database inside page ${resolvedDatabaseId}`);
      const children = await notion.blocks.children.list({ block_id: resolvedDatabaseId });
      const childDb = children.results.find((b: any) => b.type === 'child_database');
      if (childDb) {
        resolvedDatabaseId = childDb.id;
        console.log(`✅ Found child database: ${resolvedDatabaseId}`);
      } else {
        console.error("❌ No database found inside the provided page.");
        return [];
      }
    }

    // Use request instead of databases.query for maximum compatibility
    const response = await notion.request({
      path: `databases/${resolvedDatabaseId}/query`,
      method: "POST" as any
    }) as any;

    if (response.results.length === 0) {
      console.log("⚠️ Notion database is empty. Showing default premium collection.");
      return getDefaultProducts();
    }

    return (response.results as any[]).map((page: any) => {
      const props = page.properties;
      const name = props['상품명']?.title?.[0]?.plain_text || 
                   props['이름']?.title?.[0]?.plain_text || 
                   'Premium Dubai Cookie';
      return {
        id: page.id,
        name: name,
        price: props['가격']?.number || 12000,
        description: props['설명']?.rich_text?.[0]?.plain_text || 
                     'The ultimate luxury cookie experience with handcrafted pistachio and kunafa.',
        // Map image based on name if URL is missing
        image: props['이미지']?.url || `/${name}.png`,
      };
    });
  } catch (error) {
    console.error("❌ Notion Fetch Error:", error);
    return getDefaultProducts();
  }
};

const getDefaultProducts = () => [
  {
    id: 'default-1',
    name: '화이트 솔티 두바이',
    price: 15000,
    description: '단짠의 조화가 일품인 화이트 솔티드 초콜릿과 피스타치오의 만남',
    image: '/화이트 솔티 두바이.png'
  },
  {
    id: 'default-2',
    name: '다크 초코 크런치 두바이',
    price: 16000,
    description: '진한 다크 초코 속에 숨겨진 바삭한 카다이프의 환상적인 식감',
    image: '/다크 초코 크런치 두바이.png'
  },
  {
    id: 'default-3',
    name: '오리지널 피스타치오 두바이',
    price: 15500,
    description: '두바이 현지의 맛을 그대로 재현한 시그니처 피스타치오 쿠키',
    image: '/오리지널 피스타치오 두바이.png'
  },
  {
    id: 'default-4',
    name: '클래식 두바이',
    price: 14000,
    description: '호불호 없는 정통 방식 그대로의 클래식 두바이 카다이프 쿠키',
    image: '/클래식 두바이.png'
  },
  {
    id: 'default-5',
    name: '다크 초코 두바이',
    price: 14500,
    description: '깊은 풍미의 다크 초콜릿으로 휘감은 고품격 디저트',
    image: '/다크 초코 두바이.png'
  }
];
