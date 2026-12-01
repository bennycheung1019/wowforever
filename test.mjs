import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const context = { window: {} };
for (const file of ['data.js','item-details.js','sets.js','solo-data.js','acquisition.js','rankings.js']) {
  vm.runInNewContext(readFileSync(new URL(file, import.meta.url), 'utf8'), context);
}
const { gear, tokens, comparisonGear, soloGear, dungeons, sources } = context.window.WOW_DATA;
assert.equal(new Set(gear.map(item => item.id)).size, gear.length, '裝備 ID 重複');
assert.equal(new Set(tokens.map(item => item.id)).size, tokens.length, '代幣 ID 重複');
for (const item of gear) {
  assert.ok(item.name && item.source && item.slot, `裝備資料不完整：${item.id}`);
  assert.ok(dungeons.some(d => d.id === item.dungeon), `副本未定義：${item.id}`);
  assert.ok(sources[item.ref], `缺少來源連結：${item.id}`);
  assert.ok(['high','medium','set'].includes(item.priority), `優先度不正確：${item.id}`);
}
for (const item of tokens) assert.ok(Number.isSafeInteger(item.price) && item.price > 0 && sources[item.ref], `代幣資料不正確：${item.id}`);
assert.equal(gear.find(item => item.id === 'devout-skirt').dungeon, 'strath');
assert.match(gear.find(item => item.id === 'bleak-howler').source, /基茲盧爾|基茲魯爾/);
assert.equal(tokens.filter(item => item.recommended && item.spec === 'resto').reduce((sum,item) => sum + item.price, 0), 250);
console.log(`通過：${gear.length} 件裝備、${tokens.length} 件兌換品及來源欄位檢查。`);
const details = context.window.WOW_ITEM_DETAILS;
const rankings = context.window.WOW_RANKINGS;
const {pieces, upgrades} = context.window.WOW_SET;
const rankedItems = [...gear, ...tokens, ...upgrades, ...comparisonGear];
const allItems = [...rankedItems, ...soloGear];
assert.equal(Object.keys(details).length, allItems.length, '物品提示數量不符');
assert.equal(new Set(Object.values(details).map(item => item.id)).size, allItems.length);
for (const item of allItems) {
  assert.ok(details[item.id]?.stats.some(line => line.startsWith('物品等級')), `缺少繁中屬性：${item.id}`);
  assert.ok(/[\u3400-\u9fff]/.test(item.name), `缺少繁中名稱：${item.id}`);
  if (/任務|召喚|寶箱/.test(item.method || '')) assert.ok(item.steps?.length, `缺少特殊取得步驟：${item.id}`);
}
assert.equal(pieces.length, 8);
assert.equal(upgrades.length, 16);
assert.equal(pieces.filter(piece => piece.goal === '四件目標').map(piece => piece.slot).join('、'), '護腕、手套、肩部、腳部');
assert.equal(details['wildheart-vest'].id, 16706, '野性之心外衣 ID');
for (const spec of ['feral','resto']) {
  const ranked = rankings[spec].flatMap(group => group.items.map(([id]) => id));
  assert.equal(new Set(ranked).size, ranked.length, `${spec} 排序有重複物品`);
  for (const item of rankedItems.filter(item => item.spec === spec)) assert.ok(ranked.includes(item.id), `${spec} 缺少比較：${item.id}`);
  for (const id of ranked) assert.ok(allItems.some(item => item.id === id), `排序物品無效：${id}`);
}
for (const [id,dungeon,method] of [
  ['grand-crusader-hammer','strath','需求'], ['hammer-grace','brd','寶箱'],
  ['lorespinner','dm','任務'], ['bonecrusher','dm','任務']
]) {
  const item = gear.find(row => row.id === id);
  assert.ok(item?.dungeon === dungeon && item.method === method, `副本武器路線錯誤：${id}`);
}
for (const route of context.window.WOW_SOLO_ROUTES) {
  const item = allItems.find(item => item.id === route.id);
  assert.ok(item && (route.steps || item.steps)?.length, `單人路線缺少步驟：${route.id}`);
}
console.log('通過：全部物品繁中屬性、特殊步驟、套裝版本和排名資料。');
