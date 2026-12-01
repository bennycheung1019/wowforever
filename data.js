// Sources are Forever-specific guide pages, checked 2026-12-01.
window.WOW_DATA = {
  sources: {
    feral: 'https://www.wowhead.com/forever/guide/classes/druid/feral/bis-gear-dps',
    resto: 'https://www.wowhead.com/forever/guide/classes/druid/restoration/bis-gear',
    coins: 'https://www.wowhead.com/forever/guide/currency/tarnished-undermine-real-overview',
    alterac: 'https://us.forums.blizzard.com/en/wow/t/alterac-valley-adjustments-november-25/2429074/1'
  },
  dungeons: [
    { id: 'strath', name: '斯坦索姆', short: 'STRAT', detail: '血色區 / 亡靈區' },
    { id: 'brd', name: '黑石深淵', short: 'BRD', detail: '黑鐵城' },
    { id: 'ubrs', name: '黑石塔上層', short: 'UBRS', detail: '雷德 / 達基薩斯' },
    { id: 'lbrs', name: '黑石塔下層', short: 'LBRS', detail: '黑石塔' },
    { id: 'scholo', name: '通靈學院', short: 'SCHOLO', detail: '凱爾達隆' },
    { id: 'dm', name: '厄運之槌', short: 'DM', detail: '東 / 西 / 北' }
  ],
  // priority: high=主要目標, medium=順路, set=野性之心 T0 / T0.5 素材.
  // certainty: guide=Forever guide states source, check=prior checklist only; confirm in game.
  gear: [
    {id:'grand-crusader-hammer',slot:'雙手武器',spec:'resto',source:'斯坦索姆血色區尾王 · 大十字軍達索漢／巴納札爾',method:'需求',dungeon:'strath',priority:'medium',certainty:'guide',ref:'resto'},
    {id:'hammer-grace',slot:'主手',spec:'resto',source:'黑石深淵 · 七賢之箱',method:'寶箱',dungeon:'brd',priority:'medium',certainty:'guide',ref:'resto'},
    {id:'lorespinner',slot:'主手',spec:'resto',source:'厄運之槌東區 · 蕾瑟塔蒂絲的網',method:'任務',dungeon:'dm',priority:'medium',certainty:'guide',ref:'resto'},
    {id:'bonecrusher',slot:'雙手武器',spec:'feral',source:'厄運之槌西區 · 辛德拉的寶藏',method:'任務',dungeon:'dm',priority:'medium',certainty:'guide',ref:'feral'},
    {id:'cape-black-baron',name:'黑爵士的斗篷',original:'Cape of the Black Baron',slot:'披風',spec:'feral',dungeon:'strath',source:'瑞文戴爾男爵 · 亡靈區',priority:'high',method:'需求',certainty:'guide',ref:'feral'},
    {id:'animated-chain',name:'活動鏈甲項鍊',original:'Animated Chain Necklace',slot:'頸部',spec:'resto',dungeon:'strath',source:'吞嚥者拉姆斯登 · 亡靈區',priority:'high',method:'需求',certainty:'guide',ref:'resto'},
    {id:'robes-exalted',name:'尊貴法袍',original:'Robes of the Exalted',slot:'胸部',spec:'resto',dungeon:'strath',source:'瑞文戴爾男爵 · 亡靈區',priority:'medium',method:'需求',certainty:'guide',ref:'resto'},
    {id:'devout-skirt',name:'虔誠長裙',original:'Devout Skirt',slot:'腿部',spec:'resto',dungeon:'strath',source:'瑞文戴爾男爵 · 亡靈區',priority:'high',method:'需求',certainty:'guide',ref:'resto',note:'先前清單誤列為通靈學院；Forever 攻略列為斯坦索姆。'},
    {id:'archivist-cape',name:'Archivist Cape of Healing',slot:'披風',spec:'resto',dungeon:'strath',source:'檔案管理員加爾福特 · 血色區',priority:'medium',method:'需求',certainty:'guide',ref:'resto'},
    {id:'gift-elven-magi',name:'精靈法師的禮物',original:'Gift of the Elven Magi',slot:'主手',spec:'resto',dungeon:'strath',source:'大十字軍達索漢 · 血色區',priority:'high',method:'需求',certainty:'guide',ref:'resto'},
    {id:'band-mending',name:'Band of Mending',slot:'戒指',spec:'resto',dungeon:'strath',source:'索索斯與賈林 · 血色區；需召喚道具',priority:'high',method:'特殊召喚',certainty:'guide',ref:'resto'},
    {id:'wildheart-gloves',name:'野性之心手套',original:'Wildheart Gloves',slot:'手套',spec:'resto',dungeon:'strath',source:'不可寬恕者 · 亡靈區',priority:'set',method:'需求',certainty:'guide',ref:'resto'},
    {id:'mask-unforgiven',name:'不可寬恕者的面具',original:'Mask of the Unforgiven',slot:'頭部',spec:'feral',dungeon:'strath',source:'不可寬恕者 · 亡靈區',priority:'medium',method:'需求',certainty:'guide',ref:'feral'},
    {id:'scarlet-mantle',name:'血色十字軍護肩',original:'Mantle of the Scarlet Crusade',slot:'肩部',spec:'resto',dungeon:'strath',source:'炮手威利 · 血色區',priority:'medium',method:'需求',certainty:'guide',ref:'resto'},
    {id:'dark-warder',name:"Dark Warder's Pauldrons",slot:'肩部',spec:'feral',dungeon:'brd',source:'守衛斯迪爾基斯',priority:'high',method:'需求',certainty:'guide',ref:'feral'},
    {id:'idol-ferocity',slot:'神像',spec:'feral',dungeon:'brd',source:'洛考爾（Lord Roccor） · 副本入口附近的監獄環道',priority:'medium',method:'需求',certainty:'guide',ref:'feral'},
    {id:'swiftwalker',name:'Swiftwalker Boots',slot:'腳部',spec:'feral',dungeon:'brd',source:'副本區域掉落；非指定 Boss',priority:'high',method:'區域掉落',certainty:'guide',ref:'feral'},
    {id:'blackveil',name:'Blackveil Cape',slot:'披風',spec:'feral',dungeon:'brd',source:'審訊官格斯塔恩',priority:'medium',method:'需求',certainty:'guide',ref:'feral'},
    {id:'ghostshroud',name:'Ghostshroud',slot:'頭部',spec:'feral',dungeon:'brd',source:'七賢之箱',priority:'medium',method:'寶箱',certainty:'guide',ref:'feral'},
    {id:'hand-justice',name:'正義之手',original:'Hand of Justice',slot:'飾品',spec:'feral',dungeon:'brd',source:'達格蘭・索瑞森大帝',priority:'medium',method:'需求',certainty:'guide',ref:'feral'},
    {id:'second-wind',name:'復甦之風',original:'Second Wind',slot:'飾品',spec:'resto',dungeon:'brd',source:'傀儡統帥阿格曼奇',priority:'medium',method:'需求',certainty:'guide',ref:'resto'},
    {id:'exalted-hands',name:'Hands of the Exalted Herald',slot:'手套',spec:'resto',dungeon:'brd',source:'茉艾拉公主',priority:'medium',method:'需求',certainty:'guide',ref:'resto'},
    {id:'eye-rend',name:'雷德之眼',original:'Eye of Rend',slot:'頭部',spec:'feral',dungeon:'ubrs',source:'雷德・黑手',priority:'high',method:'需求',certainty:'guide',ref:'feral'},
    {id:'blackhand-breadth',name:'黑手飾物',original:"Blackhand's Breadth",slot:'飾品',spec:'feral',dungeon:'ubrs',source:'達基薩斯相關任務；非 Boss 直接掉落',priority:'high',method:'任務',certainty:'guide',ref:'feral'},
    {id:'shadow-prowler',name:"Shadow Prowler's Cloak",slot:'披風',spec:'feral',dungeon:'ubrs',source:'達基薩斯將軍',priority:'medium',method:'需求',certainty:'guide',ref:'feral'},
    {id:'faith-healer',name:"Faith Healer's Boots",slot:'腳部',spec:'resto',dungeon:'ubrs',source:'雷德・黑手',priority:'medium',method:'需求',certainty:'guide',ref:'resto'},
    {id:'bleak-howler',name:'Bleak Howler Armguards',slot:'護腕',spec:'resto',dungeon:'lbrs',source:'奴役者基茲魯爾',priority:'medium',method:'需求',certainty:'guide',ref:'resto',note:'先前清單誤列為哈雷肯；Forever 攻略列為基茲魯爾。'},
    {id:'ogreseer-boots',name:'Ogreseer Tower Boots',slot:'腳部',spec:'resto',dungeon:'lbrs',source:'尖石領主法師',priority:'medium',method:'需求',certainty:'guide',ref:'resto'},
    {id:'tombstone',name:'墓碑胸甲',original:'Tombstone Breastplate',slot:'胸部',spec:'feral',dungeon:'scholo',source:'黑暗院長加丁',priority:'medium',method:'需求',certainty:'guide',ref:'feral'},
    {id:'death-clutch',name:"Death's Clutch",slot:'肩部',spec:'feral',dungeon:'scholo',source:'萊斯・霜語',priority:'medium',method:'需求',certainty:'guide',ref:'feral'},
    {id:'heart-fiend',name:'Heart of the Fiend',slot:'頸部',spec:'resto',dungeon:'scholo',source:'傳令官基爾圖諾斯',priority:'medium',method:'需求',certainty:'guide',ref:'resto'},
    {id:'soulwoven',name:'Soulwoven Drape',slot:'披風',spec:'resto',dungeon:'scholo',source:'維克圖斯',priority:'medium',method:'需求',certainty:'guide',ref:'resto'},
    {id:'staff-metanoia',name:'Staff of Metanoia',slot:'雙手武器',spec:'resto',dungeon:'scholo',source:'詹迪斯・巴羅夫',priority:'medium',method:'需求',certainty:'guide',ref:'resto'},
    {id:'penelope-rose',name:"Penelope's Rose",slot:'副手',spec:'resto',dungeon:'scholo',source:'傳令官基爾圖諾斯',priority:'medium',method:'需求',certainty:'guide',ref:'resto'},
    {id:'warpwood-bracers',name:'Warpwood Bracers',slot:'護腕',spec:'feral',dungeon:'dm',source:'厄運東 · Lethtendris’s Web 任務',priority:'high',method:'任務',certainty:'guide',ref:'feral'},
    {id:'royal-seal',name:'埃雷薩拉斯皇家徽記',original:"Royal Seal of Eldre'Thalas",slot:'飾品',spec:'resto',dungeon:'dm',source:'德魯伊職業書籍任務',priority:'high',method:'任務',certainty:'guide',ref:'resto'},
    {id:'mindtap',name:'Mindtap Talisman',slot:'飾品',spec:'resto',dungeon:'dm',source:'厄運西 · 卡雷迪斯鎮長',priority:'high',method:'需求',certainty:'guide',ref:'resto'},
    {id:'bracers-eclipse',name:'Bracers of the Eclipse',slot:'護腕',spec:'feral',dungeon:'dm',source:'厄運西 · 托塞德林王子',priority:'medium',method:'需求',certainty:'guide',ref:'feral'},
    {id:'emerald-ring',name:'Emerald Flame Ring',slot:'戒指',spec:'resto',dungeon:'dm',source:'厄運西 · 托塞德林王子',priority:'medium',method:'需求',certainty:'guide',ref:'resto'},
    {id:'gloves-restoration',name:'Gloves of Restoration',slot:'手套',spec:'resto',dungeon:'dm',source:'厄運東 · 奧茲恩',priority:'medium',method:'需求',certainty:'guide',ref:'resto'}
  ],
  // Weapon targets shown in the comparison guide, including battleground and world sources.
  comparisonGear: [
    {id:'unstoppable-force',slot:'雙手武器',spec:'feral',source:'奧特蘭克山谷崇拜 · 陣營軍需官',method:'聲望商人'},
    {id:'ice-barbed-spear',slot:'雙手武器',spec:'feral',source:'奧特蘭克山谷勝場任務獎勵',method:'任務'},
    {id:'lifegiver',slot:'副手',spec:'resto',source:'奧特蘭克山谷崇拜 · 陣營軍需官',method:'聲望商人'},
    {id:'brightwood-staff',slot:'雙手武器',spec:'resto',source:'世界掉落 · 可找拍賣場',method:'世界掉落'}
  ],
  tokens: [
    {id:'serenity',name:'平靜力場',original:'Serenity Field',slot:'飾品',spec:'resto',price:125,recommended:true,ref:'resto'},
    {id:'blessed-band',name:'祝福聖光指環',original:'Blessed Band of Light',slot:'戒指',spec:'resto',price:75,recommended:true,ref:'resto'},
    {id:'idol-synthesis',name:'Idol of Synthesis',slot:'神像',spec:'resto',price:50,recommended:true,ref:'resto'},
    {id:'howling-idol',slot:'神像',spec:'feral',price:50,recommended:false,ref:'feral'},
    {id:'shifters-belt',name:"Shifter's Belt",slot:'腰帶',spec:'feral',price:100,recommended:false,ref:'feral'},
    {id:'cutthroats-signet',name:"Cutthroat's Signet",slot:'戒指',spec:'feral',price:75,recommended:false,ref:'feral'},
    {id:'drape-recovery',name:'Drape of Recovery',slot:'披風',spec:'resto',price:75,recommended:false,ref:'resto'}
  ]
};
