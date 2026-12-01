import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const context = { window: {} };
vm.runInNewContext(readFileSync(new URL('./data.js', import.meta.url), 'utf8'), context);
const { gear, tokens, dungeons, sources } = context.window.WOW_DATA;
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
assert.match(gear.find(item => item.id === 'bleak-howler').source, /基茲魯爾/);
assert.equal(tokens.filter(item => item.recommended && item.spec === 'resto').reduce((sum,item) => sum + item.price, 0), 250);
console.log(`通過：${gear.length} 件裝備、${tokens.length} 件兌換品及來源欄位檢查。`);
vm.runInNewContext(readFileSync(new URL('./rankings.js', import.meta.url), 'utf8'), context);
const ids = context.window.WOW_ITEM_IDS;
const rankings = context.window.WOW_RANKINGS;
const allItems = [...gear, ...tokens];
assert.equal(Object.keys(ids).length, allItems.length, '物品連結數量不符');
for (const item of allItems) assert.ok(Number.isSafeInteger(ids[item.id]) && ids[item.id] > 0, `缺少 Forever 物品 ID：${item.id}`);
for (const spec of ['feral','resto']) {
  const ranked = rankings[spec].flatMap(group => group.items.map(([id,rank]) => ({id,rank,slot:group.slot})));
  assert.equal(new Set(ranked.map(row => row.id)).size, ranked.length, `${spec} 排序有重複物品`);
  for (const item of allItems.filter(item => item.spec === spec)) assert.ok(ranked.some(row => row.id === item.id), `${spec} 缺少比較：${item.id}`);
  for (const row of ranked) assert.ok(allItems.some(item => item.id === row.id) && Number.isSafeInteger(row.rank), `排序物品無效：${row.id}`);
}
console.log('通過：物品提示框連結與雙專精部位比較資料。');
