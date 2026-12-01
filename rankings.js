// Curated relative order among the items already tracked on this site.
// Based on the linked Wowhead Forever pre-raid guides; situational effects are called out below.
window.WOW_RANKINGS = {
  feral: [
    {slot:'雙手武器', items:[
      ['unstoppable-force',1,'貓德團本前攻略首選；奧山崇拜後購買。'],
      ['ice-barbed-spear',2,'奧山贏一場後的任務選項，適合當過渡。'],
      ['bonecrusher',2,'厄運西任務路線。對不死生物有額外攻強。']
    ]},
    {slot:'頭部', items:[['eye-rend',1,'穩定的貓德副本首選。'],['ghostshroud',2,'雷德之眼未到手時可用。'],['mask-unforgiven',3,'過渡選擇。']]},
    {slot:'肩部', items:[['dark-warder',1,'這份副本清單中較強。'],['death-clutch',2,'過渡選擇。']]},
    {slot:'披風', items:[['cape-black-baron',1,'這份清單中的首選。'],['blackveil',2,'先穿，等黑爵士的斗篷。'],['shadow-prowler',3,'較容易替換的過渡品。']]},
    {slot:'胸部', items:[['tombstone',1,'本清單僅收錄一件；對照完整攻略再決定最終裝備。']]},
    {slot:'護腕', items:[['warpwood-bracers',1,'偏力量與敏捷；可和日蝕護腕的攻強比較。'],['bracers-eclipse',1,'同級替代，依其他部位屬性選。']]},
    {slot:'腰帶', items:[['shifters-belt',1,'真幣目標；要與其他兌換品比較花費。']]},
    {slot:'腳部', items:[['swiftwalker',1,'尾王房的茉艾拉／高階女祭司掉落。']]},
    {slot:'戒指', items:[['cutthroats-signet',1,'真幣戒指；兩個戒指欄可同時裝備。']]},
    {slot:'飾品', items:[['blackhand-breadth',1,'穩定輸出選擇。'],['hand-justice',1,'效果型替代，與黑手飾物可同時裝備；實際收益視戰鬥而定。']]}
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
    {slot:'頸部', items:[['animated-chain',1,'這份清單中的治療首選。'],['heart-fiend',2,'強力替代。']]},
    {slot:'肩部', items:[['scarlet-mantle',1,'過渡品；完整攻略另有更強選擇。']]},
    {slot:'披風', items:[['archivist-cape',1,'偏治療量。'],['drape-recovery',2,'真幣披風；先比較成本與現有披風。'],['soulwoven',3,'過渡選擇。']]},
    {slot:'胸部', items:[['robes-exalted',1,'副本散件首選，可先穿到完成套裝或取得更強的胸甲。']]},
    {slot:'護腕', items:[['bleak-howler',1,'等待治療版套裝護腕時可用。']]},
    {slot:'手套', items:[['exalted-hands',1,'偏直接治療。'],['gloves-restoration',2,'與傳令官之手有相同的常駐治療加成，兩件智力、精神與耐力配置不同。'],['wildheart-gloves','套裝前置','T0 單件過渡，交任務升級四件目標的治療版護手。']]},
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
  const ranks = window.WOW_RANKINGS;
  for (const spec of ['resto','feral']) {
    for (const piece of pieces) {
      let group = ranks[spec].find(group => group.slot === piece.slot);
      if (!group) {
        group = {slot:piece.slot, items:[]};
        ranks[spec].push(group);
      }
      const isRestoTarget = spec === 'resto' && piece.goal === '四件目標';
      const note = isRestoTarget ? '恢復德四件組目標，配合其他治療版 T0.5 使用。'
        : spec === 'resto' && piece.slot === '腿部' ? '四件組可用這件替換護腕；已有虔誠長裙時可保留兩種配置。'
        : spec === 'feral' && piece.slot === '頭部' ? 'Forever 攻略列為純輸出首選；雷德之眼是任務完成前的實用選擇。'
        : '套裝任務可取得的專精版本，依目前散件與套裝效果決定是否穿用。';
      const row = [piece[spec],isRestoTarget ? '四件目標' : spec === 'feral' && piece.slot === '頭部' ? '攻略 BiS' : '套裝選項',note];
      if (isRestoTarget || (spec === 'feral' && piece.slot === '頭部')) group.items.unshift(row);
      else group.items.push(row);
      if (spec === 'resto' && !group.items.some(([id]) => id === piece.base)) {
        group.items.push([piece.base,'套裝前置','T0 可先穿，交任務可換成 T0.5 專精版本。']);
      }
    }
  }
})();
