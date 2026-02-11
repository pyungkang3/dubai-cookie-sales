import { Client } from '@notionhq/client';
import { NextResponse } from 'next/server';

const notion = new Client({ auth: process.env.NOTION_API_KEY });
const databaseId = process.env.NOTION_DATABASE_ID;

export async function POST(request: Request) {
  try {
    const { name, phone, product, address, message } = await request.json();

    if (!databaseId) {
      throw new Error('NOTION_DATABASE_ID is not defined');
    }

    let resolvedDatabaseId = databaseId.replace(/-/g, '');
    
    // Validate if it's a database, if not try to find one inside it
    try {
      await notion.databases.retrieve({ database_id: resolvedDatabaseId });
    } catch (e) {
      const children = await notion.blocks.children.list({ block_id: resolvedDatabaseId });
      const childDb = children.results.find((b: any) => b.type === 'child_database');
      if (childDb) {
        resolvedDatabaseId = childDb.id;
      } else {
        throw new Error('Could not find a valid database for orders');
      }
    }

    const response = await notion.pages.create({
      parent: { database_id: resolvedDatabaseId },
      properties: {
        '이름': {
          title: [
            {
              text: {
                content: name,
              },
            },
          ],
        },
        '연락처': {
          rich_text: [
            {
              text: {
                content: phone,
              },
            },
          ],
        },
        '상품명': {
          select: {
            name: product,
          },
        },
        '주소': {
          rich_text: [
            {
              text: {
                content: address,
              },
            },
          ],
        },
        '메시지': {
          rich_text: [
            {
              text: {
                content: message || '-',
              },
            },
          ],
        },
        '주문일시': {
          date: {
            start: new Date().toISOString(),
          },
        },
      },
    });

    return NextResponse.json({ success: true, pageId: response.id });
  } catch (error: any) {
    console.error('Notion API Error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
