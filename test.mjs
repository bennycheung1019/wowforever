import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const context = { window: {} };
for (const file of ['data.js','item-details.js','sets.js','solo-data.js','acquisition.js','rankings.js']) {
  vm.runInNewContext(readFileSync(new URL(file, import.meta.url), 'utf8'), context);
}
const { gear, tokens, comparisonGear, soloGear, dungeons, sources, isHordeGear } = context.window.WOW_DATA;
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
const allItems = [...gear, ...tokens, ...upgrades, ...comparisonGear, ...soloGear];
const itemsById = new Map(allItems.map(item => [item.id,item]));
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
  for (const item of allItems.filter(item => item.spec === spec && isHordeGear(item))) assert.ok(ranked.includes(item.id), `${spec} 缺少比較：${item.id}`);
  const slots = rankings[spec].map(group => group.slot).join('、');
  assert.equal(slots, context.window.WOW_SLOT_ORDER.filter(slot => rankings[spec].some(group => group.slot === slot)).join('、'), `${spec} 部位順序錯誤`);
  assert.equal(rankings[spec][0].slot, '頭部');
  assert.equal(rankings[spec].at(-1).slot, '神像');
  for (const group of rankings[spec]) {
    let previousRank = 0;
    const hasGuideFirst = group.items.some(([id]) => context.window.WOW_GUIDE_TIERS[spec].get(id) === 'BiS');
    for (const [id,rank] of group.items) {
      assert.equal(itemsById.get(id)?.slot, group.slot, `排序物品部位錯誤：${id}`);
      assert.ok(Number.isInteger(rank) && rank >= 1 && rank <= 4 && rank >= previousRank, `順位錯誤：${spec}/${id}`);
      if (hasGuideFirst && context.window.WOW_GUIDE_TIERS[spec].get(id)?.startsWith('Great')) {
        assert.equal(rank, 3, `Great 應排在首選與第 2 選之後：${id}`);
      }
      previousRank = rank;
    }
  }
  for (const [id,tier] of context.window.WOW_GUIDE_TIERS[spec]) {
    const item = itemsById.get(id);
    assert.equal(ranked.includes(id), isHordeGear(item), `${spec} 的 Wowhead ${tier} 裝備陣營錯誤：${id}`);
    assert.ok(item.source || item.price, `缺少 Wowhead 裝備取得來源：${id}`);
    assert.ok(item.itemUrl.startsWith('https://www.wowhead.com/forever/'), `物品來源版本錯誤：${id}`);
  }
}
assert.equal([...context.window.WOW_GUIDE_TIERS.feral.values()].filter(tier => tier === '替代 BiS' || tier === 'Great').length,45);
assert.equal([...context.window.WOW_GUIDE_TIERS.resto.values()].filter(tier => tier.startsWith('Great')).length,16);
assert.equal(context.window.WOW_TIGER_SUFFIX.size,8);
assert.equal(context.window.WOW_TIGER_SUFFIX.get('腳部'),2);
assert.equal([1,2,3,4].map(context.window.WOW_RANK_LABEL).join(' → '),'首選 → 第 2 選 → 好用替代 → 其他選擇');
assert.equal(rankings.feral.find(group => group.slot === '雙手武器').items.map(([id,rank]) => `${id}:${rank}`).join(' '),
  'unstoppable-force:1 legionite-glaive:2 ice-barbed-spear:3 bonecrusher:3 beastslayers-trident:3');
