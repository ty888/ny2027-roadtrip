(function () {
  "use strict";

  const CITIES = {
    hangzhou: {
      id: "hangzhou",
      name: "杭州（出发/返程）",
      x: 405,
      y: 118,
      lx: 405,
      ly: 96,
      anchor: "middle",
      province: "浙江",
      temp: "2°C ~ 10°C",
      score: 5,
      quietLabel: "反人群出发点",
      keyword: "杭州",
      role: "双家庭集合地",
      highlights: [
        "向西北 2.5h 直达皖南宁国储家滩草坪，向西南/正南 2.3–4h 直达武义、松阳、泰顺。",
        "4 个目的地全部主打「人少、空间极大、纯室外晒太阳撒欢」。"
      ],
      food: "出发前给宝宝吃清淡热乎饭菜，随车带齐温水、水果和防漏小零食。",
      stay: "装好 2 个安全座椅、2 辆伞车以及室外放电三件套（平衡车/泡泡机/野餐垫）。",
      tip: "2027 年元旦（1/1—1/3）高速正常收费不免费，按约 ¥0.50/km 预留通行费。"
    },
    songyang: {
      id: "songyang",
      name: "丽水·松阳",
      x: 216,
      y: 338,
      lx: 200,
      ly: 342,
      anchor: "end",
      province: "浙江丽水",
      temp: "3°C ~ 12°C",
      score: 5,
      quietLabel: "人少 ★★★★★",
      keyword: "松阳松阴溪绿道",
      role: "方案 A 核心（0 换宿秘境）",
      highlights: [
        "松阴溪绿道：全封闭、完全没有机动车的滨水生态绿道，路极平，适合推车/骑平衡车、浅滩捡石头看白鹭！",
        "大木山茶园：万亩连片缓坡茶园，空间大到随便跑，坐茶海观光小火车穿梭（0 爬山）。",
        "酉田村晒太阳 + 松阳明清老街（南直街）看非遗打铁铺与手工面。"
      ],
      food: "高山土鸡煲、松阳薄饼、灰汁糕、手工面条/灯盏盘（提醒老板少盐不辣给娃吃）。",
      stay: "0 换宿住松阳县城（去绿道/茶园 20–30 分钟、母婴方便）；或合订带「全屋地暖」的松阴溪畔/平田村夯土民宿。",
      tip: "避开网红高峰：若想去杨家堂/陈家铺，务必在 09:30 前或 15:30 后进村，且这两村台阶多须备腰凳；想泡汤可开车 35 分钟顺去遂昌红星坪温泉。"
    },
    wuyi: {
      id: "wuyi",
      name: "金华·武义",
      x: 366,
      y: 266,
      lx: 382,
      ly: 270,
      anchor: "start",
      province: "浙江金华",
      temp: "3°C ~ 12°C",
      score: 5,
      quietLabel: "人少 ★★★★☆",
      keyword: "武义花田美地",
      role: "方案 B 核心（千亩牧场+温泉）",
      highlights: [
        "武义花田美地（元旦正常开放）：千亩欧式城堡草坪极其分散，直奔朵朵牧场喂羊驼、梅花鹿、小兔子，坐园区小火车。",
        "俞源太极星象村：原生态明清古村，村口大片太极田与池塘边晒太阳看小鱼。",
        "晚上泡「唐风温泉 / 璟园汤温泉」，或两家合订璟园古民居私汤独栋！"
      ],
      food: "武义清水藕、溪鰟鮍鱼、农家土菜（鲜嫩清淡非常适合 2.5 岁宝宝）。",
      stay: "推荐武义温泉度假酒店或「璟园古民居私汤独栋」（两家聚会极惬意）。",
      tip: "花田美地平原湖泊风偏大，务必戴防风帽围；元旦下午通常有人工飘雪，若夜间有烟花请备儿童防噪耳罩；俞源古村石板路多备腰凳。"
    },
    lishui: {
      id: "lishui",
      name: "丽水市区(中转)",
      x: 338,
      y: 366,
      lx: 354,
      ly: 370,
      anchor: "start",
      province: "浙江丽水",
      temp: "4°C ~ 13°C",
      score: 4,
      quietLabel: "中转休整站",
      keyword: "丽水处州府城",
      role: "方案 C 弹性中转落脚点",
      highlights: [
        "若走方案 C（泰顺）不想一口气开 3.8–4h，12/31 晚可先开 2.8h 住丽水市区，次日只需 1.8h 进泰顺！",
        "1/3 返程亦可停丽水服务区或市区午饭休整放电 1 小时。"
      ],
      food: "缙云烧饼、清淡砂锅粥/馄饨、丽水山耕小炒。",
      stay: "处州府城/银泰周边中高端连锁酒店（地下车库友好、上高速快）。",
      tip: "带 2.5 岁宝宝分段跑浙南线非常省心，晚饭后出发娃在车上直接入睡。"
    },
    taishun: {
      id: "taishun",
      name: "温州·泰顺",
      x: 362,
      y: 466,
      lx: 346,
      ly: 470,
      anchor: "end",
      province: "浙江温州",
      temp: "5°C ~ 14°C",
      score: 5,
      quietLabel: "人少 ★★★★★",
      keyword: "泰顺云岚牧场",
      role: "方案 C 核心（往南最暖）",
      highlights: [
        "浙南白天阳光下体感比杭州暖和 3–5℃，元旦极度小众不排队！",
        "云岚牧场高山大草坪近距离喂奶牛、看大风车奔跑；松垟花开火车乐园玩户外森林小火车与低龄城堡滑梯。",
        "泗溪古廊桥（北涧桥/溪东桥）平路溪边踩鹅卵石、喂小鱼；晚上泡承天氡泉私汤。"
      ],
      food: "泰顺散养土鸡汤、溪鱼豆腐煲、土豆饼、婆饼（清淡原味宝宝爱吃）。",
      stay: "「承天氡泉 / 华东大峡谷温泉度假村」（优先订带私汤池房型）。",
      tip: "云岚牧场山顶风较凉，建议午后阳光最暖时去，防风帽围带齐；浙南山区高速多隧道弯道注意控速。"
    },
    ningguo: {
      id: "ningguo",
      name: "皖南·宁国(储家滩)",
      x: 152,
      y: 110,
      lx: 152,
      ly: 140,
      anchor: "middle",
      province: "安徽宣城",
      temp: "1°C ~ 10°C",
      score: 5,
      quietLabel: "人少 ★★★★★",
      keyword: "宁国储家滩",
      role: "方案 D 核心（零门票草坪）",
      highlights: [
        "元旦几乎零旅行团！储家滩水面宽阔、岸边大草坪极平整，带防潮野餐垫、平衡车、泡泡机就能玩一下午。",
        "沿着平缓的青龙湾湖畔公路慢兜风，顺逛人少的恩龙世界木屋村草坪散步看孔雀。"
      ],
      food: "皖南土鸡锅、笋干炖肉、河虾、蒸蛋（让老板清淡少辣）。",
      stay: "两家合包一栋青龙湾/储家滩周边带大院子和「全屋地暖」的独栋民宿，晚上围炉聊天超爽。",
      tip: "⚠ 切记：只走平缓青龙湾湖畔公路，带娃切勿走陡峭多弯的桃岭七十二拐！草坪近水边注意看护宝宝防踩湿。"
    }
  };

  const PLANS = {
    A: {
      id: "A",
      shortName: "方案 A · 丽水松阳",
      badge: "最懂行 · 真秘境",
      badgeClass: "badge-rec",
      driveMeta: "约 3–3.2h",
      oneWayTime: "3–3.2h",
      distance: 580,
      quietStars: "★★★★★",
      outdoorDesc: "无车绿道 + 茶园小火车",
      coreOutdoor: "无机动车滨水绿道骑车/捡石头 + 万亩茶园小火车",
      eveningRelax: "松阳土菜/夯土民宿烤火（可选 35m 遂昌泡温泉）",
      suggestDays: "3天2晚",
      defaultNights: 2,
      kidStars: "★★★★★",
      kidLabel: "0 换宿 · 极度松弛",
      bannerClass: "",
      bannerHtml: "<strong>最懂行的反人群秘境（★★★★★）：</strong>松阳被称作「最后的江南秘境」，元旦几乎没有网红大景区的拥挤感！<strong>松阴溪全封闭无机动车绿道</strong>推车/平衡车无敌爽，<strong>大木山茶园</strong>坐小火车穿梭万亩茶海 0 爬山，0 换宿住县城轻松吃住。",
      routeNodes: ["hangzhou", "songyang"],
      sleepNodes: ["songyang"],
      segLabels: [{ from: "hangzhou", to: "songyang", text: "270km · 3h" }],
      defaultCity: "songyang",
      hotelPerNightTotal: 1200,
      foodTicketsTotalPerDay: 900,
      days: [
        {
          pill: "Day 1 · 1/1",
          isEve: true,
          title: "杭州 → 松阳 · 松阴溪绿道晒太阳撒欢",
          km: "约 270 km",
          time: "约 3–3.2 小时",
          highway: "长深高速 G25 转溧宁高速",
          tags: [
            { text: "🌿 无机动车绿道", cls: "stroller" },
            { text: "🚲 可骑平衡车", cls: "stroller" },
            { text: "🏠 0 换宿开始", cls: "" }
          ],
          schedule: "08:30 杭州出发，约 11:45 抵松阳县城吃热乎土菜并入住休整。14:00–16:30 趁阳光最暖去「松阴溪绿道」：全封闭无车滨水步道极平，两娃骑平衡车/坐伞车、在浅滩捡石头、看白鹭与冬日芦苇荡！",
          food: "午餐/晚餐：高山土鸡煲、松阳薄饼、清炒时蔬（提醒少盐不辣给娃吃）。",
          hotel: "推荐 0 换宿住「松阳县城」品质酒店（去各点 20–30 分钟、餐饮医疗方便），或两家合订带全屋地暖的松阴溪畔民宿。",
          navKeyword: "松阳松阴溪绿道",
          navLabel: "松阴溪绿道",
          warn: "溪边傍晚风凉，务必备防风帽围与 1–2 双替换鞋袜（捡石头容易踩湿）。"
        },
        {
          pill: "Day 2 · 1/2",
          isEve: false,
          title: "大木山茶园小火车 + 清静酉田村（可选泡温泉）",
          km: "当地约 30 km",
          time: "单段 20–30 分钟",
          highway: "松阳景观公路",
          tags: [
            { text: "🚂 茶海观光小火车", cls: "stroller" },
            { text: "☀️ 人少酉田村晒太阳", cls: "" }
          ],
          schedule: "09:30–11:30 打卡「大木山茶园」：万亩缓坡茶园视野无敌，直接坐茶海观光小火车穿梭（2.5 岁超兴奋、0 爬山）！下午避开人多台阶陡的陈家铺/杨家堂，选极其清静的「酉田村」看老宅黄泥墙晒太阳（若想泡温泉，也可开车 35 分钟顺去遂昌红星坪温泉）。",
          food: "午餐：茶园附近农家乐（茶香鸡、高山蔬菜）；晚餐回县城自由觅食。",
          hotel: "继续连住松阳原酒店/民宿（第 2 晚）。",
          navKeyword: "松阳大木山茶园",
          navLabel: "大木山茶园",
          warn: "如果临时想去杨家堂/陈家铺，务必在 09:30 前或 15:30 后进村避开高峰，且村内台阶多须备腰凳。"
        },
        {
          pill: "Day 3 · 1/3",
          isEve: false,
          title: "松阳明清老街逛早市 → 午睡发车返杭",
          km: "约 270 km",
          time: "约 3–3.2 小时",
          highway: "溧宁 / 长深高速 G25 返杭",
          tags: [
            { text: "🏮 活着的老街烟火", cls: "stroller" },
            { text: "💤 13:00 午睡回杭", cls: "sleep" }
          ],
          schedule: "09:30 趁人少慢逛「松阳明清古街（南直街）」，带两娃看传统打铁铺、老师傅做手工面，吃软糯灰汁糕。12:00 午饭后 13:00 趁两娃午睡发车，约 16:00–16:30 轻松回到杭州。",
          food: "老街小吃：灰汁糕、手工面条、灯盏盘（给娃选软糯不噎口的食物）。",
          hotel: "当晚回到杭州家中，从容收心。",
          navKeyword: "松阳明清古街",
          navLabel: "松阳明清古街",
          warn: ""
        }
      ]
    },
    B: {
      id: "B",
      shortName: "方案 B · 金华武义",
      badge: "喂萌宠 + 真温泉",
      badgeClass: "badge-easy",
      driveMeta: "约 2.2–2.5h",
      oneWayTime: "2.2–2.5h",
      distance: 430,
      quietStars: "★★★★☆",
      outdoorDesc: "千亩牧场 + 温泉",
      coreOutdoor: "千亩花田美地草坪 + 朵朵牧场喂羊驼梅花鹿 + 古村",
      eveningRelax: "武义真温泉（或两家包栋璟园私汤小院）",
      suggestDays: "2天1晚 / 3天2晚",
      defaultNights: 1,
      kidStars: "★★★★★",
      kidLabel: "车程短 · 喂动物+泡汤",
      bannerClass: "",
      bannerHtml: "<strong>千亩户外喂萌宠 + 真温泉（★★★★☆）：</strong>车程仅 <strong>2.2–2.5 小时</strong>！千亩花田美地人流极其分散，2.5 岁宝宝可以喂羊驼、梅花鹿、坐小火车；下午逛非商业化俞源古村，晚上泡武义真温泉，<strong>2 天 1 晚或 3 天 2 晚都极舒适！</strong>",
      routeNodes: ["hangzhou", "wuyi"],
      sleepNodes: ["wuyi"],
      segLabels: [{ from: "hangzhou", to: "wuyi", text: "195km · 2.3h" }],
      defaultCity: "wuyi",
      hotelPerNightTotal: 1500,
      foodTicketsTotalPerDay: 1100,
      days: [
        {
          pill: "Day 1 · 1/1",
          isEve: true,
          title: "杭州 → 武义 · 花田美地牧场喂萌宠撒欢",
          km: "约 195 km",
          time: "约 2.2–2.5 小时",
          highway: "长深高速 G25 / 沪昆高速",
          tags: [
            { text: "🦙 喂羊驼梅花鹿", cls: "stroller" },
            { text: "❄️ 元旦飘雪氛围", cls: "" },
            { text: "🛒 园区大备推车", cls: "stroller" }
          ],
          schedule: "08:30 杭州出发，11:00 抵武义吃鲜嫩土菜。13:00–16:30 畅玩「武义花田美地」（元旦正常开放）：千亩欧式城堡草坪随便跑、直奔朵朵牧场喂羊驼/梅花鹿/小兔子、坐观光车小火车，下午通常还有户外人工飘雪！",
          food: "午餐/晚餐：武义清水藕、溪鰟鮍鱼、农家土鸡汤（清淡原味宝宝爱吃）。",
          hotel: "推荐入住武义温泉度假酒店（如唐风温泉）或两家合订「璟园古民居私汤独栋」（确认全屋地暖）。",
          navKeyword: "武义花田美地",
          navLabel: "武义花田美地",
          warn: "花田美地平原湖泊风偏大，务必戴防风帽围与厚羽绒；若有跨年烟花，请给宝宝备儿童防噪耳罩。"
        },
        {
          pill: "Day 2 · 1/2",
          isEve: false,
          title: "俞源太极星象村 + 惬意泡武义真温泉",
          km: "当地约 25 km",
          time: "20–30 分钟",
          highway: "武义县内景观路",
          tags: [
            { text: "🏡 非商业古村晒太阳", cls: "" },
            { text: "♨️ 温水池控时 15m", cls: "stroller" }
          ],
          schedule: "09:30–11:30 逛「俞源太极星象村」，在开阔村口看太极田、池塘小鱼、晒太阳慢走（石板路多备腰凳）。午饭后去「唐风温泉 / 璟园汤温泉」惬意泡汤驱寒！若选 2 天 1 晚则傍晚返杭，若选 3 天 2 晚则续住一晚。",
          food: "俞源周边农家乐或温泉度假村餐厅。",
          hotel: "2天1晚傍晚 17:00 启程 2.3h 返杭；3天2晚连住温泉酒店。",
          navKeyword: "武义俞源太极星象村",
          navLabel: "俞源太极星象村",
          warn: "2.5 岁宝宝泡温泉优先选 38–40℃ 浅水池，每次 10–15 分钟即起身喝温水裹浴巾。"
        },
        {
          pill: "Day 3 · 1/3",
          isEve: false,
          title: "（3天2晚可选）自然醒慢泡早汤 → 2.3h 返杭",
          km: "约 195 km",
          time: "约 2.2–2.5 小时",
          highway: "长深高速 G25 返杭",
          tags: [
            { text: "☀️ 不赶路慢返程", cls: "stroller" }
          ],
          schedule: "若玩 3 天 2 晚，睡到自然醒二刷早汤或去武义温泉小镇周边草坪晒太阳，11:00–13:00 轻松启程 2.3h 回到杭州。",
          food: "酒店自助早 + 沿途/武义县城清淡简餐。",
          hotel: "轻松回到杭州家中。",
          navKeyword: "杭州",
          navLabel: "返回杭州",
          warn: ""
        }
      ]
    },
    C: {
      id: "C",
      shortName: "方案 C · 温州泰顺",
      badge: "往南最暖 · 小众",
      badgeClass: "badge-warm",
      driveMeta: "约 3.8–4h",
      oneWayTime: "3.8–4h（可拆段）",
      distance: 790,
      quietStars: "★★★★★",
      outdoorDesc: "高山牧场 + 森林小火车",
      coreOutdoor: "云岚牧场大草坪喂奶牛 + 户外森林小火车 + 溪边廊桥",
      eveningRelax: "承天氡泉私汤（往南更暖，5–14℃）",
      suggestDays: "3天2晚",
      defaultNights: 2,
      kidStars: "★★★★☆",
      kidLabel: "小众暖和 · 童话牧场",
      bannerClass: "",
      bannerHtml: "<strong>一路往南最暖和（★★★★★ 人少）：</strong>元旦极度小众不堵车不排队，白天阳光下体感比杭州暖 3–5℃！<strong>云岚牧场喂奶牛 + 松垟花开户外森林小火车 + 承天氡泉私汤</strong>，若不想一口气开 4h，可 12/31 晚先开 2.8h 住丽水。",
      routeNodes: ["hangzhou", "lishui", "taishun"],
      sleepNodes: ["taishun"],
      segLabels: [
        { from: "hangzhou", to: "lishui", text: "265km · 2.8h" },
        { from: "lishui", to: "taishun", text: "140km · 1.8h" }
      ],
      defaultCity: "taishun",
      hotelPerNightTotal: 1550,
      foodTicketsTotalPerDay: 950,
      days: [
        {
          pill: "Day 1 · 1/1",
          isEve: true,
          title: "杭州南下泰顺 · 云岚牧场大草坪喂奶牛",
          km: "约 370 km",
          time: "3.8–4h（中转1.8h）",
          highway: "长深 G25 / 文泰高速",
          tags: [
            { text: "🐄 纯户外喂奶牛", cls: "stroller" },
            { text: "♨️ 晚泡承天氡泉", cls: "" }
          ],
          schedule: "建议 08:00 出发直奔泰顺（或 12/31 晚提前住丽水，今早仅开 1.8h！）。下午趁阳光最暖去「云岚牧场」高山大草坪喂奶牛、看大风车奔跑撒欢，傍晚入住承天氡泉度假村泡私汤。",
          food: "泰顺散养土鸡汤、溪鱼豆腐煲、土豆饼、婆饼（清淡原味宝宝爱吃）。",
          hotel: "连住 2 晚「承天氡泉 / 华东大峡谷温泉度假村」（优先订带私汤池与地暖房型）。",
          navKeyword: "泰顺云岚牧场",
          navLabel: "泰顺云岚牧场",
          warn: "云岚牧场山顶风凉，务必戴防风帽围；浙南高速多隧道弯道注意控速。"
        },
        {
          pill: "Day 2 · 1/2",
          isEve: false,
          title: "松垟花开森林小火车 + 泗溪古廊桥溪边玩水",
          km: "当地约 35 km",
          time: "单段 20–30 分钟",
          highway: "泰顺景观县道",
          tags: [
            { text: "🚂 低龄森林小火车", cls: "stroller" },
            { text: "🪨 溪边踩鹅卵石", cls: "" }
          ],
          schedule: "上午玩「松垟花开火车乐园」（专为低龄打造的户外森林小火车 + 城堡滑梯）。下午带两娃去非遗「泗溪古廊桥（北涧桥 / 溪东桥）」溪边平路踩鹅卵石、喂小鱼，傍晚回酒店二刷温泉。",
          food: "泗溪镇农家菜：土鸡煲、高山时蔬、手工豆腐。",
          hotel: "继续连住泰顺温泉度假村（第 2 晚）。",
          navKeyword: "泰顺松垟花开火车乐园",
          navLabel: "松垟花开火车乐园",
          warn: "溪边玩耍防打湿鞋袜，备替换鞋；出水泡汤后立刻披浴巾保暖。"
        },
        {
          pill: "Day 3 · 1/3",
          isEve: false,
          title: "睡到自然醒 · 丽水/金华服务区午饭休整返杭",
          km: "约 390 km",
          time: "约 4–4.5 小时",
          highway: "文泰 / 长深高速 G25 返杭",
          tags: [
            { text: "💤 中途放电 1h", cls: "sleep" }
          ],
          schedule: "09:00 早饭后退房返杭，中途在丽水或金华服务区休整午饭放电 1 小时，趁宝宝午睡开完后半程，15:00 前轻松到家。",
          food: "酒店早餐 + 服务区/金华市区清淡简餐。",
          hotel: "回到杭州家中。",
          navKeyword: "杭州",
          navLabel: "返回杭州",
          warn: ""
        }
      ]
    },
    D: {
      id: "D",
      shortName: "方案 D · 皖南宁国",
      badge: "极致清静 · 零门票",
      badgeClass: "badge-fire",
      driveMeta: "约 2.5h",
      oneWayTime: "2.5h",
      distance: 440,
      quietStars: "★★★★★",
      outdoorDesc: "草坪野餐 + 湖畔兜风",
      coreOutdoor: "储家滩大草坪晒太阳/丢石子/吹泡泡 + 青龙湾兜风",
      eveningRelax: "两家合包山野地暖独栋民宿吃土鸡锅",
      suggestDays: "2天1晚",
      defaultNights: 1,
      kidStars: "★★★★★",
      kidLabel: "零门票 · 露营躺平感",
      bannerClass: "",
      bannerHtml: "<strong>极致清静 · 零门票露营感（★★★★★）：</strong>元旦几乎没有旅行团！<strong>储家滩大草坪</strong>极平整、水面宽阔，带上防潮野餐垫、平衡车和泡泡机，两娃能撒欢一下午；晚上两家合包一栋带院子和<strong>全屋地暖</strong>的独栋民宿吃皖南土鸡锅，性价比极高！",
      routeNodes: ["hangzhou", "ningguo"],
      sleepNodes: ["ningguo"],
      segLabels: [{ from: "hangzhou", to: "ningguo", text: "200km · 2.5h" }],
      defaultCity: "ningguo",
      hotelPerNightTotal: 1100,
      foodTicketsTotalPerDay: 800,
      days: [
        {
          pill: "Day 1 · 1/1",
          isEve: true,
          title: "杭州 → 皖南宁国 · 储家滩大草坪撒欢躺平",
          km: "约 200 km",
          time: "约 2.5 小时",
          highway: "杭徽 / 宣桐高速",
          tags: [
            { text: "🧺 零门票野餐草坪", cls: "stroller" },
            { text: "🫧 泡泡机+平衡车", cls: "stroller" }
          ],
          schedule: "09:00 杭州出发，11:30 抵宁国吃皖南土菜。13:30–16:30 在「储家滩」岸边大草坪铺好防潮野餐垫、煮热茶零食，两娃在草地追泡泡踢球、骑平衡车、河边丢石子，大人晒太阳聊天极放松！傍晚入住地暖独栋民宿吃土鸡锅。",
          food: "午餐/晚餐：皖南土鸡锅、笋干炖肉、河虾、蒸蛋（清淡不辣宝宝超爱）。",
          hotel: "两家合包青龙湾/储家滩周边带大院子和「全屋地暖」的独栋民宿。",
          navKeyword: "宁国储家滩",
          navLabel: "宁国储家滩",
          warn: "草坪靠近水面，务必随时看护宝宝别踩进浅水区；提前电话确认民宿全屋地暖开启。"
        },
        {
          pill: "Day 2 · 1/2",
          isEve: false,
          title: "青龙湾湖畔慢兜风 + 恩龙木屋村草坪 → 返杭",
          km: "约 220 km",
          time: "午后 2.5h 回杭",
          highway: "青龙湾环湖路 → 返杭",
          tags: [
            { text: "🚗 只走平缓湖畔路", cls: "" },
            { text: "💤 午睡轻松回杭", cls: "sleep" }
          ],
          schedule: "睡到自然醒早饭后，沿着平缓的「青龙湾湖畔公路」慢兜风，顺逛人少的「恩龙世界木屋村」大草坪散步看孔雀。午饭后 13:00 趁两娃午睡开 2.5 小时稳稳回到杭州！",
          food: "民宿土鸡汤面早餐 + 宁国本地土菜馆午饭。",
          hotel: "2天1晚下午 15:30 轻松到家（若玩 3天2晚可多加一天周边农家慢节奏）。",
          navKeyword: "宁国恩龙世界木屋村",
          navLabel: "恩龙世界木屋村",
          warn: "⚠ 安全提醒：带 2.5 岁宝宝切勿开去陡峭急弯的「桃岭七十二拐」，只走平缓湖畔公路即可。"
        }
      ]
    }
  };

  const CHECKLIST_DATA = [
    {
      group: "室外放电三件套（灵魂装备）",
      items: [
        { id: "out-bike", text: "2 辆平衡车 / 滑步车（松阴溪绿道、储家滩大草坪神器）" },
        { id: "out-bubble", text: "泡泡机 + 备用电池泡泡水 + 软球（两娃草坪互追放电）" },
        { id: "out-mat", text: "加厚防潮野餐垫 + 保温热茶壶（大人草坪晒太阳躺平）" },
        { id: "out-bucket", text: "小桶小铲子 / 捞鱼网（溪边浅滩捡石头玩沙必备）" }
      ]
    },
    {
      group: "推车安全与两车协同",
      items: [
        { id: "safe-seat", text: "2 个儿童安全座椅（检查 ISOFIX 接口与头枕高度）" },
        { id: "safe-stroller", text: "2 辆轻便折叠伞车 + 腰凳/背带（草坪绿道推车 / 古村台阶腰凳）" },
        { id: "safe-walkie", text: "高德地图组队导航 + 一对对讲机（两车前后照应）" },
        { id: "safe-ear", text: "儿童防噪耳罩（武义花田美地若遇跨年烟花备用）" }
      ]
    },
    {
      group: "冬季纯室外防风保暖",
      items: [
        { id: "cloth-down", text: "防风厚羽绒服 / 冲锋衣（山谷草坪风大，最外层防风关键）" },
        { id: "cloth-acc", text: "防风帽、围巾、手套 + 推车专用轻便小盖毯" },
        { id: "cloth-shoes", text: "多备 1–2 双替换鞋袜（溪边捡石头、草地奔跑容易打湿）" },
        { id: "cloth-spa", text: "宝宝泳衣 + 防水纸尿裤 + 连帽大浴巾（武义/泰顺/遂昌泡汤）" }
      ]
    },
    {
      group: "临期订房确认与应急",
      items: [
        { id: "chk-heat", text: "下单前电话确认民宿有「全屋地暖」（及私汤是否免费放水）" },
        { id: "med-temp", text: "耳温枪 + 退热贴 + 美林/泰诺林 + 生理盐水喷鼻剂" },
        { id: "med-gi", text: "益生菌、创可贴、碘伏棉签、高保湿润肤霜与唇膏" },
        { id: "med-diaper", text: "纸尿裤/拉拉裤（1.2倍量）、柔纸巾、湿巾、保温杯与便携零食" }
      ]
    }
  ];

  const STORAGE_KEY = "ny2027_outdoor_quiet_v4";

  let state = {
    plan: "A",
    city: "songyang",
    nights: 2, // 1 | 2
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
      // ignore storage errors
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

  function calcBudgetFor(planId, nights, carMode, fuelMode) {
    const plan = PLANS[planId];
    const dist = plan.distance;
    const cars = carMode === "two" ? 2 : 1;
    const days = nights + 1;

    // 元旦高速不免费：约 0.50 元/公里/车
    const toll = Math.round(dist * 0.5) * cars;
    // 能耗：燃油约 0.65 元/公里/车；电车约 0.20 元/公里/车
    const unitFuel = fuelMode === "gas" ? 0.65 : 0.2;
    const fuel = Math.round(dist * unitFuel) * cars;
    // 租大 MPV 按天数（2天约 ¥1,600，3天约 ¥2,200）
    const rental = carMode === "mpv_rent" ? (nights === 1 ? 1600 : 2200) : 0;
    // 住宿按 nights × 2 间/独栋测算
    const hotel = plan.hotelPerNightTotal * nights;
    // 餐饮与少量门票按天数
    const foodTickets = plan.foodTicketsTotalPerDay * days;

    const total = toll + fuel + rental + hotel + foodTickets;
    const perFamily = Math.round(total / 2);
    return { dist, cars, nights, days, toll, fuel, rental, hotel, foodTickets, total, perFamily };
  }

  function syncNightsButtons() {
    document.querySelectorAll("#nightsModeControl .seg-btn").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.nights) === state.nights);
    });
  }

  function selectPlan(nextPlan, shouldScroll) {
    if (!PLANS[nextPlan]) return;
    state.plan = nextPlan;
    state.city = PLANS[nextPlan].defaultCity;
    state.nights = PLANS[nextPlan].defaultNights;
    syncNightsButtons();
    renderCompareTable();
    renderPlanTabsAndSummary();
    renderMap();
    renderCityDetail();
    renderTimeline();
    renderBudget();
    if (shouldScroll) {
      const target = document.getElementById("plans");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function renderCompareTable() {
    const tbody = document.getElementById("compareTableBody");
    tbody.innerHTML = Object.values(PLANS)
      .map((p) => {
        const b = calcBudgetFor(p.id, p.defaultNights, state.carMode, state.fuelMode);
        const active = p.id === state.plan;
        return `
        <tr class="${active ? "active-row" : ""}" data-select-plan="${p.id}">
          <td>
            <span class="cmp-name">${p.shortName}</span>
            <span class="cmp-tag ${p.badgeClass}">${p.badge}</span>
          </td>
          <td>${p.driveMeta}</td>
          <td><span class="cmp-stars">${p.quietStars}</span></td>
          <td>${p.coreOutdoor}</td>
          <td>${p.eveningRelax}</td>
          <td class="num"><span class="cmp-pill">${p.suggestDays}</span></td>
          <td class="num"><span class="cmp-aa">${formatRMB(b.perFamily)}</span></td>
        </tr>`;
      })
      .join("");
  }

  function renderPlanTabsAndSummary() {
    const plan = PLANS[state.plan];
    const budget = calcBudgetFor(state.plan, state.nights, state.carMode, state.fuelMode);

    document.querySelectorAll(".plan-tab").forEach((btn) => {
      const active = btn.dataset.plan === state.plan;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    const banner = document.getElementById("planSummaryBanner");
    banner.className = "plan-banner" + (plan.bannerClass ? " " + plan.bannerClass : "");
    banner.innerHTML = plan.bannerHtml;

    const metrics = [
      { label: "单程车程", value: plan.oneWayTime, sub: "杭州出发直达" },
      { label: "全程往返里程", value: plan.distance.toLocaleString("zh-CN") + " km", sub: "含当地串点" },
      { label: "人少清静指数", value: plan.quietStars, sub: "反人群大空间" },
      { label: "纯室外主打", value: plan.outdoorDesc, sub: plan.kidLabel },
      {
        label: "每家 AA 预估",
        value: formatRMB(budget.perFamily),
        sub: `${state.nights} 晚 · ${state.carMode === "two" ? "2辆家用车" : state.carMode === "mpv_own" ? "1辆自有MPV" : "1辆租大MPV"}`,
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

  function drawCurvePath(svgNS, p1, p2, bend) {
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2;
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const cx = mx - dy * bend;
    const cy = my + dx * bend;
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", `M ${p1.x} ${p1.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${p2.x} ${p2.y}`);
    return path;
  }

  function renderMap() {
    const plan = PLANS[state.plan];
    const svgNS = "http://www.w3.org/2000/svg";

    const refGroup = document.getElementById("svgRefRoutes");
    const activeGroup = document.getElementById("svgActiveRoute");
    const segGroup = document.getElementById("svgSegBadges");
    const nodeGroup = document.getElementById("svgCityNodes");

    refGroup.innerHTML = "";
    activeGroup.innerHTML = "";
    segGroup.innerHTML = "";
    nodeGroup.innerHTML = "";

    // 其他方案淡虚线
    const drawn = new Set();
    Object.values(PLANS).forEach((p) => {
      if (p.id === state.plan) return;
      for (let i = 0; i < p.routeNodes.length - 1; i++) {
        const key = `${p.routeNodes[i]}-${p.routeNodes[i + 1]}`;
        if (drawn.has(key)) continue;
        drawn.add(key);
        const path = drawCurvePath(svgNS, CITIES[p.routeNodes[i]], CITIES[p.routeNodes[i + 1]], 0.08);
        path.setAttribute("fill", "none");
        path.setAttribute("stroke", "#A3B3AD");
        path.setAttribute("stroke-width", "2.2");
        path.setAttribute("stroke-dasharray", "6 6");
        path.setAttribute("opacity", "0.72");
        refGroup.appendChild(path);
      }
    });

    // 当前方案高亮实线
    const route = plan.routeNodes;
    for (let i = 0; i < route.length - 1; i++) {
      const path = drawCurvePath(svgNS, CITIES[route[i]], CITIES[route[i + 1]], 0.08);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", "#D96B38");
      path.setAttribute("stroke-width", "4");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("marker-end", "url(#arrowActive)");
      activeGroup.appendChild(path);
    }

    // 里程胶囊
    plan.segLabels.forEach((sl) => {
      const a = CITIES[sl.from];
      const b = CITIES[sl.to];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const x = (a.x + b.x) / 2 - dy * 0.05;
      const y = (a.y + b.y) / 2 + dx * 0.05;
      const w = sl.text.length * 6.2 + 14;

      const g = document.createElementNS(svgNS, "g");
      const rect = document.createElementNS(svgNS, "rect");
      rect.setAttribute("x", (x - w / 2).toFixed(1));
      rect.setAttribute("y", (y - 9.5).toFixed(1));
      rect.setAttribute("width", w.toFixed(1));
      rect.setAttribute("height", "19");
      rect.setAttribute("rx", "9.5");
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

    // 城市节点（分圆点层与文字层，避免遮挡）
    const activeSet = new Set(plan.routeNodes);
    const sleepSet = new Set(plan.sleepNodes);
    const dotLayer = document.createElementNS(svgNS, "g");
    const labelLayer = document.createElementNS(svgNS, "g");
    nodeGroup.appendChild(dotLayer);
    nodeGroup.appendChild(labelLayer);

    Object.values(CITIES).forEach((c) => {
      const isActive = activeSet.has(c.id);
      const isSleep = sleepSet.has(c.id);
      const isHub = c.id === "hangzhou";
      const isSelected = state.city === c.id;

      const onClick = () => {
        state.city = c.id;
        renderMap();
        renderCityDetail();
      };

      const gDot = document.createElementNS(svgNS, "g");
      gDot.setAttribute("class", "city-node-group");
      gDot.addEventListener("click", onClick);

      const hit = document.createElementNS(svgNS, "circle");
      hit.setAttribute("cx", c.x);
      hit.setAttribute("cy", c.y);
      hit.setAttribute("r", "22");
      hit.setAttribute("class", "city-hit");
      gDot.appendChild(hit);

      if (isSelected) {
        const ring = document.createElementNS(svgNS, "circle");
        ring.setAttribute("cx", c.x);
        ring.setAttribute("cy", c.y);
        ring.setAttribute("r", "15");
        ring.setAttribute("fill", "rgba(217,107,56,0.22)");
        ring.setAttribute("stroke", "#D96B38");
        ring.setAttribute("stroke-width", "1.6");
        gDot.appendChild(ring);
      }

      const dot = document.createElementNS(svgNS, "circle");
      dot.setAttribute("cx", c.x);
      dot.setAttribute("cy", c.y);
      dot.setAttribute("r", isHub ? "9.5" : isSleep ? "8" : isActive ? "6.2" : "5");
      dot.setAttribute(
        "fill",
        isSelected ? "#D96B38" : isHub || isSleep ? "#1B4D45" : isActive ? "#E89167" : "#9BA9A5"
      );
      dot.setAttribute("stroke", "#FFFFFF");
      dot.setAttribute("stroke-width", isHub || isSleep ? "2.6" : "2");
      dot.setAttribute("class", "city-dot");
      if (isHub || isSleep || isSelected) {
        dot.setAttribute("filter", "url(#softShadow)");
      }
      gDot.appendChild(dot);
      dotLayer.appendChild(gDot);

      const gLbl = document.createElementNS(svgNS, "g");
      gLbl.setAttribute("class", "city-node-group");
      gLbl.addEventListener("click", onClick);

      const labelText = isSleep ? `${c.name} ☾` : isHub ? `★ ${c.name}` : c.name;
      const text = document.createElementNS(svgNS, "text");
      text.setAttribute("x", c.lx);
      text.setAttribute("y", c.ly);
      text.setAttribute("text-anchor", c.anchor);
      text.setAttribute(
        "class",
        "city-label-text" + (isSelected ? " selected" : !isActive ? " muted" : "")
      );
      text.textContent = labelText;

      const cjkCount = (labelText.match(/[\u4e00-\u9fa5]/g) || []).length;
      const otherCount = labelText.length - cjkCount;
      const estW = cjkCount * 12.1 + otherCount * 7.2 + 12;
      let rectX = c.lx - 6;
      if (c.anchor === "end") rectX = c.lx - estW + 6;
      if (c.anchor === "middle") rectX = c.lx - estW / 2;

      const bg = document.createElementNS(svgNS, "rect");
      bg.setAttribute("x", rectX.toFixed(1));
      bg.setAttribute("y", (c.ly - 13).toFixed(1));
      bg.setAttribute("width", estW.toFixed(1));
      bg.setAttribute("height", "18");
      bg.setAttribute("class", "city-label-bg");

      gLbl.appendChild(bg);
      gLbl.appendChild(text);
      labelLayer.appendChild(gLbl);
    });
  }

  function renderCityDetail() {
    const c = CITIES[state.city] || CITIES.songyang;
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

      <div class="cd-badge-row">
        <span class="cd-score">室外推荐：${stars}</span>
        <span class="cd-free">${c.quietLabel}</span>
      </div>

      <div class="cd-block">
        <h4>纯室外玩法亮点</h4>
        <ul>
          ${c.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
      </div>

      <div class="cd-block">
        <h4>🍽 本地土菜（大人 + 宝宝）</h4>
        <p>${c.food}</p>
      </div>

      <div class="cd-block">
        <h4>🏨 住宿与地暖提醒</h4>
        <p>${c.stay}</p>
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
            <div class="drive-info">推荐路线：<strong>${d.highway}</strong></div>
            <div class="tag-row">
              ${d.tags.map((t) => `<span class="mini-tag ${t.cls}">${t.text}</span>`).join("")}
            </div>
          </div>

          <div class="day-grid">
            <div class="info-box full">
              <h4>室外节奏与玩乐安排</h4>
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
    const b = calcBudgetFor(state.plan, state.nights, state.carMode, state.fuelMode);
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
          <div class="bh-label">两家合计总预算（${b.days}天${b.nights}晚 · ${carDesc} · ${fuelDesc}）</div>
          <div class="bh-value">${formatRMB(b.total)}</div>
          <div class="bh-sub">${PLANS[state.plan].shortName} · 约 ${b.dist.toLocaleString("zh-CN")} km</div>
        </div>
        <div class="budget-highlight aa">
          <div class="bh-label">单个家庭 AA 预估（吃住行全含）</div>
          <div class="bh-value">${formatRMB(b.perFamily)}</div>
          <div class="bh-sub">元旦高速不免费，可自由切换 1 晚 / 2 晚测算</div>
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
                  <td>元旦 ${b.days} 天参考均价（GL8/腾势 D9 等）</td>
                  <td class="num">${formatRMB(b.rental)}</td>
                  <td class="num">${formatRMB(b.rental / 2)}</td>
                </tr>`
              : ""
          }
          <tr>
            <td>${b.nights} 晚住宿（2 间/独栋）</td>
            <td>建议优先确认含「全屋地暖」房型</td>
            <td class="num">${formatRMB(b.hotel)}</td>
            <td class="num">${formatRMB(b.hotel / 2)}</td>
          </tr>
          <tr>
            <td>餐饮 + 门票</td>
            <td>4 大 2 小 ${b.days} 天土菜小吃及少量门票（宁国基本零门票）</td>
            <td class="num">${formatRMB(b.foodTickets)}</td>
            <td class="num">${formatRMB(b.foodTickets / 2)}</td>
          </tr>
        </tbody>
      </table>
      <p class="budget-footnote">注：预算为合理参考区间，实际花费以临期房态价格及两家餐饮消费为准。</p>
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
    syncNightsButtons();
    renderCompareTable();
    renderPlanTabsAndSummary();
    renderMap();
    renderCityDetail();
    renderTimeline();
    renderBudget();
    renderChecklist();
  }

  document.getElementById("compareTableBody").addEventListener("click", (e) => {
    const row = e.target.closest("tr[data-select-plan]");
    if (!row) return;
    selectPlan(row.dataset.selectPlan, true);
  });

  document.querySelectorAll(".plan-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectPlan(btn.dataset.plan, false);
    });
  });

  document.getElementById("nightsModeControl").addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    state.nights = Number(btn.dataset.nights);
    syncNightsButtons();
    renderPlanTabsAndSummary();
    renderBudget();
  });

  document.getElementById("carModeControl").addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    state.carMode = btn.dataset.car;
    document.querySelectorAll("#carModeControl .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderCompareTable();
    renderPlanTabsAndSummary();
    renderBudget();
  });

  document.getElementById("fuelModeControl").addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    state.fuelMode = btn.dataset.fuel;
    document.querySelectorAll("#fuelModeControl .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderCompareTable();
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
    copyText(window.location.href, "已复制「人少+纯室外」路书链接，可发群拍板");
  });

  document.body.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy]");
    if (!copyBtn) return;
    const text = copyBtn.getAttribute("data-copy");
    copyText(text, `已复制「${text}」`);
  });

  renderAll();
})();
