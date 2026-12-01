(() => {
  'use strict';
  const {gear, tokens, comparisonGear, soloGear, sources} = window.WOW_DATA;
  const {upgrades} = window.WOW_SET;
  const wowhead = 'https://www.wowhead.com/forever/';
  const kirtonos = [
    '55 級起在西瘟疫之地凱爾達隆、通靈學院入口外找伊娃·薩克霍夫。先殺瑟爾林·卡斯迪諾夫醫生並燒毀兩具遺骸，回伊娃交任務。',
    '接下一步，打詹迪斯·巴羅夫，取卡斯迪諾夫的恐懼之袋。交給伊娃，接傳令官基爾圖諾斯並取得無辜者之血。',
    '在通靈學院內陽台的火盆放入無辜者之血，擊敗召出的基爾圖諾斯。只刷掉落時可請有血的隊友召喚。'
  ];
  const avQueue = '可獨自向戰場軍官排隊，配對後加入己方戰場隊伍。聯盟可到暴風城找 Thelman Slatefist，部落可到奧格瑪找 Kartra Bloodsnarl。';
  const avVendor = [
    avQueue,
    '跟隊拿塔、墓地、礦坑並擊殺中尉，累積己方聲望至崇拜（聯盟雷矛衛隊／部落霜狼氏族）。Forever 11 月 25 日調整後，這些目標給的聲望提高，敵方將軍擊殺給的聲望降低。',
    '崇拜後到奧特蘭克山脈戰場入口附近找軍需官，用金幣購買。聯盟找 Thanthaldis Snowgleam，部落找 Jekyll Flandring。實付金額以商人視窗為準。'
  ];
  const sevenChest = [
    '黑石深淵走深層路線，過弗萊拉斯大使及鑄造廠後進七賢房。向杜姆雷爾（Doom’rel）發起挑戰。',
    '依序打完七個矮人幽靈，再開房內生成的七賢之箱。'
  ];
  const letHersWeb = [
    '54 級起，聯盟到菲拉斯羽月要塞（約 30, 46）找 Latronicus Moonspear，部落到莫沙徹營地（約 76, 43）找 Talo Thornhoof 接蕾瑟塔蒂絲的網。',
    '到厄運之槌東區擊敗蕾瑟塔蒂絲並拾取她的網，再回原接任務的 NPC 選獎勵。'
  ];
  const routes = {
    'howling-idol': {routeUrl:wowhead + 'item=272427'},
    'unstoppable-force': {routeUrl:sources.alterac, steps:avVendor},
    'lifegiver': {routeUrl:sources.alterac, steps:avVendor},
    'ice-barbed-spear': {
      routeUrl:wowhead + 'item=19106',
      steps:[
        '58 級起，先在奧特蘭克山谷入口接奧特蘭克之戰前置。聯盟找 Prospector Stonehewer，部落找 Voggah Deathgrip。',
        avQueue,
        '跟隊擊敗敵方將軍（聯盟打德雷克塔爾，部落打范達爾），交前置後接雷矛英雄（聯盟）或霜狼英雄（部落）。若入口 NPC 沒提供後續，到戰場內己方將軍房查看。',
        '從英雄任務的武器獎勵中選冰刺長矛。'
      ]
    },
    'bonecrusher': {
      routeUrl:wowhead + 'quest=7462',
      steps:[
        '56 級起，到厄運之槌西區高等精靈庭院二樓找辛德拉古靈，先接 The Madness Within。',
        '清掉守護水晶塔的小怪，擊敗伊莫塔爾和托塞德林王子，回辛德拉古靈交任務。',
        '接「辛德拉的寶藏」，在厄運西圖書館開辛德拉的寶藏，選折骨者。'
      ]
    },
    'grand-crusader-hammer': {
      steps:['走斯坦索姆正門的血色十字軍路線，打血色區尾王達索漢。打到他變成巴納札爾後完成戰鬥，查看首領戰利品。']
    },
    'lorespinner': {routeUrl:wowhead + 'item=18491', steps:letHersWeb},
    'hammer-grace': {routeUrl:wowhead + 'object=169243', steps:sevenChest},
    'band-mending': {
      source:'血色區 · 達索漢；或索索斯與賈林的遺物箱',
      method:'掉落／召喚寶箱',
      routeUrl:wowhead + 'object=181083',
      steps:[
        '一般路線是打斯坦索姆血色區尾王達索漢／巴納札爾。Forever 物品頁列有達索漢的直接掉落紀錄。',
        '另一路線需要隊員持有 T0.5 左／右護符任務的召喚火盆（任務須指定這對兄妹），或完成任務鏈後的永久火盆。',
        '在血色區尾王巴納札爾的房間使用火盆。擊敗索索斯與賈林後，開兩人留下的遺物箱。'
      ]
    },
    'ghostshroud': {routeUrl:wowhead + 'object=169243', steps:sevenChest},
    'blackhand-breadth': {
      source:'聯盟：達基薩斯將軍任務；部落：雷德·黑手任務',
      routeUrl:wowhead + 'item=13965',
      steps:[
        '聯盟：擊敗黑石塔下層尾王維姆薩拉克，拾取達基薩斯將軍的命令並右鍵接任務。到燃燒平原摩根的崗哨找麥克斯韋爾元帥，接續任務，打黑石塔上層尾王達基薩斯再回去交。',
        '部落：到奧格瑪找索爾，完成與伊崔格交談的前置，接「為了部落！」。在黑石塔上層擊敗雷德·黑手，帶他的頭回索爾處。',
        '交任務時選「黑手飾物」，獎勵三選一。'
      ]
    },
    'penelope-rose': {
      source:'伊娃·薩克霍夫 · 傳令官基爾圖諾斯任務獎勵',
      method:'任務／召喚', routeUrl:wowhead + 'quest=5384',
      steps:[...kirtonos.slice(0,2),'回本內陽台，用無辜者之血點燃火盆並擊敗基爾圖諾斯。回伊娃交任務，選「波尼的玫瑰」。']
    },
    'heart-fiend': {
      method:'特殊召喚', routeUrl:wowhead + 'quest=5384',
      steps:[...kirtonos,'「惡魔之心」是召出的首領掉落，殺完後查看戰利品。']
    },
    'warpwood-bracers': {routeUrl:wowhead + 'item=270124', steps:letHersWeb},
    'royal-seal': {
      routeUrl:wowhead + 'quest=7506',
      steps:['取得德魯伊職業書《翡翠夢境》（厄運之槌掉落，可向玩家或拍賣場買）。54 級起在背包右鍵讀書接任務。','找厄運之槌圖書館的博學者 Javon 交書。可走西區前往圖書館，或從北區帶新月鑰匙走捷徑；鑰匙可在東區追捕普希林取得。']
    },
    'swiftwalker': {
      source:'茉艾拉·銅鬚公主／索瑞森高階女祭司',
      method:'需求', routeUrl:wowhead + 'item=12553',
      steps:['快到黑石深淵尾王時先跟隊伍說明要刷鞋；若有人做救公主的任務，會需要讓她活著。刷鞋時把公主或同位置的索瑞森高階女祭司列為擊殺目標。']
    },
    'exalted-hands': {
      source:'茉艾拉·銅鬚公主／索瑞森高階女祭司',
      routeUrl:wowhead + 'item=12554',
      steps:['進黑石深淵皇座廳打尾王組合。刷手套需要擊殺茉艾拉或同位置的索瑞森高階女祭司；有隊友要救公主時，開打前先確認。']
    },
    'archivist-cape': {
      routeUrl:wowhead + 'item=13386',
      steps:['走斯坦索姆血色區，打檔案管理員加爾福特。披風有隨機詞綴；撿前確認額外效果是治療。提示框顯示基礎屬性，實際加成須看掉落詞綴。']
    },
    'mask-unforgiven': {source:'不可寬恕者 · 正門路線', routeUrl:wowhead + 'guide/stratholme-live-side-dungeon-overview-location-rewards'},
    'gift-elven-magi': {source:'血色區尾王 · 大十字軍達索漢／巴納札爾', routeUrl:wowhead + 'item=13360'},
    'ogreseer-boots': {
      source:'尖石首席法師 · 稀有首領',
      routeUrl:wowhead + 'item=13282',
      steps:['走黑石塔下層，留意尖石食人魔區域的稀有怪 Spirestone Lord Magus。副本沒刷出他時，這趟沒有這個掉落機會。']
    },
    'soulwoven': {
      routeUrl:wowhead + 'quest=4771',
      steps:['在通靈學院打血骨傀儡拿觀察室鑰匙，進觀察室找維克圖斯。','若隊友有「黎明先鋒」（Dawn’s Gambit）的任務道具，可在觀察室內使用，再清場擊敗維克圖斯。披風列為首領掉落，任務本身是另一項獎勵。']
    }
  };
  for (const item of [...gear, ...tokens, ...upgrades, ...comparisonGear, ...soloGear]) {
    const details = window.WOW_ITEM_DETAILS[item.id];
    Object.assign(item, {name:details.name, original:details.english, ...routes[item.id]});
    item.itemUrl = wowhead + `item=${details.id}`;
    if (item.price) {
      item.routeUrl ||= sources.coins;
      item.steps = [`存夠 ${item.price} 枚真幣後，到荊棘谷藏寶海灣（28.4, 75.8）找 Pix Xizzix，開商人視窗確認品項與價格再兌換。`];
    }
  }
})();
