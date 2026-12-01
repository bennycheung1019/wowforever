// Compare the tracked items by slot, using the linked Forever pre-raid guides.
window.WOW_SLOT_ORDER = ['頭部','頸部','肩部','披風','胸部','護腕','手套','腰帶','腿部','腳部','戒指','飾品','主手','副手','雙手武器','神像'];
window.WOW_RANK_LABEL = rank => rank === 1 ? '首選' : typeof rank === 'number' ? `第 ${rank} 選` : rank;
// The per-slot tables in Wowhead's Phase 1 Forever guides. Faction equivalents share the source tier.
const wowheadTiers = {
  feral: {
    'BiS': ['feralheart-cap','darkmoon-amulet','cape-black-baron','timbermaw-tunic','theramore-gloves','raider-gloves','shifters-belt','warbear-woolies','swiftwalker','cutthroats-signet','don-julios-band','blackhand-breadth','behemoth-bones','unstoppable-force','idol-dream'],
    '替代 BiS': ['eye-rend','outlaws-collar','dawn-armor','timbermaw-brawlers','protectors-band','legionnaires-band','flamebreak-talisman','heart-of-wyrmthalak','counterattack-lodestone','cleansed-vilebranch-medallion','rune-of-the-guard-captain','hand-justice','legionite-glaive'],
    'Great': ['dark-warder','highlanders-leather-shoulders','defilers-leather-shoulders','blackveil','howlers-furs','cloak-of-the-honor-guard','deathguards-cloak','feralheart-tunic','defias-enforcers-chest','tombstone','warpwood-bracers','bracers-eclipse','deepfury-bracers','wristguards-of-renown','feralheart-bands','panic-hands','might-of-the-timbermaw','outriders-leather-pants','sentinels-leather-pants','plaguehound-leggings','mongoose-boots','sandstalker-ankleguards','mark-of-fordring','adaptive-combat-assistant','bolts-charged-eyeball','highborne-research-tablet','molten-heart-of-the-mountain','ice-barbed-spear','bonecrusher','beastslayers-trident','idol-ferocity','howling-idol']
  },
  resto: {
    'BiS': ['feralheart-mantle','hide-wild','feralheart-bindings','feralheart-gauntlets','sash-mercy','devout-skirt','feralheart-sandals','animated-chain','band-mending','blessed-band','serenity','royal-seal','mindtap','gift-elven-magi','lifegiver','brightwood-staff','idol-synthesis'],
    'Great': ['feralheart-headdress','mooncloth-shoulders','archivist-cape','robes-exalted','bleak-howler','exalted-hands','caretakers-cord','feralheart-pants','ogreseer-boots','heart-fiend','ring-of-natures-cycles','lorespinner','penelope-rose','grand-crusader-hammer','mystic-mushroom'],
    'Great · 回魔': ['darkmoon-card-blue-dragon']
  }
};
window.WOW_GUIDE_TIERS = Object.fromEntries(Object.entries(wowheadTiers).map(([spec, tiers]) => [spec,
  new Map(Object.entries(tiers).flatMap(([tier, ids]) => ids.map(id => [id, tier])))
]));
window.WOW_TIGER_SUFFIX = new Map([
  ['頭部','Great'], ['頸部','Great'], ['披風','Great'], ['胸部','Great'], ['護腕','Great'],
  ['手套','Great'], ['腳部','替代 BiS'], ['戒指','Great']
]);
window.WOW_RANKINGS = {
  feral: [
    {slot:'雙手武器', items:[
      ['unstoppable-force',1,'貓德團本前攻略首選；奧山崇拜後購買。'],
      ['ice-barbed-spear',2,'奧山贏一場後的任務選項，適合當過渡。'],
      ['bonecrusher',2,'厄運西任務路線。對不死生物有額外攻強。']
    ]},
    {slot:'頭部', items:[
      ['eye-rend',2,'黑石塔上層打雷德·黑手。想先靠副本換頭部時，優先刷這件，再做 T0.5。'],
      ['ghostshroud',3,'黑石深淵七賢之箱。雷德之眼未到手時可用。'],
      ['mask-unforgiven',4,'斯坦索姆正門的不可寬恕者掉落，可先穿著過渡。']
    ]},
    {slot:'頸部', items:[['darkmoon-amulet',1,'Forever 團本前攻略首選；19 敏捷、10 力量。需要 1,200 張暗月獎券。']]},
    {slot:'肩部', items:[['dark-warder',1,'這份副本清單中較強。'],['death-clutch',2,'過渡選擇。']]},
    {slot:'披風', items:[['cape-black-baron',1,'這份清單中的首選。'],['blackveil',2,'先穿，等黑爵士的斗篷。'],['shadow-prowler',3,'較容易替換的過渡品。']]},
    {slot:'胸部', items:[['tombstone','副本選擇','通靈學院的過渡胸甲。木喉外套和黎明護甲是攻略列出的製皮升級。']]},
    {slot:'護腕', items:[['warpwood-bracers',1,'偏力量與敏捷；可和日蝕護腕的攻強比較。'],['bracers-eclipse',1,'同級替代，依其他部位屬性選。']]},
    {slot:'手套', items:[
      ['theramore-gloves',1,'聯盟的暗矛群島崇拜獎勵。11 力量、27 敏捷，與部落版本同屬性。'],
      ['raider-gloves',1,'部落的暗矛群島崇拜獎勵。11 力量、27 敏捷，與聯盟版本同屬性。'],
      ['timbermaw-brawlers',2,'21 力量、14 敏捷。成品可交易，適合等戰場崇拜期間先穿。']
    ]},
    {slot:'腰帶', items:[['shifters-belt',1,'真幣目標；要與其他兌換品比較花費。']]},
    {slot:'腿部', items:[['warbear-woolies',1,'Forever 團本前攻略首選；28 力量、18 敏捷。可找製皮師或買成品。']]},
    {slot:'腳部', items:[['swiftwalker',1,'尾王房的茉艾拉／高階女祭司掉落。']]},
    {slot:'戒指', items:[['cutthroats-signet',1,'真幣戒指；兩個戒指欄可同時裝備。']]},
    {slot:'飾品', items:[['blackhand-breadth',1,'穩定輸出選擇。'],['hand-justice','替代 BiS','與黑手飾物可同時裝備；實際收益視戰鬥而定。']]},
    {slot:'神像', items:[
      ['idol-dream',1,'Forever 團本前攻略首選；撕扯延長 2 秒。需要本人附魔 300。'],
      ['idol-ferocity',2,'黑石深淵首領掉落；爪擊和掃擊各少耗 2 點能量，適合常用這兩招時過渡。'],
      ['howling-idol','依打法','能量流轉冷卻縮短 0.5 秒。常用這招可考慮，藏寶海灣花 50 枚真幣。']
    ]}
  ],
  resto: [
    {slot:'主手', items:[
      ['gift-elven-magi',1,'團本前攻略首選，可搭配生命花環或波尼的玫瑰。'],
      ['lorespinner',2,'厄運東任務獎勵，可先配一件治療副手。'],
      ['hammer-grace',3,'七賢之箱的單手治療錘。']
    ]},
    {slot:'副手', items:[
      ['lifegiver',1,'團本前攻略首選，有治療和回魔。需要奧山崇拜。'],
      ['penelope-rose',2,'通靈學院任務替代，有智力和精神，可配同一把主手。']
    ]},
    {slot:'雙手武器', items:[
      ['brightwood-staff',1,'攻略的雙手首選。世界掉落，可比較拍賣場價格。'],
      ['grand-crusader-hammer',2,'斯坦索姆可刷的雙手治療錘。'],
      ['staff-metanoia',3,'通靈學院掉落法杖，適合主手和副手還未湊齊時使用。']
    ]},
    {slot:'頭部', items:[['bad-hat',2,'艾薩拉精英任務獎勵；17 智、17 精、37 治療。可先穿，等治療版 T0.5 或攻略列為首選的生命頭冠（Living Crown）。']]},
    {slot:'頸部', items:[['animated-chain',1,'Forever 團本前攻略的治療首選。'],['heart-fiend',2,'強力治療替代。'],['darkmoon-orb',3,'有 22 治療及 8 精神，適合作為過渡；如果兩個專精都玩，可先把 1,200 張獎券留給貓德首選暗月護符。']]},
    {slot:'肩部', items:[['mooncloth-shoulders',2,'37 治療、11 精神。散件很接近治療版 T0.5，未湊到四件效果前可先穿。'],['scarlet-mantle',3,'副本過渡品。']]},
    {slot:'披風', items:[['hide-wild',1,'Forever 團本前攻略首選；42 治療並有智力。可備料代工或買成品。'],['archivist-cape',2,'治療詞綴的副本替代。'],['drape-recovery',3,'真幣披風；先比較成本與現有披風。'],['soulwoven',4,'過渡選擇。']]},
    {slot:'胸部', items:[['robes-exalted',1,'副本散件首選，可先穿到完成套裝或取得更強的胸甲。']]},
    {slot:'護腕', items:[['bleak-howler',1,'等待治療版套裝護腕時可用。']]},
    {slot:'手套', items:[['exalted-hands',1,'偏直接治療。'],['gloves-restoration',2,'與傳令官之手有相同的常駐治療加成，兩件智力、精神與耐力配置不同。'],['wildheart-gloves','套裝前置','T0 單件過渡，交任務升級四件目標的治療版護手。']]},
    {slot:'腰帶', items:[['sash-mercy',1,'Forever 團本前攻略首選；53 治療、12 精神。世界稀有掉落，先查拍賣場。']]},
    {slot:'腿部', items:[['devout-skirt',1,'這份清單中的腿部首選。']]},
    {slot:'腳部', items:[['ogreseer-boots',1,'較佳的常駐選擇。'],['faith-healer',2,'過渡選擇。']]},
    {slot:'戒指', items:[['band-mending',1,'治療首選之一。'],['blessed-band',1,'真幣首選之一；兩個戒指欄可同時裝備。'],['emerald-ring',2,'未取得兩件首選前可用。']]},
    {slot:'飾品', items:[['serenity',1,'偏治療量；近期版本曾調整屬性，購買前核對提示框。'],['royal-seal',1,'穩定治療收益，可與另一飾品搭配。'],['mindtap',1,'每 5 秒回魔；主動回魔會暫時降低智力，依戰鬥長度選用。'],['second-wind',2,'短時間回魔替代。']]},
    {slot:'神像', items:[['idol-synthesis',1,'真幣目標；效果視常用治療法術而定。']]}
  ]
};

