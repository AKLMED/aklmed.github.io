const fs = require('fs');
const path = require('path');

const UPDATES_MD_PATH = path.join(__dirname, '../docs/updates.md');
const OUTPUT_JSON_PATH = path.join(__dirname, '../src/data/news.json');

function parseUpdates() {
  if (!fs.existsSync(UPDATES_MD_PATH)) {
    console.error(`❌ 找不到文件: ${UPDATES_MD_PATH}`);
    return;
  }

  const content = fs.readFileSync(UPDATES_MD_PATH, 'utf-8');
  const lines = content.split('\n');

  const infos = [];
  let currentVersion = '';
  let currentDate = '';

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    // 1. 匹配版本号标题，例如: ## v0.2.12 (允许前面有空格)
    const versionMatch = line.match(/^##\s+(v[\d.]+)/i);
    if (versionMatch) {
      currentVersion = versionMatch[1];
      currentDate = ''; // 重置日期
      continue;
    }

    // 2. 匹配更新时间，例如: > **更新时间：2026/12/4**
    // 使用更宽松的正则：匹配"更新时间"后面跟着冒号、空格、星号等任意字符，然后捕获日期
    const dateMatch = line.match(/更新时间[：:]\s*[*\s]*([\d/]+)/);
    if (dateMatch && currentVersion) {
      currentDate = dateMatch[1];
      
      // 找到日期后，把这一条版本更新存起来
      infos.push({
        title: currentVersion,
        date: currentDate,
      });

      // 如果已经收集了 2 条，就停止
      if (infos.length >= 2) {
        break;
      }
    }
  }

  // 构造最终数据
  const result = {
    '活动': [{ title: '暂无活动', date: '' }],
    '公告': [{ title: '暂无公告', date: '' }],
    '资讯': infos.length > 0 ? infos : [{ title: '暂无资讯', date: '' }],
  };

  const dir = path.dirname(OUTPUT_JSON_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  fs.writeFileSync(OUTPUT_JSON_PATH, JSON.stringify(result, null, 2), 'utf-8');
  console.log(`✅ news.json 已更新，抓取到 ${infos.length} 个版本更新:`);
  console.log(JSON.stringify(result, null, 2));
}

parseUpdates();