(function () {
  "use strict";

  const CITIES = {
    hangzhou: {
      id: "hangzhou",
      name: "杭州",
      x: 425,
      y: 92,
      lx: 438,
      ly: 88,
      anchor: "start",
      province: "浙江",
      temp: "2°C ~ 10°C",
      score: 5,
      keyword: "杭州",
      role: "出发 / 返程终点",
      highlights: ["12/31 傍晚 18:30–19:30 吃过晚饭出发，完美避开晚高峰并卡位宝宝入睡点。"],
      food: "出发前在杭州给娃吃清淡热乎的晚饭，备好路上温水、水果和防漏零食。",
      tip: "建议两家提前加满油/充满电，确认安全座椅 ISOFIX 卡扣牢固。"
    },
    jinhua: {
      id: "jinhua",
      name: "金华",
      x: 360,
      y: 192,
      lx: 344,
      ly: 195,
      anchor: "end",
      province: "浙江",
      temp: "3°C ~ 11°C",
      score: 4,
      keyword: "金华服务区",
      role: "东线过境通道",
      highlights: ["长深/沪昆高速枢纽，若 12/31 晚出发偏晚，可在此就近休整或住一晚。"],
      food: "金华酥饼、金华火腿煲（大人解馋）。",
      tip: "元旦前夜 20:00 后杭金衢及长深金华段车流逐渐平缓。"
    },
    quzhou: {
      id: "quzhou",
      name: "衢州",
      x: 272,
      y: 214,
      lx: 256,
      ly: 210,
      anchor: "end",
      province: "浙江",
      temp: "3°C ~ 12°C",
      score: 4,
      keyword: "衢州水亭门",
      role: "西线返杭黄金午饭站",
      highlights: ["返程正好位于武夷山/上饶与杭州中间，下高速休整 1.5 小时吃午饭、让娃空地放电最舒服。"],
      food: "大人必吃：三头一掌（鸭头）、衢州烤饼、炒粉干；宝宝版：不辣蒸蛋、青菜肉丝面/山药排骨汤。",
      tip: "水亭门街区平缓好推车，停车方便；午饭后 13:00 趁娃午睡开完最后 2.5–3 小时。"
    },
    shangrao: {
      id: "shangrao",
      name: "上饶(葛仙村)",
      x: 192,
      y: 248,
      lx: 176,
      ly: 245,
      anchor: "end",
      province: "江西",
      temp: "4°C ~ 13°C",
      score: 5,
      keyword: "上饶葛仙村度假区",
      role: "方案 B 核心夜宿点",
      highlights: [
        "一站式住进景区内免折腾，全园平路多、婴儿车极友好。",
        "汉服古风夜景灯光秀、水幕电影、喂超大锦鲤，2.5 岁宝宝视觉体验拉满。"
      ],
      food: "铅山烫粉（不辣版可给娃）、上饶鸡腿、灯盏粿、土鸡汤。",
      tip: "山区夜间偏凉，看夜景务必给宝宝加防风帽子与厚外套；返程直走沪昆 G60 回杭仅 4 小时。"
    },
    lishui: {
      id: "lishui",
      name: "丽水",
      x: 392,
      y: 282,
      lx: 407,
      ly: 286,
      anchor: "start",
      province: "浙江",
      temp: "4°C ~ 13°C",
      score: 4,
      keyword: "丽水处州府城",
      role: "12/31 跨年落脚首站",
      highlights: [
        "距杭州约 265 km / 3 小时，12/31 晚抢跑第一段最轻松的夜宿点。",
        "建议住处州府城或银泰周边，好停车、餐饮选择多、次日上高速极快。"
      ],
      food: "丽水山耕小炒、缙云烧饼、清淡砂锅粥/馄饨（适合娃早餐）。",
      tip: "大人安顿好宝宝睡下后，可在房间轻松小酌外卖跨年，元旦早 8:30 精神满满出发。"
    },
    taishun: {
      id: "taishun",
      name: "温州/泰顺",
      x: 438,
      y: 356,
      lx: 453,
      ly: 360,
      anchor: "start",
      province: "浙江",
      temp: "5°C ~ 14°C",
      score: 5,
      keyword: "泰顺承天氡泉",
      role: "方案 B 核心温泉遛娃地",
      highlights: [
        "「天下第一氡」承天氡泉：强烈推荐订带私汤泡池的房型，安全卫生不挤人。",
        "松垟花开火车乐园（低龄小火车、滑梯）+ 云岚牧场（喂小牛、大草坪）+ 泗溪古廊桥。"
      ],
      food: "泰顺土豆饼、婆饼、土鸡汤、溪鱼豆腐煲（宝宝友好度高）。",
      tip: "浙南山区多隧道弯道，驾驶控速；泡完温泉立刻擦干保暖，避免山风着凉。"
    },
    ningde: {
      id: "ningde",
      name: "宁德/霞浦",
      x: 462,
      y: 428,
      lx: 477,
      ly: 432,
      anchor: "start",
      province: "福建",
      temp: "8°C ~ 15°C",
      score: 2,
      keyword: "福鼎服务区",
      role: "沿海过境（不建议深玩霞浦）",
      highlights: ["作为方案 A/C 的高速过境通道，中途在福鼎服务区吃碗热乎福鼎肉片+给娃放电刚好。"],
      food: "福鼎肉片（提醒不加辣醋给娃吃）、蜜汁鸡翅、海鲜面。",
      tip: "⚠ 避坑：1 月霞浦海边风极大、滩涂礁石完全推不了婴儿车，2.5 岁宝宝易受凉感冒，建议只过境不留宿。"
    },
    wuyishan: {
      id: "wuyishan",
      name: "武夷山",
      x: 245,
      y: 358,
      lx: 230,
      ly: 354,
      anchor: "end",
      province: "福建",
      temp: "5°C ~ 12°C",
      score: 4,
      keyword: "武夷山三姑度假区",
      role: "方案 A 西线暖居夜宿点",
      highlights: [
        "贴合原图西线北上走向，三姑度假区高端亲子酒店集中（悦华、世茂御榕等），地暖足、停车极方便。",
        "次日早上带娃平路漫步武夷宫宋街或茶园，节奏舒缓不累腿。"
      ],
      food: "大人：岚谷熏鹅（微辣）、武夷茶香鸡、大红袍茶宴；宝宝：清蒸红眼鱼、土鸡炖菌菇、米饭拌汤。",
      tip: "⚠ 避坑：1 月早晚接近冰点，坚决放弃爬天游峰和吹冷风坐竹筏，重在暖居度假和美食体验。"
    },
    fuzhou: {
      id: "fuzhou",
      name: "福州",
      x: 428,
      y: 498,
      lx: 443,
      ly: 502,
      anchor: "start",
      province: "福建",
      temp: "10°C ~ 18°C",
      score: 5,
      keyword: "福州贵安温泉度假区",
      role: "方案 A 核心暖冬温泉站",
      highlights: [
        "元旦暖冬 10–18℃，体感极舒适！首推「贵安温泉度假区」私汤/儿童恒温水池。",
        "福道（城市森林钢架无障碍步道）极适合推婴儿车散步。",
        "三坊七巷 / 烟台山青石板主路好推车；雨天备选福建省科技馆、左海海底世界。"
      ],
      food: "大人：佛跳墙、荔枝肉、南煎肝、锅边糊；宝宝：鱼丸、肉燕、清淡海鲜粥、水蒸蛋。",
      tip: "两家拼私汤庭院或相邻温泉房体验拉满；泡汤后记得及时喝温水补充水分。"
    },
    sanming: {
      id: "sanming",
      name: "三明",
      x: 222,
      y: 484,
      lx: 207,
      ly: 488,
      anchor: "end",
      province: "福建",
      temp: "7°C ~ 16°C",
      score: 3,
      keyword: "三明市区",
      role: "方案 C 西线中转点",
      highlights: ["连接泉州与武夷山/杭州的内陆高速节点，沙县小吃发源地，正宗小吃品种超多。"],
      food: "正宗沙县板鸭、炖罐、扁肉、拌面（天然适合 2.5 岁宝宝清淡饮食）。",
      tip: "若走方案 C 从三明直接返杭约 680 km / 8 小时，1/3 几乎全天在路上，须两位爸爸高频换驾。"
    },
    putian: {
      id: "putian",
      name: "莆田",
      x: 388,
      y: 554,
      lx: 403,
      ly: 558,
      anchor: "start",
      province: "福建",
      temp: "12°C ~ 19°C",
      score: 3,
      keyword: "莆田兴化府",
      role: "方案 C 沿海过境点",
      highlights: ["福州至泉州高速中途节点，美食极出彩，适合作为午餐休整站。"],
      food: "莆田卤面（软烂鲜甜宝宝超爱）、焖豆腐、兴化炒米粉。",
      tip: "元旦假期沈海高速莆田段偶有缓行，提前看实时路况。"
    },
    quanzhou: {
      id: "quanzhou",
      name: "泉州",
      x: 342,
      y: 594,
      lx: 357,
      ly: 598,
      anchor: "start",
      province: "福建",
      temp: "12°C ~ 20°C",
      score: 4,
      keyword: "泉州开元寺",
      role: "方案 C 闽南烟火目的地",
      highlights: [
        "开元寺空间开阔有古树东西塔，带娃看白鸽极开心；西街小吃密集。",
        "蟳埔村可体验极萌的儿童款「簪花围」，拍照超级出片。"
      ],
      food: "面线糊（清淡软糯宝宝神器）、四果汤、姜母鸭（大人）、土笋冻。",
      tip: "⚠ 从杭州打来回 3 天太赶，泉州+厦门更推荐留给清明/五一等 4–5 天以上假期慢玩。"
    },
    xiamen: {
      id: "xiamen",
      name: "厦门/漳州",
      x: 278,
      y: 622,
      lx: 263,
      ly: 628,
      anchor: "end",
      province: "福建",
      temp: "13°C ~ 21°C",
      score: 4,
      keyword: "厦门",
      role: "原图最南端参考",
      highlights: ["原截图画到了漳州/厦门一带，暖冬气候极佳，但从杭州 3 天自驾往返实属极限拉练。"],
      food: "沙茶面、海蛎煎、花生汤。",
      tip: "强烈建议下次 5 天假期或高铁直达再来慢游鼓浪屿+厦门沙滩。"
    }
  };

  // 原截图手绘大环线参考路径
  const REF_LOOP = [
    "hangzhou", "jinhua", "lishui", "ningde", "fuzhou",
    "putian", "quanzhou", "xiamen", "sanming", "wuyishan",
    "shangrao", "quzhou", "hangzhou"
  ];

  const PLANS = {
    A: {
      id: "A",
      name: "方案 A · 福州暖冬温泉 + 武夷山环线",
      badge: "强烈推荐",
      bannerClass: "",
      bannerHtml: "<strong>最平衡的同款顺时针小环线：</strong>保留原图「东线丽水入闽 → 福州 → 西线武夷山 → 衢州返杭」完整走势，把单段纯车程拆进 <strong>2.5–3.5 小时</strong>，精准卡位 2.5 岁宝宝夜间入睡与午睡窗口，既泡到暖冬温泉又绝不把行程跑成特种兵。",
      distance: 1450,
      driveHours: "17h",
      avgDaily: "≈ 4.3h / 天",
      kidStars: "★★★★☆",
      kidLabel: "节奏舒适 · 午睡行车",
      hotelPerNightTotal: 1500, // 2 间中高端亲子/温泉房合计/晚
      foodTicketsTotal: 3200, // 4 大 2 小 3 天餐饮+门票合计
      routeNodes: ["hangzhou", "lishui", "taishun", "ningde", "fuzhou", "wuyishan", "shangrao", "quzhou", "hangzhou"],
      sleepNodes: ["lishui", "fuzhou", "wuyishan"],
      segLabels: [
        { from: "hangzhou", to: "lishui", text: "265km·3h" },
        { from: "taishun", to: "fuzhou", text: "450km·5h" },
        { from: "fuzhou", to: "wuyishan", text: "320km·3.5h" },
        { from: "shangrao", to: "quzhou", text: "440km·5.5h" }
      ],
      defaultCity: "fuzhou",
      days: [
        {
          pill: "12/31 晚",
          isEve: true,
          title: "抢跑跨年段 · 杭州 → 丽水",
          km: "265 km",
          time: "约 3–3.2 小时",
          highway: "长深高速 G25",
          tags: [
            { text: "🌙 晚睡抢跑", cls: "sleep" },
            { text: "🚗 避开晚高峰", cls: "" }
          ],
          schedule: "18:30–19:30 在杭州吃好晚饭后发车，宝宝上车不久正好进入夜间睡眠模式；22:00–22:30 轻松抵达丽水市区入住，大人安顿好娃后可以在房间轻松小酌外卖跨年。",
          food: "杭州出发前先解决晚餐；丽水备选夜宵：缙云烧饼、清淡砂锅粥/小馄饨（次日早亦可打包）。",
          hotel: "丽水市区「处州府城 / 银泰周边」中高端连锁酒店（地下车库友好、上长深高速快，2 间房约 ¥800–1,000）。",
          navKeyword: "丽水处州府城",
          navLabel: "丽水市区（处州府城）",
          warn: ""
        },
        {
          pill: "1/1 Day 1",
          isEve: false,
          title: "南下入闽 · 丽水 → 福州泡私汤",
          km: "450 km",
          time: "约 5–5.5 小时（拆两段）",
          highway: "长深 / 温丽 / 沈海高速 G15",
          tags: [
            { text: "💤 分段 2.5h + 2.5h", cls: "sleep" },
            { text: "🛒 推车极友好", cls: "stroller" },
            { text: "♨️ 暖冬私汤 10–18℃", cls: "" }
          ],
          schedule: "08:30 丽水出发 → 开约 2.5h 抵达温州泰顺或「福鼎服务区」休整午饭放电 1 小时 → 下午趁宝宝午睡再开 2.5h 抵福州。傍晚入池泡暖冬私汤，或推车平坦逛「三坊七巷 / 烟台山」。",
          food: "午餐（福鼎服务区）：福鼎肉片（宝宝免辣醋）+ 蜜汁鸡翅。晚餐（福州）：大人佛跳墙、荔枝肉、南煎肝；宝宝鱼丸、肉燕、清淡海鲜粥/水蒸蛋。",
          hotel: "首推「福州贵安温泉度假区」（贵安君豪、溪山温泉等，强烈建议订带私汤或儿童恒温池房型），或市区三坊七巷周边温泉酒店。",
          navKeyword: "福州贵安温泉度假区",
          navLabel: "福州贵安温泉度假区",
          warn: "元旦福州市区晚间停车较紧，住贵安度假区车位充足且私汤对 2.5 岁宝宝最卫生。"
        },
        {
          pill: "1/2 Day 2",
          isEve: false,
          title: "半日慢遛娃 → 西线北上武夷山",
          km: "320 km",
          time: "约 3.5–4 小时",
          highway: "京台高速 G3 / 宁上高速",
          tags: [
            { text: "💤 13:30 午睡发车", cls: "sleep" },
            { text: "🛒 福道无障碍推车", cls: "stroller" },
            { text: "⚠️ 放弃爬山/竹筏", cls: "warn" }
          ],
          schedule: "上午睡到自然醒，轻松推车逛「福道」（全国罕见钢架森林无障碍步道）；若遇雨天切换「福建省科技馆 / 左海海底世界」（2.5 岁最爱看大鱼）。13:30 趁宝宝午睡发车，约 17:30 抵武夷山三姑度假区入住暖居。",
          food: "午餐（福州）：锅边糊、捞化、软烂蒸菜。晚餐（武夷山）：大人岚谷熏鹅（微辣）、茶香鸡；宝宝清蒸红眼鱼、土鸡菌菇汤。",
          hotel: "「武夷山三姑度假区」亲子度假酒店（如悦华、世茂御榕，地暖足、环境静、大车位，2 间房约 ¥1,600–2,000）。",
          navKeyword: "武夷山三姑度假区",
          navLabel: "武夷山三姑度假区",
          warn: "1 月武夷山 5–12℃ 较冷，带 2.5 岁宝宝放弃爬天游峰和吹冷风坐竹筏，重在暖居漫步与次日平路逛宋街。"
        },
        {
          pill: "1/3 Day 3 早",
          isEve: false,
          title: "西线闭环返杭 · 衢州美食中转",
          km: "440 km",
          time: "约 5–5.5 小时（拆两段）",
          highway: "沪昆高速 G60 → 杭新景/杭金衢",
          tags: [
            { text: "💤 午后 2.5h 睡回杭", cls: "sleep" },
            { text: "🍜 衢州休整 1.5h", cls: "" }
          ],
          schedule: "08:30–09:00 退房出发（有空可在武夷宫宋街平路拍张合照）→ 11:30 抵达衢州下高速，在市区吃午饭+让娃空地放电 1.5 小时 → 13:00 趁娃午睡开完最后 225 km（约 2.5–3h），16:00 前稳稳回到杭州。",
          food: "午餐（衢州）：大人炫衢州鸭头、烤饼、炒粉干；宝宝吃不辣蒸蛋、山药排骨汤、青菜肉丝面。",
          hotel: "下午 16:00 前抵家，留足洗漱整理与收心时间，从容迎接 1/4（周一）上班。",
          navKeyword: "衢州水亭门",
          navLabel: "衢州（午饭中转站）",
          warn: "1/3 下午杭州绕城/杭金衢进城方向可能有短时返程车流，建议 15:30 前尽量接近杭州界。"
        }
      ]
    },
    B: {
      id: "B",
      name: "方案 B · 浙南泰顺温泉 + 上饶葛仙村",
      badge: "极致轻松",
      bannerClass: "",
      bannerHtml: "<strong>2.5 岁友好度天花板（★★★★★）：</strong>放弃过长跨省赶路，全程仅 <strong>1,060 km</strong>。每天纯车程大幅压缩，一站式覆盖天然私汤氡泉、低龄小火车乐园、喂小牛牧场和葛仙村梦幻夜景，娃玩疯、大人不累。",
      distance: 1060,
      driveHours: "13h",
      avgDaily: "≈ 3.2h / 天",
      kidStars: "★★★★★",
      kidLabel: "极低车程 · 专为低龄",
      hotelPerNightTotal: 1550,
      foodTicketsTotal: 3000,
      routeNodes: ["hangzhou", "lishui", "taishun", "wuyishan", "shangrao", "quzhou", "hangzhou"],
      sleepNodes: ["lishui", "taishun", "shangrao"],
      segLabels: [
        { from: "hangzhou", to: "lishui", text: "265km·3h" },
        { from: "lishui", to: "taishun", text: "140km·2h" },
        { from: "taishun", to: "shangrao", text: "320km·3.8h" },
        { from: "shangrao", to: "quzhou", text: "335km·4.2h" }
      ],
      defaultCity: "taishun",
      days: [
        {
          pill: "12/31 晚",
          isEve: true,
          title: "轻松抢跑 · 杭州 → 丽水",
          km: "265 km",
          time: "约 3 小时",
          highway: "长深高速 G25",
          tags: [
            { text: "🌙 晚睡抢跑", cls: "sleep" },
            { text: "⏱ 零压力首晚", cls: "" }
          ],
          schedule: "19:00 杭州出发，宝宝睡着一路南下，22:00 抵丽水市区入住，轻松跨年。",
          food: "杭州出发前晚餐；次日酒店含早。",
          hotel: "丽水市区「处州府城 / 银泰周边」舒适酒店（好停车、快上高速）。",
          navKeyword: "丽水处州府城",
          navLabel: "丽水市区",
          warn: ""
        },
        {
          pill: "1/1 Day 1",
          isEve: false,
          title: "泰顺纯玩 · 小火车 + 牧场 + 承天氡泉",
          km: "140 km",
          time: "约 2–2.5 小时",
          highway: "温丽 / 文泰 / 溧宁高速",
          tags: [
            { text: "🛒 园区极好推车", cls: "stroller" },
            { text: "♨️ 天下第一氡私汤", cls: "" },
            { text: "🚂 低龄乐园友好", cls: "stroller" }
          ],
          schedule: "08:30 出发 2h 抵泰顺！上午去「松垟花开火车乐园」（坐小火车、玩低龄城堡滑梯），午饭后趁阳光暖和去「云岚牧场」喂小牛、看风车草甸，傍晚入住氡泉酒店泡私汤。",
          food: "午餐/晚餐：泰顺土豆饼、婆饼、溪鱼豆腐煲、散养土鸡汤（清淡鲜美极适合宝宝）。",
          hotel: "「泰顺承天氡泉 / 华东大峡谷温泉」度假村（优先带私汤池房型）。",
          navKeyword: "泰顺承天氡泉",
          navLabel: "泰顺承天氡泉",
          warn: "山区夜间温差大，牧场风偏凉，请给宝宝备好帽子与防风羽绒外套。"
        },
        {
          pill: "1/2 Day 2",
          isEve: false,
          title: "廊桥打卡 → 上饶葛仙村古风夜游",
          km: "320 km",
          time: "约 3.5–4 小时",
          highway: "溧宁 / 宁上 / 沪昆高速",
          tags: [
            { text: "💤 午睡跨省段", cls: "sleep" },
            { text: "🏮 夜景水幕大秀", cls: "" },
            { text: "🛒 景区住店免折腾", cls: "stroller" }
          ],
          schedule: "上午顺路看一眼非遗「泗溪古廊桥（北涧桥/溪东桥）」；12:30 吃过午饭趁宝宝午睡发车，约 16:30 抵「上饶葛仙村」，入住景区内酒店，傍晚带娃喂大锦鲤、看古风灯火与水幕电影。",
          food: "晚餐（葛仙村内）：铅山烫粉（不辣版）、土鸡汤、上饶灯盏粿、炒青菜。",
          hotel: "强烈推荐住进「葛仙村度假区内部客栈/酒店」（推车进出无阻，看完夜景步行回房睡觉）。",
          navKeyword: "上饶葛仙村度假区",
          navLabel: "上饶葛仙村度假区",
          warn: "葛仙村无需爬山，重在山下村落慢游与夜景观演，带宝宝尽量早点占据水幕秀前排。"
        },
        {
          pill: "1/3 Day 3 早",
          isEve: false,
          title: "睡到自然醒 · 4 小时轻松回杭",
          km: "335 km",
          time: "约 4–4.5 小时",
          highway: "沪昆高速 G60 → 杭新景/杭金衢",
          tags: [
            { text: "☀️ 最轻松返程日", cls: "stroller" },
            { text: "🍜 顺路衢州早午饭", cls: "" }
          ],
          schedule: "09:30 睡到自然醒退房，经沪昆高速一路向东，中途可停「衢州」轻松吃个午饭或服务区休整，15:00 前从容到家，全家电量满格！",
          food: "衢州鸭头、烤饼、炒粉干（大人）+ 蒸蛋面条（宝宝）。",
          hotel: "早早回到杭州家中，娃还能下午补一觉。",
          navKeyword: "杭州",
          navLabel: "返回杭州",
          warn: ""
        }
      ]
    },
    C: {
      id: "C",
      name: "方案 C · 原图深探福州 + 泉州大环线",
      badge: "硬核对照",
      bannerClass: "warn",
      bannerHtml: "<strong>⚠ 黄色预警 · 高强度压缩版（★★☆☆☆）：</strong>尽量贴近原图最南端泉州，但全程高达 <strong>1,800 km / 纯车程 22h</strong>。仅适合满足以下全部前提的家庭：<strong>两位爸爸可高频换驾 + 最好开 1 辆全尺寸大 MPV + 两个娃坐安全座椅极省心 + 接受 1/3 几乎全天赶路</strong>。否则更建议把泉州/厦门留给 5 天长假。",
      distance: 1800,
      driveHours: "22h",
      avgDaily: "≈ 5.5h / 天",
      kidStars: "★★☆☆☆",
      kidLabel: "较赶 · 需高频换驾",
      hotelPerNightTotal: 1450,
      foodTicketsTotal: 3400,
      routeNodes: ["hangzhou", "lishui", "taishun", "ningde", "fuzhou", "putian", "quanzhou", "sanming", "wuyishan", "shangrao", "quzhou", "hangzhou"],
      sleepNodes: ["taishun", "quanzhou", "sanming"],
      segLabels: [
        { from: "hangzhou", to: "taishun", text: "330km·4h" },
        { from: "ningde", to: "quanzhou", text: "480km·5.5h" },
        { from: "quanzhou", to: "sanming", text: "260km·3.5h" },
        { from: "wuyishan", to: "quzhou", text: "680km·8h" }
      ],
      defaultCity: "quanzhou",
      days: [
        {
          pill: "12/31 晚",
          isEve: true,
          title: "长距离抢跑 · 杭州 → 温州/瑞安",
          km: "330 km",
          time: "约 4 小时",
          highway: "诸永 / 甬台温高速",
          tags: [
            { text: "🌙 深夜抵达", cls: "warn" },
            { text: "🚗 建议 18:00 前发", cls: "" }
          ],
          schedule: "必须 18:00 前吃好饭出发抢跑 4 小时到温州瑞安/平阳高速口附近入住，否则 1/1 无法轻松抵泉州。",
          food: "途中服务区快餐补给。",
          hotel: "温州瑞安 / 平阳高速口周边连锁酒店（早睡为次日蓄力）。",
          navKeyword: "温州瑞安",
          navLabel: "温州瑞安",
          warn: "深夜进城容易错过跨年，且爸爸驾驶疲劳度偏高。"
        },
        {
          pill: "1/1 Day 1",
          isEve: false,
          title: "一路南下 · 温州 → 福州(午饭) → 泉州",
          km: "480 km",
          time: "约 5.5–6 小时",
          highway: "沈海高速 G15 贯通",
          tags: [
            { text: "⚠️ 单日车程偏长", cls: "warn" },
            { text: "🕊 开元寺看白鸽", cls: "stroller" }
          ],
          schedule: "08:00 出发 → 11:30 抵福州周边简单吃午饭休整 1h → 下午继续走沈海高速经莆田抵泉州（约 15:30）。傍晚逛「开元寺」看东西塔与大白鸽，晚上西街觅食。",
          food: "午餐（福州/莆田）：莆田卤面（宝宝最爱）+ 荔枝肉。晚餐（泉州）：面线糊、姜母鸭、四果汤。",
          hotel: "泉州西街/开元寺周边停车方便的品质酒店（注意古城内多单行道）。",
          navKeyword: "泉州开元寺",
          navLabel: "泉州开元寺",
          warn: "沈海高速福州—莆田—泉州段节假日流量大，实际耗时容易突破 6.5 小时。"
        },
        {
          pill: "1/2 Day 2",
          isEve: false,
          title: "萌娃簪花围 → 北上内陆三明",
          km: "260 km",
          time: "约 3.5 小时",
          highway: "泉南 G72 / 长深 G25 高速",
          tags: [
            { text: "🌸 蟳埔村儿童簪花", cls: "stroller" },
            { text: "💤 下午午睡北上", cls: "sleep" }
          ],
          schedule: "上午带两娃去「蟳埔村」体验儿童款萌娃簪花围（拍照超级出片）；午饭后 13:30 发车经泉南高速转入福建内陆，约 17:00 抵三明休整过夜。",
          food: "三明正宗沙县小吃：炖罐、扁肉、拌面、板鸭（宝宝友好度极高）。",
          hotel: "三明市区品质酒店（方便次日一早上高速）。*注：若改宿武夷山需多开 3h。",
          navKeyword: "泉州蟳埔村",
          navLabel: "泉州蟳埔村",
          warn: "蟳埔村元旦游客众多，上午尽量 09:00 前到达避免堵车。"
        },
        {
          pill: "1/3 Day 3 早",
          isEve: false,
          title: "长途大返程 · 三明 → 武夷山/上饶 → 杭州",
          km: "680 km",
          time: "约 8–9 小时（含休整）",
          highway: "长深 / 浦武 / 沪昆 G60 高速",
          tags: [
            { text: "🚨 全天赶路预警", cls: "warn" },
            { text: "👨‍👦 必须双驾轮换", cls: "" }
          ],
          schedule: "07:30–08:00 必须早起出发，每 2 小时强制停车休整，午饭在上饶或衢州快速解决，预计傍晚 17:30–18:30 才能回到杭州。",
          food: "沿途服务区 / 上饶或衢州高速口快餐。",
          hotel: "返程强度接近长途拉练，2.5 岁宝宝下午易烦躁，务必备足绘本与零食。",
          navKeyword: "杭州",
          navLabel: "返回杭州",
          warn: "⚠ 本日单日 680 km 是全行程最大考验，若前两日已觉疲惫，请务必避免选此方案。"
        }
      ]
    }
  };

  const CHECKLIST_DATA = [
    {
      group: "行车安全与防闹神器",
      items: [
        { id: "safe-seat", text: "2 个儿童安全座椅（提前查 ISOFIX 接口与头枕高度）" },
        { id: "safe-stroller", text: "2 辆轻便一键折叠伞车（福道/三坊七巷/葛仙村通用）" },
        { id: "safe-walkie", text: "一对对讲机 + 提前建好高德地图组队导航（两车必备）" },
        { id: "safe-toy", text: "安静贴纸书、水画本、车载挂袋与常听儿歌/动画离线缓存" },
        { id: "safe-snack", text: "防漏零食碗、吸管保温杯、宝宝饼干/小海苔（安抚神器）" }
      ]
    },
    {
      group: "跨温区洋葱穿衣（5°C–18°C）",
      items: [
        { id: "cloth-base", text: "透气保暖纯棉内衣 3–4 套（福州/温泉室内单穿方便）" },
        { id: "cloth-mid", text: "抓绒卫衣 / 轻薄针织衫 + 防风冲锋衣外套" },
        { id: "cloth-down", text: "轻便羽绒服（丽水早晚、武夷山、葛仙村夜景必备）" },
        { id: "cloth-acc", text: "保暖帽、围巾、厚袜子、防滑轻便运动鞋（备 1 双替换）" }
      ]
    },
    {
      group: "温泉与日常洗护",
      items: [
        { id: "spa-swim", text: "宝宝泳衣/防水纸尿裤（2.5 岁泡私汤或恒温泳池必带）" },
        { id: "spa-robe", text: "连帽大浴巾/斗篷（出池瞬间裹住防着凉）" },
        { id: "spa-cream", text: "高保湿润肤霜 + 唇膏（泡温泉和空调房防干燥）" },
        { id: "spa-diaper", text: "纸尿裤/拉拉裤（按平时 1.2 倍准备）、柔纸巾、湿巾、隔尿垫" }
      ]
    },
    {
      group: "餐饮与应急药品",
      items: [
        { id: "med-temp", text: "耳温枪 + 退热贴 + 美林/泰诺林（谨防温差感冒）" },
        { id: "med-gi", text: "益生菌、蒙脱石散、口服补液盐（防饮食水土不服）" },
        { id: "med-sea", text: "生理盐水喷鼻剂、创可贴、碘伏棉签、晕车贴（大人备）" },
        { id: "food-bowl", text: "便携辅食剪、防洒围兜、便携餐具与消毒湿巾" }
      ]
    }
  ];

  const STORAGE_KEY = "ny2027_roadtrip_checklist_v1";

  let state = {
    plan: "A",
    city: "fuzhou",
    carMode: "two", // two | mpv_own | mpv_rent
    fuelMode: "gas", // gas | ev
    checked: loadChecked()
  };

  function loadChecked() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveChecked() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.checked));
    } catch (_) {
      // ignore storage quota errors
    }
  }

  function amapUrl(keyword) {
    return "https://uri.amap.com/search?keyword=" + encodeURIComponent(keyword) + "&callnative=1";
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2100);
  }

  function copyText(text, okMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        () => showToast(okMsg),
        () => fallbackCopy(text, okMsg)
      );
    } else {
      fallbackCopy(text, okMsg);
    }
  }

  function fallbackCopy(text, okMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(okMsg);
    } catch (_) {
      showToast("复制失败，请手动复制");
    }
    document.body.removeChild(ta);
  }

  function formatRMB(n) {
    return "¥" + Math.round(n).toLocaleString("zh-CN");
  }

  // 计算预算
  function calcBudget() {
    const plan = PLANS[state.plan];
    const dist = plan.distance;
    const cars = state.carMode === "two" ? 2 : 1;

    // 元旦高速不免费：约 0.50 元/公里/车
    const toll = Math.round(dist * 0.5) * cars;
    // 能耗：燃油约 0.65 元/公里/车；电车（含快充）约 0.20 元/公里/车
    const unitFuel = state.fuelMode === "gas" ? 0.65 : 0.2;
    const fuel = Math.round(dist * unitFuel) * cars;
    // 租车：全尺寸 7 座大 MPV 元旦 4 天约 ¥2,800（含基础险）
    const rental = state.carMode === "mpv_rent" ? 2800 : 0;
    // 3 晚 × 2 间房
    const hotel = plan.hotelPerNightTotal * 3;
    // 餐饮与门票合计
    const foodTickets = plan.foodTicketsTotal;

    const total = toll + fuel + rental + hotel + foodTickets;
    const perFamily = Math.round(total / 2);

    return { dist, cars, toll, fuel, rental, hotel, foodTickets, total, perFamily };
  }

  function renderPlanTabsAndSummary() {
    const plan = PLANS[state.plan];
    const budget = calcBudget();

    document.querySelectorAll(".plan-tab").forEach((btn) => {
      const active = btn.dataset.plan === state.plan;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    const banner = document.getElementById("planSummaryBanner");
    banner.className = "plan-banner" + (plan.bannerClass ? " " + plan.bannerClass : "");
    banner.innerHTML = plan.bannerHtml;

    const metrics = [
      { label: "全程预估里程", value: plan.distance.toLocaleString("zh-CN") + " km", sub: "顺时针南下西归闭环" },
      { label: "累计纯车程", value: plan.driveHours, sub: "未含吃饭休整时间" },
      { label: "日均驾驶强度", value: plan.avgDaily, sub: "按 4 个行车窗口均摊" },
      { label: "2.5 岁友好度", value: plan.kidStars, sub: plan.kidLabel },
      {
        label: "每家 AA 预估",
        value: formatRMB(budget.perFamily),
        sub: state.carMode === "two" ? "按 2 辆家用车测算" : state.carMode === "mpv_own" ? "按 1 辆自有 MPV" : "含租大 MPV ¥2,800",
        accent: true
      }
    ];

    document.getElementById("metricsGrid").innerHTML = metrics
      .map(
        (m) => `
      <div class="metric-card">
        <div class="metric-label">${m.label}</div>
        <div class="metric-value ${m.accent ? "accent" : ""}">${m.value}</div>
        <div class="metric-sub">${m.sub}</div>
      </div>`
      )
      .join("");
  }

  function makeSmoothPath(ids) {
    const pts = ids.map((id) => CITIES[id]).filter(Boolean);
    if (pts.length < 2) return "";
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1];
      const curr = pts[i];
      const mx = (prev.x + curr.x) / 2;
      const my = (prev.y + curr.y) / 2;
      // 微弯曲线更显手绘感
      const dx = curr.x - prev.x;
      const dy = curr.y - prev.y;
      const curve = 0.06;
      const cx = mx - dy * curve;
      const cy = my + dx * curve;
      d += ` Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${curr.x} ${curr.y}`;
    }
    return d;
  }

  function renderMap() {
    const plan = PLANS[state.plan];
    const svgNS = "http://www.w3.org/2000/svg";

    const refGroup = document.getElementById("svgRefRoute");
    const activeGroup = document.getElementById("svgActiveRoute");
    const segGroup = document.getElementById("svgSegBadges");
    const nodeGroup = document.getElementById("svgCityNodes");

    refGroup.innerHTML = "";
    activeGroup.innerHTML = "";
    segGroup.innerHTML = "";
    nodeGroup.innerHTML = "";

    // 原截图参考环线（淡虚线）
    const refPath = document.createElementNS(svgNS, "path");
    refPath.setAttribute("d", makeSmoothPath(REF_LOOP));
    refPath.setAttribute("fill", "none");
    refPath.setAttribute("stroke", "#8FA09B");
    refPath.setAttribute("stroke-width", "2.2");
    refPath.setAttribute("stroke-dasharray", "6 6");
    refPath.setAttribute("opacity", "0.55");
    refGroup.appendChild(refPath);

    // 当前方案路线（逐段带箭头）
    const route = plan.routeNodes;
    for (let i = 0; i < route.length - 1; i++) {
      const p1 = CITIES[route[i]];
      const p2 = CITIES[route[i + 1]];
      const mx = (p1.x + p2.x) / 2;
      const my = (p1.y + p2.y) / 2;
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const cx = mx - dy * 0.08;
      const cy = my + dx * 0.08;

      const seg = document.createElementNS(svgNS, "path");
      seg.setAttribute("d", `M ${p1.x} ${p1.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${p2.x} ${p2.y}`);
      seg.setAttribute("fill", "none");
      seg.setAttribute("stroke", "#D96B38");
      seg.setAttribute("stroke-width", "3.6");
      seg.setAttribute("stroke-linecap", "round");
      seg.setAttribute("marker-end", "url(#arrowActive)");
      activeGroup.appendChild(seg);
    }

    // 里程小胶囊
    plan.segLabels.forEach((sl) => {
      const a = CITIES[sl.from];
      const b = CITIES[sl.to];
      const x = (a.x + b.x) / 2;
      const y = (a.y + b.y) / 2;
      const w = sl.text.length * 6.3 + 12;

      const g = document.createElementNS(svgNS, "g");
      const rect = document.createElementNS(svgNS, "rect");
      rect.setAttribute("x", (x - w / 2).toFixed(1));
      rect.setAttribute("y", (y - 9).toFixed(1));
      rect.setAttribute("width", w.toFixed(1));
      rect.setAttribute("height", "18");
      rect.setAttribute("rx", "9");
      rect.setAttribute("class", "seg-badge-bg");

      const txt = document.createElementNS(svgNS, "text");
      txt.setAttribute("x", x.toFixed(1));
      txt.setAttribute("y", (y + 3.5).toFixed(1));
      txt.setAttribute("text-anchor", "middle");
      txt.setAttribute("class", "seg-badge-text");
      txt.textContent = sl.text;

      g.appendChild(rect);
      g.appendChild(txt);
      segGroup.appendChild(g);
    });

    // 城市节点（分圆点层与文字层，保证文字永不被圆点遮挡）
    const activeSet = new Set(plan.routeNodes);
    const sleepSet = new Set(plan.sleepNodes);
    const dotLayer = document.createElementNS(svgNS, "g");
    const labelLayer = document.createElementNS(svgNS, "g");
    nodeGroup.appendChild(dotLayer);
    nodeGroup.appendChild(labelLayer);

    Object.values(CITIES).forEach((c) => {
      const isActive = activeSet.has(c.id);
      const isSleep = sleepSet.has(c.id);
      const isStart = c.id === "hangzhou";
      const isSelected = state.city === c.id;

      const selectCity = () => {
        state.city = c.id;
        renderMap();
        renderCityDetail();
      };

      const gDot = document.createElementNS(svgNS, "g");
      gDot.setAttribute("class", "city-node-group");
      gDot.addEventListener("click", selectCity);

      // 大点击热区
      const hit = document.createElementNS(svgNS, "circle");
      hit.setAttribute("cx", c.x);
      hit.setAttribute("cy", c.y);
      hit.setAttribute("r", "18");
      hit.setAttribute("class", "city-hit");
      gDot.appendChild(hit);

      if (isSelected) {
        const ring = document.createElementNS(svgNS, "circle");
        ring.setAttribute("cx", c.x);
        ring.setAttribute("cy", c.y);
        ring.setAttribute("r", "14");
        ring.setAttribute("fill", "rgba(217,107,56,0.22)");
        ring.setAttribute("stroke", "#D96B38");
        ring.setAttribute("stroke-width", "1.5");
        gDot.appendChild(ring);
      }

      const dot = document.createElementNS(svgNS, "circle");
      dot.setAttribute("cx", c.x);
      dot.setAttribute("cy", c.y);
      dot.setAttribute("r", isStart ? "8.5" : isSleep ? "7.5" : isActive ? "5.8" : "4.2");
      dot.setAttribute("fill", isSelected ? "#D96B38" : isStart || isSleep ? "#1B4D45" : isActive ? "#E89167" : "#9BA9A5");
      dot.setAttribute("stroke", "#FFFFFF");
      dot.setAttribute("stroke-width", isStart || isSleep ? "2.4" : "1.8");
      dot.setAttribute("class", "city-dot");
      if (isStart || isSleep || isSelected) {
        dot.setAttribute("filter", "url(#softShadow)");
      }
      gDot.appendChild(dot);
      dotLayer.appendChild(gDot);

      // 文字标签
      const gLbl = document.createElementNS(svgNS, "g");
      gLbl.setAttribute("class", "city-node-group");
      gLbl.addEventListener("click", selectCity);

      const labelText = isSleep ? `${c.name} ☾` : isStart ? `${c.name} ★` : c.name;
      const text = document.createElementNS(svgNS, "text");
      text.setAttribute("x", c.lx);
      text.setAttribute("y", c.ly);
      text.setAttribute("text-anchor", c.anchor);
      text.setAttribute(
        "class",
        "city-label-text" + (isSelected ? " selected" : !isActive ? " muted" : "")
      );
      text.textContent = labelText;

      // 白色衬底防线遮挡
      const estW = labelText.replace(/[()★☾\s]/g, "").length * 11.6 + labelText.replace(/[^()★☾\s]/g, "").length * 6.5 + 10;
      const rectX = c.anchor === "end" ? c.lx - estW + 4 : c.lx - 4;
      const bg = document.createElementNS(svgNS, "rect");
      bg.setAttribute("x", rectX.toFixed(1));
      bg.setAttribute("y", (c.ly - 12).toFixed(1));
      bg.setAttribute("width", estW.toFixed(1));
      bg.setAttribute("height", "16");
      bg.setAttribute("class", "city-label-bg");

      gLbl.appendChild(bg);
      gLbl.appendChild(text);
      labelLayer.appendChild(gLbl);
    });
  }

  function renderCityDetail() {
    const c = CITIES[state.city] || CITIES.fuzhou;
    const stars = "★".repeat(c.score) + "☆".repeat(5 - c.score);
    const card = document.getElementById("cityDetailCard");

    card.innerHTML = `
      <div class="cd-header">
        <div>
          <h3 class="cd-name">${c.name}</h3>
          <div class="cd-sub">${c.province} · ${c.role}</div>
        </div>
        <div class="cd-temp">1 月参考<br/>${c.temp}</div>
      </div>

      <div class="cd-score">2.5 岁遛娃评分：${stars}</div>

      <div class="cd-block">
        <h4>玩法与亲子亮点</h4>
        <ul>
          ${c.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
      </div>

      <div class="cd-block">
        <h4>推荐美食（大人 + 宝宝）</h4>
        <p>${c.food}</p>
      </div>

      <div class="cd-warn">${c.tip}</div>

      <div class="cd-actions">
        <a class="btn-primary" href="${amapUrl(c.keyword)}" target="_blank" rel="noopener noreferrer">高德地图打开</a>
        <button class="btn-outline" type="button" data-copy="${c.keyword}">复制地名</button>
      </div>
    `;
  }

  function renderTimeline() {
    const plan = PLANS[state.plan];
    const container = document.getElementById("itineraryTimeline");

    container.innerHTML = plan.days
      .map(
        (d) => `
      <article class="day-card">
        <div class="day-header">
          <div class="day-title-wrap">
            <span class="day-pill ${d.isEve ? "eve" : ""}">${d.pill}</span>
            <h3 class="day-title">${d.title}</h3>
          </div>
          <div class="day-route-meta">
            <span>📏 ${d.km}</span>
            <span>·</span>
            <span>⏱ ${d.time}</span>
          </div>
        </div>

        <div class="day-body">
          <div class="drive-bar">
            <div class="drive-info">推荐高速：<strong>${d.highway}</strong></div>
            <div class="tag-row">
              ${d.tags.map((t) => `<span class="mini-tag ${t.cls}">${t.text}</span>`).join("")}
            </div>
          </div>

          <div class="day-grid">
            <div class="info-box full">
              <h4>节奏与玩乐安排</h4>
              <p>${d.schedule}</p>
            </div>
            <div class="info-box">
              <h4>🍽 餐饮建议</h4>
              <p>${d.food}</p>
            </div>
            <div class="info-box">
              <h4>🏨 住宿 / 落脚</h4>
              <p>${d.hotel}</p>
            </div>
          </div>

          ${d.warn ? `<div class="day-warn">⚠ ${d.warn}</div>` : ""}

          <div class="nav-actions">
            <a class="btn-primary" href="${amapUrl(d.navKeyword)}" target="_blank" rel="noopener noreferrer">
              高德导航 · ${d.navLabel}
            </a>
            <button class="btn-outline" type="button" data-copy="${d.navKeyword}">复制终点名</button>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  function renderBudget() {
    const b = calcBudget();
    const carDesc =
      state.carMode === "two"
        ? "2 辆家用车"
        : state.carMode === "mpv_own"
        ? "1 辆自有大 MPV"
        : "1 辆租用大 MPV";
    const fuelDesc = state.fuelMode === "gas" ? "燃油车" : "新能源电车";

    const el = document.getElementById("budgetBreakdown");
    el.innerHTML = `
      <div class="budget-summary-row">
        <div class="budget-highlight">
          <div class="bh-label">两家合计总预算（${carDesc} · ${fuelDesc}）</div>
          <div class="bh-value">${formatRMB(b.total)}</div>
          <div class="bh-sub">按当前路线约 ${b.dist.toLocaleString("zh-CN")} km，3 晚 2 间亲子房测算</div>
        </div>
        <div class="budget-highlight aa">
          <div class="bh-label">单个家庭 AA 预估（含全部吃住行）</div>
          <div class="bh-value">${formatRMB(b.perFamily)}</div>
          <div class="bh-sub">元旦高速不免费，已计入过路费与全行程餐饮</div>
        </div>
      </div>

      <table class="budget-table">
        <thead>
          <tr>
            <th>费用项目</th>
            <th>测算说明</th>
            <th class="num">两家合计</th>
            <th class="num">每家 AA</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>高速过路费</td>
            <td>元旦不免费 · 约 ¥0.50/km × ${b.cars} 车</td>
            <td class="num">${formatRMB(b.toll)}</td>
            <td class="num">${formatRMB(b.toll / 2)}</td>
          </tr>
          <tr>
            <td>${state.fuelMode === "gas" ? "燃油费" : "充电费"}</td>
            <td>约 ¥${state.fuelMode === "gas" ? "0.65" : "0.20"}/km × ${b.cars} 车</td>
            <td class="num">${formatRMB(b.fuel)}</td>
            <td class="num">${formatRMB(b.fuel / 2)}</td>
          </tr>
          ${
            b.rental > 0
              ? `<tr>
                  <td>租大 MPV 租金</td>
                  <td>元旦 4 天参考均价（GL8/腾势 D9 等含基础险）</td>
                  <td class="num">${formatRMB(b.rental)}</td>
                  <td class="num">${formatRMB(b.rental / 2)}</td>
                </tr>`
              : ""
          }
          <tr>
            <td>3 晚住宿（2 间）</td>
            <td>中高端亲子 / 私汤温泉房均价估算</td>
            <td class="num">${formatRMB(b.hotel)}</td>
            <td class="num">${formatRMB(b.hotel / 2)}</td>
          </tr>
          <tr>
            <td>餐饮 + 门票</td>
            <td>4 大 2 小 3 天正餐、小吃及轻游玩门票</td>
            <td class="num">${formatRMB(b.foodTickets)}</td>
            <td class="num">${formatRMB(b.foodTickets / 2)}</td>
          </tr>
        </tbody>
      </table>
      <p class="budget-footnote">注：预算为合理区间参考值，实际价格随元旦酒店订房早晚、车型油耗/电耗及个人餐饮消费有所浮动。</p>
    `;
  }

  function renderChecklist() {
    const grid = document.getElementById("checklistGrid");
    let total = 0;
    let done = 0;

    grid.innerHTML = CHECKLIST_DATA.map((grp) => {
      const grpDone = grp.items.filter((i) => !!state.checked[i.id]).length;
      total += grp.items.length;
      done += grpDone;
      return `
        <div class="cl-card">
          <h3>${grp.group}<span>${grpDone}/${grp.items.length}</span></h3>
          <div class="cl-items">
            ${grp.items
              .map((item) => {
                const isChecked = !!state.checked[item.id];
                return `
                  <label class="cl-item ${isChecked ? "done" : ""}">
                    <input type="checkbox" data-check-id="${item.id}" ${isChecked ? "checked" : ""} />
                    <span>${item.text}</span>
                  </label>`;
              })
              .join("")}
          </div>
        </div>`;
    }).join("");

    const pct = total ? Math.round((done / total) * 100) : 0;
    document.getElementById("checklistProgressBar").style.width = pct + "%";
    document.getElementById("checklistProgressText").textContent = `已完成 ${done} / ${total}（${pct}%）`;
  }

  function renderAll() {
    renderPlanTabsAndSummary();
    renderMap();
    renderCityDetail();
    renderTimeline();
    renderBudget();
    renderChecklist();
  }

  // 事件绑定
  document.querySelectorAll(".plan-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextPlan = btn.dataset.plan;
      if (state.plan === nextPlan) return;
      state.plan = nextPlan;
      state.city = PLANS[nextPlan].defaultCity;
      renderPlanTabsAndSummary();
      renderMap();
      renderCityDetail();
      renderTimeline();
      renderBudget();
    });
  });

  document.getElementById("carModeControl").addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    state.carMode = btn.dataset.car;
    document.querySelectorAll("#carModeControl .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderPlanTabsAndSummary();
    renderBudget();
  });

  document.getElementById("fuelModeControl").addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    state.fuelMode = btn.dataset.fuel;
    document.querySelectorAll("#fuelModeControl .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderPlanTabsAndSummary();
    renderBudget();
  });

  document.getElementById("checklistGrid").addEventListener("change", (e) => {
    const input = e.target;
    if (input.dataset.checkId) {
      state.checked[input.dataset.checkId] = input.checked;
      saveChecked();
      renderChecklist();
    }
  });

  document.getElementById("resetChecklistBtn").addEventListener("click", () => {
    state.checked = {};
    saveChecked();
    renderChecklist();
    showToast("已重置全部行李清单");
  });

  document.getElementById("shareBtn").addEventListener("click", () => {
    copyText(window.location.href, "已复制路书外网链接，可直接发微信群");
  });

  document.body.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy]");
    if (!copyBtn) return;
    const text = copyBtn.getAttribute("data-copy");
    copyText(text, `已复制「${text}」`);
  });

  renderAll();
})();