// Set upgrades are evaluated in the context of the intended set bonus.
(() => {
  const {pieces} = window.WOW_SET;
  const {gear, comparisonGear, tokens} = window.WOW_DATA;
  const ranks = window.WOW_RANKINGS;
  const tierOrder = {'BiS':0, '替代 BiS':1, 'Great':2, 'Great · 回魔':2};
  for (const spec of ['resto','feral']) {
    for (const piece of pieces) {
      let group = ranks[spec].find(group => group.slot === piece.slot);
      if (!group) {
        group = {slot:piece.slot, items:[]};
        ranks[spec].push(group);
      }
      const isRestoTarget = spec === 'resto' && piece.goal === '四件目標';
      const isHead = piece.slot === '頭部';
      const note = isRestoTarget ? '恢復德四件組目標，配合其他治療版 T0.5 使用。'
        : spec === 'resto' && piece.slot === '腿部' ? '四件組可用這件替換護腕；已有虔誠長裙時可保留兩種配置。'
        : isHead && spec === 'feral' ? 'Forever 攻略列為純輸出首選；雷德之眼是任務完成前的實用選擇。'
        : isHead ? '本站收錄的恢復德頭部首選；Forever 攻略的全榜首選為生命頭冠（Living Crown）。'
        : '套裝任務可取得的專精版本，依目前散件與套裝效果決定是否穿用。';
      const row = [piece[spec],isRestoTarget ? '四件目標' : isHead ? 1 : '套裝選項',note];
      if (isRestoTarget || isHead) group.items.unshift(row);
      else group.items.push(row);
      if ((spec === 'resto' || piece.base === 'wildheart-bracers') && !group.items.some(([id]) => id === piece.base)) {
        group.items.push([piece.base,'套裝前置','T0 可先穿，交任務可換成 T0.5 專精版本。']);
      }
    }
    const tiers = window.WOW_GUIDE_TIERS[spec];
    for (const item of [...gear, ...comparisonGear, ...tokens]) {
      if (item.spec !== spec || !item.guideNote) continue;
      let group = ranks[spec].find(group => group.slot === item.slot);
      if (!group) {
        group = {slot:item.slot, items:[]};
        ranks[spec].push(group);
      }
      const tier = tiers.get(item.id);
      group.items.push([item.id, tier === 'BiS' ? 1 : tier, item.guideNote]);
    }
    for (const group of ranks[spec]) {
      group.items.sort(([a],[b]) => (tierOrder[tiers.get(a)] ?? 3) - (tierOrder[tiers.get(b)] ?? 3));
    }
    ranks[spec].sort((a,b) => window.WOW_SLOT_ORDER.indexOf(a.slot) - window.WOW_SLOT_ORDER.indexOf(b.slot));
  }
})();
