// Sources are Forever-specific guide pages, checked 2026-12-01.
window.WOW_DATA = {
  isHordeGear: item => item.faction !== 'alliance',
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
    { id: 'dm', name: '厄運之槌', short: 'DM', detail: '東 / 西 / 北' },
    { id: 'blackmaw', name: '黑喉要塞', short: 'BH', detail: '艾薩拉 · Blackmaw Hold' },
    { id: 'shapers', name: '塑造者殿堂', short: 'ST', detail: '安戈洛環形山 · The Shaper’s Terrace' },
    { id: 'alcaz', name: '奧卡茲監獄', short: 'AP', detail: '塵泥沼澤 · Alcaz Prison' },
    { id: 'zf', name: '祖爾法拉克', short: 'ZF', detail: '塔納利斯 · 稀有首領' }
  ],
  // priority: high=主要目標, medium=順路, set=野性之心 T0 / T0.5 素材.
  // certainty: guide=Forever guide states source, check=prior checklist only; confirm in game.
  gear: [
    {"id": "timbermaw-tunic", "slot": "胸部", "spec": "feral", "method": "配方掉落", "source": "黑喉要塞 · Blackmaw Druid 掉製皮圖樣；成品可交易", "dungeon": "blackmaw", "priority": "medium", "certainty": "guide", "ref": "feral", "routeUrl": "https://www.wowhead.com/forever/item=252893", "guideNote": "Wowhead 推薦配裝和最高輸出配裝都選這件。",
      "steps": [
        "想直接換裝可找拍賣場成品，或找學過圖樣的製皮師。想刷圖樣則到艾薩拉的 Blackmaw Hold 打 Blackmaw Druid。",
        "備魔化皮 6、強力魔精 20、生命精華 20、Pristine Scale 10、熟化毛皮 4、符文線 10、Fel Leather 20。"
      ]
    },
    {"id": "dawn-armor", "slot": "胸部", "spec": "feral", "method": "配方掉落", "source": "厄運北 · 戈多克巨魔法師掉製皮圖樣；成品可交易", "dungeon": "dm", "priority": "medium", "certainty": "guide", "ref": "feral", "routeUrl": "https://www.wowhead.com/forever/item=252892", "guideNote": "製皮替代；敏捷 37、命中和致命一擊各 1%。",
      "steps": [
        "可買成品或找製皮師代工。自己刷圖樣時，到厄運北打戈多克巨魔法師（Gordok Ogre-Mage）。",
        "備魔化皮 6、守護之石 10、水之精華 20、Pristine Scale 10、熟化毛皮 4、符文線 10、Fel Leather 20。"
      ]
    },
    {"id": "defias-enforcers-chest", "slot": "胸部", "spec": "feral", "method": "區域掉落", "source": "奧卡茲監獄 · 迪菲亞傭兵等小怪／拍賣場", "dungeon": "alcaz", "priority": "medium", "certainty": "guide", "ref": "feral", "guideNote": "可交易的皮甲胸部過渡裝。",
      "steps": [
        "在奧卡茲監獄清迪菲亞傭兵等小怪。裝備後綁定，也可在拍賣場找成品。"
      ]
    },
    {"id": "plaguehound-leggings", "slot": "腿部", "spec": "feral", "method": "掉落待核", "source": "斯坦索姆小怪來源待實服核對；也可查拍賣場", "dungeon": "strath", "priority": "medium", "certainty": "check", "ref": "feral", "routeUrl": "https://foreverchanges.pro/item/18736/plaguehound-leggings", "guideNote": "敏捷 30、命中 1%；可按拍賣場價格決定。",
      "steps": [
        "優先查拍賣場成品。現有資料能核對 Forever 物品屬性，斯坦索姆小怪來源仍待核。"
      ]
    },
    {"id": "sandstalker-ankleguards", "slot": "腳部", "spec": "feral", "method": "需求", "source": "祖爾法拉克 · 稀有首領澤雷利斯（Zerillis）", "dungeon": "zf", "priority": "medium", "certainty": "guide", "ref": "feral", "guideNote": "敏捷 17；等高階鞋時可用。",
      "steps": [
        "進祖爾法拉克後留意澤雷利斯。這是稀有首領，沒有出現就沒有這趟的掉落機會。"
      ]
    },
    {"id": "mark-of-fordring", "slot": "頸部", "spec": "feral", "method": "副本任務前置", "source": "斯坦索姆血色區取畫；西瘟疫之地交 In Dreams", "dungeon": "strath", "priority": "medium", "certainty": "guide", "ref": "feral", "routeUrl": "https://www.wowhead.com/forever/quest=5944", "guideNote": "攻強 26、致命一擊 1%；可先戴到暗月護符。",
      "steps": [
        "52 級起到東瘟疫之地西側河邊找提里奧·弗丁。可先獨自做他給的三個野外任務（蝙蝠、腐肉蟲、瘟疫犬），再接救贖與後續任務。",
        "做到 Of Love and Family，先去凱爾達隆找畫家 Renfray，接到取畫任務（5848）後再組隊進斯坦索姆血色區。到檔案管理員加爾福特房間，點牆上的雙月畫作取畫，帶回給提里奧。",
        "接續找米蘭達取得偽裝，到西瘟疫之地壁爐谷找泰蘭·弗丁。接 In Dreams，護送泰蘭並留在現場等事件完成，再向提里奧交任務，選弗丁印記。護送段是精英任務，打不穩可找隊友。"
      ]
    },
    {"id": "flamebreak-talisman", "slot": "飾品", "spec": "feral", "method": "需求", "source": "黑喉要塞 · Unbound Spirit", "dungeon": "blackmaw", "priority": "medium", "certainty": "guide", "ref": "feral", "guideNote": "主動加敏捷；附近有元素生物時加成更大。"},
    {"id": "bolts-charged-eyeball", "slot": "飾品", "spec": "feral", "method": "需求", "source": "塑造者殿堂 · Bolt", "dungeon": "shapers", "priority": "medium", "certainty": "guide", "ref": "feral", "guideNote": "觸發可傷目標或自己，對恐龍傷害更高。"},
    {"id": "molten-heart-of-the-mountain", "slot": "飾品", "spec": "feral", "method": "配方掉落", "source": "黑石塔上層 · 烈焰衛士艾博希爾掉附魔公式", "dungeon": "ubrs", "priority": "medium", "certainty": "guide", "ref": "feral", "routeUrl": "https://www.wowhead.com/forever/item=249520", "guideNote": "主動加攻強，在火山地區加倍。",
      "steps": [
        "黑石塔上層打烈焰衛士艾博希爾取公式。附魔達 265 後，準備山脈之血 1、大地精華 1、小塊魔光碎片 3。",
        "成品拾取綁定，由角色本人製作。"
      ]
    },
    {"id": "beastslayers-trident", "slot": "雙手武器", "spec": "feral", "method": "任務", "source": "塑造者殿堂 · 部落任務 The Dark Crystal", "dungeon": "shapers", "priority": "medium", "certainty": "guide", "ref": "feral", "routeUrl": "https://www.wowhead.com/forever/quest=95926", "guideNote": "命中 1.6%；對野獸額外加攻強。",
      "steps": [
        "部落：55 級起到幽暗城皇家藥劑師協會找 Master Apothecary Faranell，接 The Dark Crystal（95926）。進副本的焦油坑，在 Achromatic Crystal 旁拾取 Drained Crystal Fragment。",
        "回幽暗城找 Faranell 交件，選獵獸者三叉戟。"
      ]
    },
    {"id": "behemoth-bones", "slot": "飾品", "spec": "feral", "method": "需求", "source": "黑喉要塞 · Blackmaw Behemoth", "dungeon": "blackmaw", "priority": "medium", "certainty": "guide", "ref": "feral", "guideNote": "Wowhead 推薦配裝飾品；常駐攻強 34。"},
    {"id": "wristguards-of-renown", "slot": "護腕", "spec": "feral", "method": "需求", "source": "黑石深淵皇座廳 · 達格蘭·索瑞森大帝", "dungeon": "brd", "priority": "medium", "certainty": "guide", "ref": "feral", "guideNote": "副本掉落的力量、敏捷護腕。"},
    {"id": "heart-of-wyrmthalak", "slot": "飾品", "spec": "feral", "method": "需求", "source": "黑石塔下層尾王 · 維姆薩拉克", "dungeon": "lbrs", "priority": "medium", "certainty": "guide", "ref": "feral", "guideNote": "攻擊有機會觸發火焰傷害，對獸人效果更強。"},
    {"id": "counterattack-lodestone", "slot": "飾品", "spec": "feral", "method": "寶箱", "source": "厄運北 · 戈多克貢品（Mizzle the Crafty）", "dungeon": "dm", "priority": "medium", "certainty": "guide", "ref": "feral", "guideNote": "攻強 30，對機械生物加倍。",
      "steps": [
        "組隊走貢品路線，盡量讓可略過的守衛活著。打倒戈多克大王後，與狡猾的米茲勒交談，再開戈多克貢品箱。"
      ]
    },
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
    {"id": "outlaws-collar", "slot": "頭部", "spec": "feral", "method": "製作", "source": "製皮 300；成品可交易，圖樣取得待確認", "routeUrl": "https://www.wowhead.com/forever/item=279302", "guideNote": "想跳過 T0.5 任務時可比較成品價格。",
      "steps": [
        "可先查拍賣場成品或問製皮師。圖樣來源仍待確認。",
        "已學圖樣的製皮師需準備 Malleable Essence of Nature 3、魔皮（Fel Hide）2、魔化皮革（Fel Leather）22。"
      ]
    },
    {"id": "highlanders-leather-shoulders", "faction": "alliance", "slot": "肩部", "spec": "feral", "method": "聲望商人", "source": "聯盟 · 阿拉希盆地 · 阿拉索聯軍崇拜", "guideNote": "聯盟版；與部落版本同定位。",
      "steps": [
        "單排阿拉希盆地並累積阿拉索聯軍聲望。到崇拜後，在阿拉希高地避難谷地找軍需官買 60 級皮甲肩。"
      ]
    },
    {"id": "defilers-leather-shoulders", "slot": "肩部", "spec": "feral", "method": "聲望商人", "source": "部落 · 阿拉希盆地 · 污染者崇拜", "guideNote": "阿拉希盆地崇拜皮甲肩。",
      "steps": [
        "單排阿拉希盆地並累積污染者聲望。到崇拜後，在阿拉希高地落錘鎮附近找軍需官買 60 級皮甲肩。"
      ]
    },
    {"id": "cloak-of-the-honor-guard", "faction": "alliance", "slot": "披風", "spec": "feral", "method": "聲望商人", "source": "聯盟 · 阿拉索聯軍崇拜 · 避難谷地", "guideNote": "攻強 34；部落對應亡靈衛兵披風。",
      "steps": [
        "單排阿拉希盆地。阿拉索聯軍達崇拜後，找避難谷地的軍需官買披風。"
      ]
    },
    {"id": "deathguards-cloak", "slot": "披風", "spec": "feral", "method": "聲望商人", "source": "部落 · 污染者崇拜 · 落錘鎮附近", "guideNote": "常駐攻強 34。",
      "steps": [
        "單排阿拉希盆地。污染者達崇拜後，找落錘鎮附近的軍需官買披風。"
      ]
    },
    {"id": "deepfury-bracers", "slot": "護腕", "spec": "feral", "method": "世界掉落", "source": "世界稀有掉落／拍賣場", "guideNote": "容易確認價位的敏捷護腕。",
      "steps": [
        "可交易。拍賣場可用深怒護腕或 Deepfury Bracers 搜尋，沒有指定首領。"
      ]
    },
    {"id": "panic-hands", "slot": "手套", "spec": "feral", "method": "野外精英任務", "source": "艾薩拉 · Deadliest Catch", "routeUrl": "https://www.wowhead.com/forever/quest=91611", "guideNote": "13 力量和 13 敏捷；與劣化帽是同一任務的擇一獎勵。",
      "steps": [
        "先到艾薩拉瓦羅莫克找 Kurll，做釣魚前置 Winter Frontier Fishery，再接 Deadliest Catch。",
        "到艾薩拉北岸或南岸外的深水打 Mammoth Shark，取肉後回原 NPC 選恐慌之手。精英不好打時可找隊友。"
      ]
    },
    {"id": "might-of-the-timbermaw", "slot": "腰帶", "spec": "feral", "method": "製作", "source": "木喉要塞圖樣 · 製皮或拍賣場", "routeUrl": "https://www.wowhead.com/forever/item=19326", "guideNote": "力量 21 和敏捷 14；可交易的腰帶。",
      "steps": [
        "可直接買成品或請製皮師代工。想自製，可在費伍德森林打死木熊怪刷木喉要塞聲望，達尊敬後到木喉隧道找 Meilosh 買圖樣。"
      ]
    },
    {"id": "outriders-leather-pants", "slot": "腿部", "spec": "feral", "method": "聲望商人", "source": "部落 · 戰歌峽谷 · 戰歌偵察騎兵崇拜", "guideNote": "部落版；也有額外護甲。",
      "steps": [
        "單排戰歌峽谷刷聲望。到崇拜後，在貧瘠之地找 Kelm Hargunth，購買 60 級皮甲腿。"
      ]
    },
    {"id": "sentinels-leather-pants", "faction": "alliance", "slot": "腿部", "spec": "feral", "method": "聲望商人", "source": "聯盟 · 戰歌峽谷 · 銀翼哨兵崇拜", "guideNote": "聯盟版；與部落版本同定位。",
      "steps": [
        "單排戰歌峽谷刷聲望。到崇拜後，在梣谷找 Illiyana Moonblaze，購買 60 級皮甲腿。"
      ]
    },
    {"id": "mongoose-boots", "slot": "腳部", "spec": "feral", "method": "製作", "source": "製皮 · 拍賣場成品或代工", "routeUrl": "https://www.wowhead.com/forever/item=18507", "guideNote": "敏捷 23；可交易的鞋。",
      "steps": [
        "可買成品，或備硬甲皮 12、空氣精華 6、黑鑽石 4、熟化毛皮 2、符文線 4 找製皮師。"
      ]
    },
    {"id": "protectors-band", "faction": "alliance", "slot": "戒指", "spec": "feral", "method": "聲望商人", "source": "聯盟 · 戰歌峽谷 · 銀翼哨兵尊敬", "guideNote": "聯盟版；可搭配另一枚戒指。",
      "steps": [
        "單排戰歌峽谷刷到銀翼哨兵尊敬，到梣谷找 Illiyana Moonblaze。確認是需求等級 58 的戒指。"
      ]
    },
    {"id": "legionnaires-band", "slot": "戒指", "spec": "feral", "method": "聲望商人", "source": "部落 · 戰歌峽谷 · 戰歌偵察騎兵尊敬", "guideNote": "部落版；可搭配另一枚戒指。",
      "steps": [
        "單排戰歌峽谷刷到戰歌偵察騎兵尊敬，到貧瘠之地找 Kelm Hargunth。確認是需求等級 58 的戒指。"
      ]
    },
    {"id": "cleansed-vilebranch-medallion", "faction": "alliance", "slot": "飾品", "spec": "feral", "method": "任務", "source": "聯盟 · 辛特蘭 · 拯救沙普比克", "routeUrl": "https://www.wowhead.com/forever/quest=2994", "guideNote": "森林和草原內的攻強加成為平時三倍。",
      "steps": [
        "接續聯盟沙普比克任務鏈。到辛特蘭辛薩羅頂部，打邪惡祭司海克斯（Vile Priestess Hexx）取鑰匙。",
        "到附近洞穴後方開籠救出沙普比克，再交任務領勳章。路上有成群精英；無法單刷時找隊友。"
      ]
    },
    {"id": "rune-of-the-guard-captain", "slot": "飾品", "spec": "feral", "method": "任務", "source": "部落 · 辛特蘭 · 惡齒村衛兵隊長", "routeUrl": "https://www.wowhead.com/forever/quest=7862", "guideNote": "在森林和草原內的攻強加成為平時三倍。",
      "steps": [
        "到辛特蘭惡齒村找 Primal Torntusk 接 Job Opening: Guard Captain of Revantusk Village。",
        "到辛薩羅擊殺任務指定的四種邪枝怪，各 20 隻，再回村交任務。怪多且密集，單刷太慢時可組隊。"
      ]
    },
    {"id": "highborne-research-tablet", "faction": "alliance", "slot": "飾品", "spec": "feral", "method": "任務", "source": "聯盟 · 艾薩拉 · Your Final Reward", "routeUrl": "https://www.wowhead.com/forever/quest=89053", "guideNote": "觸發秘法傷害，對納迦和薩特加倍。",
      "steps": [
        "從 Making Contact 開始，接續完成薩莉亞（Saria）的高等精靈石板相關任務。",
        "到 Your Final Reward 跟隨薩莉亞，完成紀念碑事件並擊敗 Lady Sesspira，再交任務。"
      ]
    },
    {"id": "legionite-glaive", "slot": "雙手武器", "spec": "feral", "method": "製作", "source": "本人鍛造 300 · 補給陣營設計圖", "routeUrl": "https://www.foreverdb.app/en/forever/items/251471/plans-legionite-glaive", "guideNote": "命中 1%、攻強 54；適合已練鍛造的角色。",
      "steps": [
        "到貧瘠之地的杜洛塔補給營地找 Gor’mak 查設計圖。資料庫列價為 120 點商人好感度，台服以商人視窗為準。",
        "學會後由本人鍛造。準備 Legionite Bar 15、Heavy Thorium Bar 8、Azerothium Bar 10、Torbernite 4、Death Lotus 1。成品拾取綁定。"
      ]
    },
    {"id": "don-julios-band", "slot": "戒指", "spec": "feral", "method": "聲望商人", "source": "奧特蘭克山谷 · 己方聲望崇拜", "guideNote": "與真幣戒指可一起裝備，適合和無堅不摧之力一起刷聲望。",
      "steps": [
        "可單排奧山，跟隊拿塔、墓地、礦坑等目標。霜狼氏族達崇拜後，向奧特蘭克山脈的 Jekyll Flandring 用金幣買。"
      ]
    },
    {"id": "ring-of-natures-cycles", "slot": "戒指", "spec": "resto", "method": "任務", "source": "海加爾山 · Work Well Done", "routeUrl": "https://www.wowhead.com/forever/quest=93848", "guideNote": "精神 14、治療 20；在兩枚首選戒指到手前可用。",
      "steps": [
        "54 級起可在海加爾山推進 Ketharas 的野外任務線。完成前置後接 The Staff of the Mountain，把法杖交給永恆之巔的 Tiala Whitemane，再做 Paying Back the Pact。",
        "接 Ve’han’s Fall 後去諾達希爾旅舍，先對 Ve’han Talongrasp 使用任務給的法杖，解除他的保護再開打。",
        "打完向 Tiala 交件，接 Work Well Done，回 Ketharas 選自然循環戒指。"
      ]
    },
    {"id": "darkmoon-card-blue-dragon", "slot": "飾品", "spec": "resto", "method": "活動兌換", "source": "暗月野獸套牌 · Wowhead 攻略標為尚未開放", "guideNote": "回魔向的 Great 候選，攻略目前未列為可刷。",
      "steps": [
        "先查看台服活動是否已開放野獸套牌與兌換任務，再考慮收卡。"
      ]
    },
    {"id": "mystic-mushroom", "slot": "神像", "spec": "resto", "method": "製作", "source": "本人附魔 130 · 陣營補給商人", "routeUrl": "https://www.wowhead.com/forever/item=249476", "guideNote": "常駐精神提高 5%；適合看重續航的治療配置。",
      "steps": [
        "交已填滿的補給箱累積 45 點商人好感度。到貧瘠之地十字路口附近找 Beneris 買公式。",
        "準備小塊閃光碎片 1、強效魔法精華 2、奇異之塵 5、Red-speckled Mushroom 1，由本人製作。"
      ]
    },
    {id:'unstoppable-force',slot:'雙手武器',spec:'feral',source:'奧特蘭克山谷崇拜 · 陣營軍需官',method:'聲望商人'},
    {id:'ice-barbed-spear',slot:'雙手武器',spec:'feral',source:'奧特蘭克山谷勝場任務獎勵',method:'任務'},
    {id:'lifegiver',slot:'副手',spec:'resto',source:'奧特蘭克山谷崇拜 · 陣營軍需官',method:'聲望商人'},
    {id:'brightwood-staff',slot:'雙手武器',spec:'resto',source:'世界掉落 · 可找拍賣場',method:'世界掉落'}
  ],
  tokens: [
    {"id": "howlers-furs", "slot": "披風", "spec": "feral", "method": "真幣兌換", "price": 75, "recommended": false, "ref": "feral", "guideNote": "命中 1%、攻強 28；以 75 枚真幣購入。"},
    {"id": "adaptive-combat-assistant", "equipGroup": "undermine-trinkets", "slot": "飾品", "spec": "feral", "method": "真幣兌換", "price": 125, "recommended": false, "ref": "feral", "guideNote": "降低被閃躲與招架的機率；與其他同類真幣飾品共用唯一裝備限制。"},
    {"id": "caretakers-cord", "slot": "腰帶", "spec": "resto", "method": "真幣兌換", "price": 100, "recommended": false, "ref": "resto", "guideNote": "100 枚真幣；治療、精神與耐力兼具。"},
    {id:'serenity',equipGroup:'undermine-trinkets',name:'平靜力場',original:'Serenity Field',slot:'飾品',spec:'resto',price:125,recommended:true,ref:'resto'},
    {id:'blessed-band',name:'祝福聖光指環',original:'Blessed Band of Light',slot:'戒指',spec:'resto',price:75,recommended:true,ref:'resto'},
    {id:'idol-synthesis',name:'Idol of Synthesis',slot:'神像',spec:'resto',price:50,recommended:true,ref:'resto'},
    {id:'howling-idol',slot:'神像',spec:'feral',price:50,recommended:false,ref:'feral'},
    {id:'shifters-belt',name:"Shifter's Belt",slot:'腰帶',spec:'feral',price:100,recommended:false,ref:'feral'},
    {id:'cutthroats-signet',name:"Cutthroat's Signet",slot:'戒指',spec:'feral',price:75,recommended:false,ref:'feral'},
    {id:'drape-recovery',name:'Drape of Recovery',slot:'披風',spec:'resto',price:75,recommended:false,ref:'resto'}
  ]
};
