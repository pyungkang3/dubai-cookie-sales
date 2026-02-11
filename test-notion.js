const { Client } = require('@notionhq/client');
require('dotenv').config();

const notion = new Client({ auth: process.env.NOTION_API_KEY });
const databaseId = process.env.NOTION_DATABASE_ID;

async function testFinalOrder() {
  console.log('--- Final Test: Notion Order Creation ---');
  try {
    const response = await notion.pages.create({
      parent: { database_id: databaseId },
      properties: {
        '이름': { title: [{ text: { content: '실제 테스트 주문' } }] },
        '연락처': { rich_text: [{ text: { content: '010-9999-8888' } }] },
        '상품명': { select: { name: '클래식 두바이' } },
        '주소': { rich_text: [{ text: { content: '테스트용 배송지입니다.' } }] },
        '메시지': { rich_text: [{ text: { content: '연결 성공을 기원합니다!' } }] },
        '주문일시': { date: { start: new Date().toISOString() } },
      },
    });
    console.log('✅ HUGE SUCCESS! Order created in Notion.');
    console.log('Page ID:', response.id);
  } catch (error) {
    console.error('❌ Still failing:');
    if (error.body) {
      console.error(JSON.parse(error.body));
    } else {
      console.error(error.message);
    }
  }
}

testFinalOrder();
