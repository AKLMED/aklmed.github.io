const fs = require('fs');
const path = require('path');

const UPDATES_MD_PATH = path.join(__dirname, '../docs/updates.md');
const OUTPUT_JSON_PATH = path.join(__dirname, '../src/data/news.json');
const TABS_CONFIG_PATH = path.join(__dirname, '../src/data/tabs.json');

function parseUpdates() {
  if (!fs.existsSync(UPDATES_MD_PATH)) {
    console.error(`❌ 找不到文件: ${UPDATES_MD_PATH}`);
    return;
  }

  if (!fs.existsSync(TABS_CONFIG_PATH)) {
    console.error(`❌ 找不到标签配置: ${TABS_CONFIG_PATH}`);
    return;
  }
  const tabsConfig = JSON.parse(fs.readFileSync(TABS_CONFIG_PATH, 'utf-8'));

  let content = fs.readFileSync(UPDATES_MD_PATH, 'utf-8');
  if (content.charCodeAt(0) === 0xFEFF) content = content.slice(1);

  const lines = content.split(/\r?\n/);
  const infos = [];
  let currentVersion = '';
  let currentDate = '';
  let currentAnchor = '';

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    const versionMatch = line.match(/##\s+(v[\d.]+)/i);
    if (versionMatch) {
      currentVersion = versionMatch[1];
      currentAnchor = currentVersion.replace(/\./g, '').toLowerCase();
      currentDate = '';
      continue;
    }

    const dateMatch = line.match(/更新时间[：:]\s*[*\s]*([\d/]+)/);
    if (dateMatch && currentVersion) {
      currentDate = dateMatch[1];
      infos.push({
        title: currentVersion,
        date: currentDate,
        link: `/docs/updates#${currentAnchor}`,
      });
      if (infos.length >= 2) break;
    }
  }

  const result = {};
  tabsConfig.tabs.forEach((tab) => {
    const mapping = tabsConfig.dataMapping[tab];
    if (mapping === 'updates') {
      result[tab] = infos.length > 0 ? infos : [];
    } else {
      result[tab] = [];
    }
  });

  const dir = path.dirname(OUTPUT_JSON_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  fs.writeFileSync(OUTPUT_JSON_PATH, JSON.stringify(result, null, 2), 'utf-8');
  console.log(`✅ news.json 已更新，抓取到 ${infos.length} 个版本更新`);
}

parseUpdates();