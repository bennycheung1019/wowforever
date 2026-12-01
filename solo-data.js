(() => {
  'use strict';
  const {gear, comparisonGear, isHordeGear} = window.WOW_DATA;
  const wowhead = 'https://www.wowhead.com/forever/';
  const darkmoonGuide = wowhead + 'guide/darkmoon-faire-event-overview-guide';
  const darkmoonSteps = [
    '平時可到希利蘇斯打石鞭蠍收發光的蠍血。若想省刷怪時間，可比較拍賣場上的蠍血、厚重砂輪等交任務材料。',
    '馬戲團開放時，每 10 份蠍血交給 Yebb Neblegear 換 20 張獎券。也可每 8 個厚重砂輪交給 Kerri Hicks 換 20 張。先試交一批，確認角色可接續交件再大量收材料。'
  ];
  const exchangeDarkmoon = '存到 1,200 張獎券後，找 Gelvas Grimegate 換裝。馬戲團在艾爾文森林（41.5, 68.9）或莫高雷（37.3, 37.7）輪替，出門前看遊戲內行事曆。';
  const darkspearGuide = 'https://worldofwarcraft.blizzard.com/en-us/news/24307308/battle-for-the-darkspear-islands-in-world-of-warcraft-forever';
  const darkspearQueue = '到主城找戰場軍官，單排「暗矛群島」。進場後跟隊佔點、搶中央旗；也可在己方營地接戰場任務，交榮譽獎章換聲望。';
  const soloGear = [
    {
      id:'theramore-gloves', slot:'手套', spec:'feral', faction:'alliance', method:'聲望商人',
      source:'聯盟 · 暗矛群島 · 塞拉摩遠征軍崇拜', routeUrl:darkspearGuide,
      steps:[darkspearQueue,'塞拉摩遠征軍達崇拜後，到貧瘠之地北方城堡（約 63.4, 58.6）找 Bryanna Embreeze，用金幣買需要 60 級的版本（物品等級 65）。']
    },
    {
      id:'raider-gloves', slot:'手套', spec:'feral', method:'聲望商人',
      source:'部落 · 暗矛群島 · 暗矛劫掠者崇拜', routeUrl:darkspearGuide,
      steps:[darkspearQueue,'暗矛劫掠者達崇拜後，到貧瘠之地棘齒城北方（約 65.0, 34.6）找 Creeg Bothunk，用金幣買需要 60 級的版本（物品等級 65）。']
    },
    {
      id:'timbermaw-brawlers', slot:'手套', spec:'feral', method:'製作',
      source:'木喉要塞圖樣 · 製皮或拍賣場', routeUrl:wowhead + 'item=19327',
      steps:[
        '可直接在主城拍賣場找木喉作戰手套（Timbermaw Brawlers），也可備料找已學圖樣的製皮師代工。',
        '備魔化皮 8、強力魔精（Powerful Mojo）6、生命精華 6、熟化毛皮 2、鐵網蛛絲 2。',
        '若要自製，將製皮練到 295、木喉要塞聲望升到崇敬，再到費伍德森林北端的木喉隧道找 Meilosh 買圖樣。'
      ]
    },
    {
      id:'darkmoon-amulet', slot:'頸部', spec:'feral', method:'活動兌換',
      source:'希利蘇斯刷蠍血 → 暗月馬戲團', routeUrl:darkmoonGuide,
      steps:[...darkmoonSteps, exchangeDarkmoon]
    },
    {
      id:'darkmoon-orb', slot:'頸部', spec:'resto', method:'活動兌換',
      source:'希利蘇斯刷蠍血 → 暗月馬戲團', routeUrl:darkmoonGuide,
      steps:[...darkmoonSteps, exchangeDarkmoon]
    },
    {
      id:'warbear-woolies', slot:'腿部', spec:'feral', method:'製作',
      source:'費伍德森林刷熊 → 木喉要塞或拍賣場', routeUrl:wowhead + 'item=20254',
      steps:[
        '到費伍德森林找怒爪灰熊（Angerclaw Grizzly），打怪並剝皮，收戰熊皮與硬甲皮。需要的皮料也可以從拍賣場買。',
        '備好硬甲皮 24、戰熊皮 14、符文線 1。自製需部族製皮 260，並與木喉要塞達友善，向洞內 Meilosh 買圖樣。',
        '成品可交易。沒有部族製皮時，可帶材料找已學圖樣的製皮師，或直接找拍賣場成品。'
      ]
    },
    {
      id:'idol-dream', slot:'神像', spec:'feral', method:'製作',
      source:'商人好感度買公式 → 營地秘法熔爐自製', routeUrl:wowhead + 'item=249529',
      steps:[
        '交已填滿的補給箱累積 240 點商人好感度，並做工匠委託等任務，把杜洛塔補給陣營聲望升到尊敬。到貧瘠之地十字路口附近找 Beneris 買公式。',
        '角色需附魔 300、符文奧金棒及營地秘法熔爐。備大塊魔光碎片 2、強效不滅精華 4、幻影之塵 6、翠綠染料 8、洋紅染料 4、天藍染料 2、星木 4。',
        '可在拍賣場買秘法熔爐，在營火旁放置，或使用其他玩家放置的熔爐。成品拾取綁定，必須由你的德魯伊親手製作。'
      ]
    },
    {
      id:'mooncloth-shoulders', slot:'肩部', spec:'resto', method:'製作',
      source:'主城拍賣場備料 → 裁縫製作', routeUrl:wowhead + 'item=14507',
      steps:[
        '準備符文布卷 5、月布 5、符文線 1。可在主城拍賣場買前兩項，裁縫材料商可買線。',
        '有裁縫 275 與圖樣可自製。也可找已學圖樣的裁縫代工，或直接買成品。這是等治療版 T0.5 肩膀期間的選擇。'
      ]
    },
    {
      id:'hide-wild', slot:'披風', spec:'resto', method:'製作',
      source:'備材料 → 部族製皮製作或拍賣場', routeUrl:wowhead + 'item=18518',
      steps:[
        '備硬甲皮 30、生命精華 12、水之精華 10、幼蟲酸液 8、熟化毛皮（Cured Rugged Hide）3、符文線 8。',
        '有剝皮可先刷硬甲皮；其餘可在主城拍賣場收。自製需要部族製皮 300 與圖樣，成品可交易，也可找已學圖樣的製皮師代工。',
        '想親自刷圖樣，可安排厄運北，救出地精諾特後開他的箱子。單人備料或買成品都可以先從拍賣場開始。'
      ]
    },
    {
      id:'sash-mercy', slot:'腰帶', spec:'resto', method:'世界掉落',
      source:'世界稀有掉落 · 拍賣場查成品', routeUrl:wowhead + 'item=14553',
      steps:[
        '這是裝備綁定的稀有世界掉落。想單人補腰帶時，先在主城拍賣場用繁中名稱或 Sash of Mercy 查成品。',
        '可以邊做高等級野外任務邊留意掉落。沒有指定首領或保證掉落點；有時間再碰運氣。'
      ]
    },
    {
      id:'bad-hat', slot:'頭部', spec:'resto', method:'野外精英任務',
      source:'艾薩拉 · Deadliest Catch', routeUrl:wowhead + 'quest=91611',
      steps:[
        '先學釣魚，到艾薩拉瓦羅莫克找 Kurll，完成 Winter Frontier Fishery 等前置。前置可在拍賣場買 10 份 Raw Winter Squid。',
        '接 Deadliest Catch 後，到艾薩拉北岸或南岸外的深水找 Mammoth Shark。可用水棲形態趕路，開打前留意呼吸、周圍巡邏及撤退路線。',
        '這是精英挑戰。擊敗後帶 Mammoth Shark Steak 回 Kurll 處，選劣化帽。打不過就找一位隊友。'
      ]
    }
  ];
  window.WOW_DATA.soloGear = soloGear;
  const soloItems = new Map([...gear, ...comparisonGear, ...soloGear].map(item => [item.id,item]));
  const reusableRoutes = {
    pvp: [
      'unstoppable-force','ice-barbed-spear','lifegiver','highlanders-leather-shoulders','defilers-leather-shoulders',
      'cloak-of-the-honor-guard','deathguards-cloak','outriders-leather-pants','sentinels-leather-pants',
      'protectors-band','legionnaires-band','don-julios-band'
    ],
    quest: ['ring-of-natures-cycles','highborne-research-tablet'],
    craft: ['outlaws-collar','might-of-the-timbermaw','mongoose-boots','legionite-glaive','mystic-mushroom'],
    market: ['deepfury-bracers','plaguehound-leggings','defias-enforcers-chest'],
    elite: ['panic-hands','cleansed-vilebranch-medallion','rune-of-the-guard-captain']
  };
  window.WOW_SOLO_ROUTES = [
    ...soloGear.map(item => ({
      id:item.id,
      group:({'活動兌換':'event','製作':'craft','世界掉落':'market','野外精英任務':'elite','聲望商人':'pvp'})[item.method],
      place:item.source
    })),
    {
      id:'brightwood-staff', group:'market',
      steps:['在主城拍賣場搜尋亮木法杖或 Glowing Brightwood Staff，先比較價格與目前武器。這是稀有裝綁世界掉落，沒有指定刷點。']
    },
    {
      id:'wildheart-bracers', specs:['feral','resto'], group:'market', place:'主城拍賣場 → T0.5 護腕前置',
      steps:['野性之心護腕是裝備綁定，可在主城拍賣場找成品。自己打小怪的路線在通靈學院與斯坦索姆，安排到副本清單。','58 級起到奧格瑪找莫克瓦爾接任務，再去希利蘇斯打蜘蛛或蠍子，收 15 份毒液樣本。','帶樣本、野性之心護腕和 20 金回去交件，依專精選近戰版或治療版。']
    },
    {id:'timbermaw-tunic', group:'craft', place:'拍賣場成品或製皮代工 · 自刷圖樣需進黑喉要塞'},
    {id:'dawn-armor', group:'craft', place:'拍賣場成品或製皮代工 · 自刷圖樣需進厄運北'},
    {id:'mark-of-fordring', group:'prep', place:'東瘟疫之地可先接任務 · 中途需進斯坦索姆血色區'},
    ...Object.entries(reusableRoutes).flatMap(([group, ids]) => ids.map(id => ({id, group})))
  ].filter(route => isHordeGear(soloItems.get(route.id)));
})();
