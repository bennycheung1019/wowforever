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