assert.match(itemsById.get('darkmoon-card-blue-dragon').source,/尚未開放/);
for (const [id,dungeon,method] of [
  ['grand-crusader-hammer','strath','需求'], ['hammer-grace','brd','寶箱'],
  ['lorespinner','dm','任務'], ['bonecrusher','dm','任務'], ['idol-ferocity','brd','需求'],
  ['mark-of-fordring','strath','副本任務前置'], ['plaguehound-leggings','strath','掉落待核'],
  ['timbermaw-tunic','blackmaw','配方掉落'], ['behemoth-bones','blackmaw','需求'],
  ['flamebreak-talisman','blackmaw','需求'], ['dawn-armor','dm','配方掉落'],
  ['molten-heart-of-the-mountain','ubrs','配方掉落'], ['defias-enforcers-chest','alcaz','區域掉落'],
  ['bolts-charged-eyeball','shapers','需求'], ['beastslayers-trident','shapers','任務'],
  ['sandstalker-ankleguards','zf','需求']
]) {
  const item = gear.find(row => row.id === id);
  assert.ok(item?.dungeon === dungeon && item.method === method, `副本裝備路線錯誤：${id}`);
}
const soloRoutes = context.window.WOW_SOLO_ROUTES;
const soloById = new Map(soloRoutes.map(route => [route.id,route]));
assert.equal(soloById.size, soloRoutes.length, '單人路線重複');
for (const route of soloRoutes) {
  const item = itemsById.get(route.id);
  assert.ok(item && (route.steps || item.steps)?.length, `單人路線缺少步驟：${route.id}`);
  for (const spec of route.specs || [item.spec]) {
    assert.ok(rankings[spec].some(group => group.items.some(([id,rank]) => id === route.id && rank)), `單人路線缺少指南排名：${spec}/${route.id}`);
  }
}
const addedGear = allItems.filter(item => item.guideNote);
assert.equal(addedGear.length, 38);
assert.equal(addedGear.filter(item => item.dungeon).length, 14);
assert.equal(addedGear.filter(item => soloById.has(item.id)).length, 19);
for (const item of addedGear.filter(isHordeGear)) {
  assert.ok(item.dungeon || soloById.has(item.id) || item.price || item.source.includes('尚未開放'), `缺少取得路線：${item.id}`);
}
assert.equal(soloById.get('mark-of-fordring')?.group,'prep');
assert.ok(itemsById.get('mark-of-fordring').steps.some(step => step.includes('5848')));
assert.equal(soloById.get('ring-of-natures-cycles')?.group,'quest');
assert.ok(itemsById.get('ring-of-natures-cycles').steps.some(step => step.includes('使用任務給的法杖')));
assert.equal(soloById.get('rune-of-the-guard-captain')?.group,'elite');
assert.equal(soloById.get('don-julios-band')?.group,'pvp');
assert.equal(soloById.get('darkmoon-card-blue-dragon'),undefined);
assert.equal(rankings.feral.find(group => group.slot === '神像').items[0][0], 'idol-dream');
for (const [slot,id] of [['頭部','eye-rend'], ['手套','timbermaw-brawlers']]) {
  const group = rankings.feral.find(group => group.slot === slot);
  assert.equal(group.items[0][1], 1, `貓德${slot}缺少首選`);
  assert.equal(group.items.find(([,rank]) => rank === 2)?.[0], id, `貓德${slot}第 2 選缺漏`);
}
const allianceOnly = [
  'theramore-gloves', 'highlanders-leather-shoulders', 'cloak-of-the-honor-guard',
  'sentinels-leather-pants', 'protectors-band', 'cleansed-vilebranch-medallion', 'highborne-research-tablet'
];
assert.equal(allItems.filter(item => !isHordeGear(item)).length, allianceOnly.length);
for (const id of allianceOnly) {
  assert.equal(isHordeGear(itemsById.get(id)), false, `缺少聯盟限定標示：${id}`);
  assert.ok(!soloById.has(id), `單人頁顯示聯盟限定裝備：${id}`);
  assert.ok(!Object.values(rankings).some(groups => groups.some(group => group.items.some(([itemId]) => itemId === id))));
}
assert.equal(soloById.get('raider-gloves')?.group, 'pvp');
assert.equal(rankings.feral.find(group => group.slot === '手套').items[0][0], 'raider-gloves');
assert.equal(details['raider-gloves'].id, 272099, '部落手套須為 60 級版本');
for (const id of ['unstoppable-force','ice-barbed-spear','lifegiver']) {
  assert.ok(context.window.WOW_SOLO_ROUTES.some(route => route.id === id && route.group === 'pvp'));
  assert.ok(itemsById.get(id).steps.some(step => step.includes('獨自')));
}
console.log('通過：全部物品繁中屬性、特殊步驟、套裝版本和排名資料。');

