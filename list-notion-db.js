const { Client } = require('@notionhq/client');
const fs = require('fs');
require('dotenv').config();

const notion = new Client({ auth: process.env.NOTION_API_KEY });

async function listAllToFile() {
  console.log('Searching...');
  try {
    const response = await notion.search({});
    const output = {
      count: response.results.length,
      results: response.results.map(obj => ({
        object: obj.object,
        id: obj.id,
        title: obj.object === 'database' 
          ? (obj.title[0]?.plain_text || 'Untitled DB')
          : (obj.properties?.title?.title[0]?.plain_text || 'Untitled Page')
      }))
    };
    fs.writeFileSync('notion-search-results.json', JSON.stringify(output, null, 2));
    console.log('✅ Done. Results written to notion-search-results.json');
  } catch (error) {
    fs.writeFileSync('notion-search-results.json', JSON.stringify({ error: error.message }, null, 2));
    console.error('❌ Error:', error.message);
  }
}

listAllToFile();
