const { Client } = require('@notionhq/client');
const fs = require('fs');
require('dotenv').config();

const notion = new Client({ auth: process.env.NOTION_API_KEY });
const pageId = '30304612-dc38-80f7-b3e6-e8ef7b51bcb3';

async function findDatabaseInPage() {
  console.log(`Checking blocks for page: ${pageId}`);
  try {
    const response = await notion.blocks.children.list({ block_id: pageId });
    const databases = response.results.filter(block => block.type === 'child_database');
    
    const output = {
      pageId: pageId,
      foundDatabases: databases.map(db => ({
        id: db.id,
        title: db.child_database.title
      }))
    };
    
    fs.writeFileSync('notion-blocks-results.json', JSON.stringify(output, null, 2));
    console.log('✅ Done. Check notion-blocks-results.json');
  } catch (error) {
    console.error('❌ Error:', error.message);
    fs.writeFileSync('notion-blocks-results.json', JSON.stringify({ error: error.message }, null, 2));
  }
}

findDatabaseInPage();