const memory = new Map();
context.localStorage = {getItem: key => memory.get(key), setItem: (key,value) => memory.set(key,value)};
for (const file of ['progress.js','planner-model.js']) {
  vm.runInNewContext(readFileSync(new URL(file, import.meta.url), 'utf8'), context);
}
const progress = context.window.WOW_PROGRESS;
const planner = context.window.WOW_PLANNER;
const plan = (spec,state) => new Map(planner.build(spec,state).map(row => [row.label,row]));
assert.equal(plan('feral',progress.read()).size, 17);
assert.ok([...plan('resto',progress.read()).values()].every(row => !row.chosen && !row.blocked));

memory.set(progress.key, JSON.stringify({
  version:1,
  owned:['eye-rend','feralheart-cap','theramore-gloves','wildheart-bracers','gift-elven-magi',
    'brightwood-staff','penelope-rose','feralheart-gauntlets','don-julios-band','unstoppable-force','blackhand-breadth'],
  purchased:['cutthroats-signet','serenity','adaptive-combat-assistant'],
  selected:['shifters-belt'],
  coinHeld:47
}));
const state = progress.read();
assert.equal(state.coinHeld,47);
assert.equal(state.selected[0],'shifters-belt');
assert.equal(Object.keys(state.loadouts.feral).length,0);
const collection = planner.collected(state);
for (const id of ['eye-rend','wildheart-bracers','cutthroats-signet','serenity']) {
  assert.ok(collection.some(item => item.id === id), `已收集裝備缺漏：${id}`);
}
for (const id of ['theramore-gloves','shifters-belt']) {
  assert.ok(!collection.some(item => item.id === id), `不應顯示在收集清單：${id}`);
}
const cat = plan('feral',state);
const resto = plan('resto',state);
assert.equal(cat.get('頭部').chosen?.id,'feralheart-cap');
assert.equal(cat.get('主手').chosen?.id,'unstoppable-force');
assert.equal(cat.get('副手').blocked,true);
assert.equal(cat.get('戒指 1').chosen?.id,'cutthroats-signet');
assert.equal(cat.get('戒指 2').chosen?.id,'don-julios-band');
assert.equal(resto.get('主手').chosen?.id,'gift-elven-magi');
assert.equal(resto.get('副手').chosen?.id,'penelope-rose');
assert.equal(resto.get('手套').chosen?.id,'feralheart-gauntlets');
assert.equal(resto.get('頭部').chosen,null);
assert.equal(planner.setChoice('feral',state,'頭部','raider-gloves'),false);
assert.equal(planner.setChoice('feral',state,'頭部','eye-rend'),true);
assert.equal(planner.setChoice('resto',state,'主手','brightwood-staff'),true);
assert.equal(planner.setChoice('resto',state,'頭部',null),true);
assert.equal(planner.setChoice('feral',state,'戒指 2','cutthroats-signet'),true);
assert.equal(planner.setChoice('feral',state,'飾品 1','serenity'),true);
const reloaded = progress.clean(JSON.parse(JSON.stringify(state)));
progress.write(reloaded);
const saved = progress.read();
assert.equal(plan('feral',saved).get('頭部').chosen?.id,'eye-rend');
assert.equal(plan('feral',saved).get('戒指 1').chosen?.id,'don-julios-band');
assert.equal(plan('feral',saved).get('戒指 2').chosen?.id,'cutthroats-signet');
assert.equal(plan('feral',saved).get('飾品 2').chosen?.id,'blackhand-breadth');
assert.equal(plan('resto',saved).get('頭部').manual,true);
assert.equal(plan('resto',saved).get('主手').chosen?.id,'brightwood-staff');
assert.equal(plan('resto',saved).get('副手').blocked,true);
assert.equal(planner.setChoice('resto',saved,'主手','auto'),true);
assert.equal(plan('resto',saved).get('副手').chosen?.id,'penelope-rose');
saved.owned = saved.owned.filter(id => id !== 'eye-rend');
assert.equal(plan('feral',saved).get('頭部').chosen?.id,'feralheart-cap');
console.log('通過：舊版進度、裝備收藏、雙專精配裝、雙手與唯一裝備限制。');
