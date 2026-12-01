(() => {
  'use strict';
  const {gear, sources} = window.WOW_DATA;
  const guide = 'https://www.wowhead.com/forever/guide/tier-05-dungeon-set-2-quest-locations-rewards';
  sources.sets = guide;
  const stages = {
    1: {
      title: '第一階段 · 護腕',
      steps: [
        '58 級起，帶野性之心護腕。聯盟找鐵爐堡王座廳的德莉娜（44, 51），部落找奧格瑪索爾房間的莫克瓦爾（38, 36）。',
        '聯盟到冬泉谷打霜刃豹或熊，取 15 份血液樣本。部落到希利蘇斯打蜘蛛或蠍子，取 15 份毒液樣本。',
        '帶 20 金、15 份樣本與 T0 護腕回原接任務 NPC，依要玩的專精選治療版或近戰版護腕。'
      ]
    },
    2: {
      title: '第二階段 · 手套與腰帶',
      steps: [
        '完成護腕後，去塔納利斯加基森（50, 27）找穆克斯。交 40 金、1 個精密奧金轉換器、4 個強效不滅精華、10 瓶石鱗魚油和燃燒平原採的 25 份火山灰。',
        '用地精火箭燃油放置靈質提純器。人和怪死前都須在裝置 20 碼內。希利蘇斯打受折磨的哨兵／德魯伊，冬泉谷打痛苦的上層精靈，東瘟疫之地打考林路口附近的亡靈，各收 12 份靈質，回加基森交任務。',
        '在燃燒平原（約 36, 56）擊殺熔岩領主博克取核心；去冬泉谷暗語峽谷（58, 78）向 Vi’el 買魔化元素之棒。交給穆克斯，取得超維度幽靈顯形器。',
        '回德莉娜或莫克瓦爾，交 T0 手套與腰帶，選符合專精的獎勵套箱並右鍵打開。'
      ]
    },
    3: {
      title: '第三階段 · 肩、腿與腳',
      steps: [
        '用幽靈顯形器在斯坦索姆正門外橋上（東瘟疫之地約 31, 13）找安泰恩。進亡靈區，開第二道服務門後 45 分鐘內開打瑞文戴爾男爵；救出伊思達，帶她的信物回安泰恩。',
        '交黑鐵錠 3、附魔皮 20、月布 3、熟化毛皮（Cured Rugged Hide）4。到厄運之槌圖書館找法爾林，走北門捷徑時帶新月鑰匙。',
        '從厄運或黑石塔的食人魔收 25 顆作戰珠；在厄運西打埃德雷斯鬼魂收 1 份精華，再交 8 個大塊魔光碎片和 4 枚黑暗符文。',
        '帶挑戰旗幟到黑石深淵秩序競技場，在裁判現身前放下，以召出塞爾德林；擊敗後拾取護符上半部，回安泰恩。',
        '回德莉娜或莫克瓦爾交 T0 肩、腿與腳，選符合專精的獎勵套箱並右鍵打開。'
      ]
    },
    4: {
      title: '第四階段 · 頭與胸',
      steps: [
        '在黑石塔入口外用幽靈顯形器找伯德雷。交銀色黎明尊敬後可買的神聖火盆（120 金），以及三份火元素遺物：黑石深淵伊森迪奧斯、黑石塔上層艾博希爾、燃燒平原由洞內遺忘火盆召出的 Executor Asharell。',
        '按伯德雷分派找零件：冬泉谷霜語峽谷的巨人、希利蘇斯雷戈蟲巢的異種蟲、希爾斯布萊德赦免島的亡靈、或東瘟疫之地提爾之手的血色禁衛；交還後帶火盆到指定副本召喚取護符左半部。再到塵泥沼澤奧卡茲島打納迦收 20 份血藻，完成下一輪零件及指定召喚以取得右半部。',
        '四種召喚地點為斯坦索姆血色區巴納札爾房、通靈學院萊斯·霜語房、黑石塔下層指揮官沃恩房、厄運東奧茲恩房；以接到的任務為準。',
        '交 1 瓶超級能量精煉藥劑及黑石塔獸人掉的 40 個黑石護腕。到黑石塔上層比斯巨獸房用火盆召喚瓦薩拉克，擊敗後對屍體用護符交任務。',
        '回伯德雷，再找德莉娜或莫克瓦爾交 T0 頭與胸，選符合專精的獎勵。完成這階段後可向商人補買其他版本，購買條件以遊戲內為準。'
      ]
    }
  };
  // Each row connects the T0 drop with the two relevant spec rewards.
  const pieces = [
    {slot:'護腕', base:'wildheart-bracers', resto:'feralheart-bindings', feral:'feralheart-bands', stage:1, goal:'四件目標', dungeons:['scholo','strath'], source:'通靈學院、斯坦索姆 · 小怪掉落；也可拍賣場購買', method:'區域掉落'},
    {slot:'手套', base:'wildheart-gloves', resto:'feralheart-gauntlets', feral:'feralheart-fists', stage:2, goal:'四件目標', dungeons:['strath'], source:'斯坦索姆正門路線 · 不可寬恕者；也可拍賣場購買'},
    {slot:'腰帶', base:'wildheart-belt', resto:'feralheart-cord', feral:'feralheart-girdle', stage:2, goal:'交任務必備', dungeons:['lbrs','ubrs','scholo'], source:'黑石塔、通靈學院 · 小怪掉落；也可拍賣場購買', method:'區域掉落'},
    {slot:'肩部', base:'wildheart-spaulders', resto:'feralheart-mantle', feral:'feralheart-epaulets', stage:3, goal:'四件目標', dungeons:['lbrs'], source:'黑石塔下層 · 奴役者基茲盧爾'},
    {slot:'腳部', base:'wildheart-boots', resto:'feralheart-sandals', feral:'feralheart-walkers', stage:3, goal:'四件目標', dungeons:['lbrs'], source:'黑石塔下層 · 煙網蛛后（Mother Smolderweb）'},
    {slot:'腿部', base:'wildheart-kilt', resto:'feralheart-pants', feral:'feralheart-trousers', stage:3, goal:'交任務必備 · 四件替補', dungeons:['strath'], source:'斯坦索姆亡靈區 · 瑞文戴爾男爵'},
    {slot:'頭部', base:'wildheart-cowl', resto:'feralheart-headdress', feral:'feralheart-cap', stage:4, goal:'後續升級', dungeons:['scholo'], source:'通靈學院 · 黑暗院長加丁'},
    {slot:'胸部', base:'wildheart-vest', resto:'feralheart-embrace', feral:'feralheart-tunic', stage:4, goal:'後續升級', dungeons:['ubrs'], source:'黑石塔上層 · 達基薩斯將軍'}
  ];
  const upgrades = [];
  for (const piece of pieces) {
    let base = gear.find(item => item.id === piece.base);
    if (!base) {
      base = {id:piece.base, slot:piece.slot, spec:'resto'};
      gear.push(base);
    }
    Object.assign(base, {
      dungeon:piece.dungeons[0], dungeons:piece.dungeons, source:piece.source,
      method:piece.method || '需求', ref:'sets', priority:'set', certainty:'guide'
    });
    for (const spec of ['resto','feral']) {
      const stage = stages[piece.stage];
      upgrades.push({
        id:piece[spec], slot:piece.slot, spec, source:stage.title, method:'套裝任務',
        steps:[...stage.steps, `這個部位需交「${window.WOW_ITEM_DETAILS[piece.base].name}」。`],
        routeUrl:guide
      });
    }
  }
  window.WOW_SET = {pieces, stages, upgrades};
})();
