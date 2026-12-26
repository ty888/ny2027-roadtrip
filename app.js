(function () {
  "use strict";

  const CITIES = {
    hangzhou: {
      id: "hangzhou",
      name: "杭州（出发地）",
      x: 300,
      y: 212,
      lx: 300,
      ly: 192,
      anchor: "middle",
      province: "浙江",
      temp: "2°C ~ 10°C",
      score: 5,
      freePolicy: "出发/返程中心",
      keyword: "杭州",
      role: "双家庭集合与返程终点",
      highlights: [
        "距离四大精选目的地均在 2–4 小时黄金自驾圈内，真正做到不赶路、不折腾 2.5 岁宝宝。",
        "12/31 晚吃过晚饭出发刚好卡位宝宝夜间入睡；1/3 中午或下午早早返程到家休整。"
      ],
      food: "出发前在杭州给娃吃清淡热乎的晚饭，随车备好温水、水果和防漏小零食。",
      stay: "出发前确认两家安全座椅 ISOFIX 卡扣牢固、油量/电量充足，提前建好高德组队导航。",
      tip: "2027 年元旦（1/1—1/3）高速正常收费不免费，按约 ¥0.50/km 预留通行费。"
    },
    liyang: {
      id: "liyang",
      name: "溧阳·天目湖/竹海",
      x: 152,
      y: 86,
      lx: 168,
      ly: 84,
      anchor: "start",
      province: "江苏",
      temp: "1°C ~ 9°C",
      score: 5,
      freePolicy: "2.5 岁几乎全免",
      keyword: "溧阳天目湖御水温泉",
      role: "方案 A 核心（0 次换酒店）",
      highlights: [
        "南山竹海省力线：网红地面小火车 → 地轨缆车直达鸡鸣村 & 熊猫馆看大熊猫（华丽、星安），不爬吴越弟一峰。",
        "天目湖山水园：全程坐大游船登龙兴岛（看松鼠、孔雀）+ 中国茶岛童趣园，推婴儿车极其友好。",
        "御水温泉设专门的卡通儿童温水池；也可两家合订美岕独栋私汤树屋。"
      ],
      food: "天目湖砂锅鱼头（实名推荐：天目湖宾馆风味小馆 / 渔宴楼 / 千禧鱼头大酒店；汤奶白不辣，宝宝鱼汤泡饭天花板）+ 溧阳白芹、扎肝、乌米饭。",
      stay: "两家合订「美岕山野温泉 2 居室独栋私汤树屋」（大人跨年聚会绝配），或「天目湖涵田度假村 / 御水温泉度假酒店」相邻房型。",
      tip: "免票线：南山竹海大门票 1.4m 以下免（小交通 1.2m 以下免）；天目湖山水园含游船 1.2m 以下免；御水温泉 1.2m 以下免。山里比市区低 3–5℃，备好厚外套和帽围。"
    },
    dongqianhu: {
      id: "dongqianhu",
      name: "宁波东钱湖/动物园",
      x: 462,
      y: 260,
      lx: 448,
      ly: 244,
      anchor: "end",
      province: "浙江",
      temp: "4°C ~ 12°C",
      score: 5,
      freePolicy: "动物园 1.2m 以下免",
      keyword: "宁波野生动物园",
      role: "方案 B 前两晚核心",
      highlights: [
        "宁波野生动物园（原雅戈尔动物园）：特色水上观赏游船线（乘船近距离看两岸动物）+ 观光小火车 + 步行投喂羊驼小鹿。",
        "东钱湖小普陀 / 韩岭老街平路推车、草坪撒欢，雨天室内兜底可选宁波科学探索中心或宁波海洋世界。"
      ],
      food: "宁波小海鲜、东钱湖青鱼/湖鲜、韩岭老街现包宁波汤圆与松软米馒头（宝宝超爱）。",
      stay: "东钱湖「柏悦 / 华茂希尔顿 / 康得思 / 二灵山温泉酒店」（连住 2 晚亲子设施极成熟）。",
      tip: "⚠ 注意：宁波野生动物园没有私家车自驾车行区，但园区提供观光小火车、特色游船及代步车租赁，推伞车游览很轻松。"
    },
    ninghai: {
      id: "ninghai",
      name: "宁海森林温泉",
      x: 452,
      y: 368,
      lx: 438,
      ly: 372,
      anchor: "end",
      province: "浙江",
      temp: "4°C ~ 13°C",
      score: 4,
      freePolicy: "温泉 1.1m 以下免",
      keyword: "宁海森林温泉度假村",
      role: "方案 B 第 3 晚氧吧温泉",
      highlights: [
        "华东顶配天然森林氧吧温泉（天明山森林温泉），深甽镇峡谷松林环绕，负氧离子爆表。",
        "上午吸氧散步或二刷早汤后返杭仅 2.5–3 小时，极度舒缓。"
      ],
      food: "宁海五丰面、宁海麦饼、土鸡煲、清蒸溪鱼/农家炖菜（清淡原味适合宝宝）。",
      stay: "「宁海森林温泉度假村」或深甽镇周边温泉主题民宿。",
      tip: "免票线：1.1m（不含）以下免费，2.5 岁宝宝约 90–95cm 可免票。给娃泡 38–40℃ 温水池每次 10–15 分钟，出水立刻披浴巾保暖。"
    },
    lishui: {
      id: "lishui",
      name: "丽水（中转）",
      x: 278,
      y: 362,
      lx: 263,
      ly: 366,
      anchor: "end",
      province: "浙江",
      temp: "4°C ~ 13°C",
      score: 4,
      freePolicy: "市区免票漫步",
      keyword: "丽水处州府城",
      role: "方案 C 12/31 晚落脚点",
      highlights: [
        "距杭州约 265 km / 3 小时，12/31 晚抢跑第一段最轻松，宝宝在车上入睡直达酒店。",
        "若 1/2 想缩短次日返杭车程，也可傍晚提前北上回宿丽水古堰画乡。"
      ],
      food: "丽水山耕小炒、缙云烧饼、清淡砂锅粥/小馄饨。",
      stay: "处州府城或银泰周边中高端连锁酒店（地下车库友好、上高速快）。",
      tip: "安顿好宝宝睡下后，大人可轻松在房间点宵夜小酌跨年。"
    },
    taishun: {
      id: "taishun",
      name: "温州泰顺",
      x: 322,
      y: 476,
      lx: 338,
      ly: 480,
      anchor: "start",
      province: "浙江",
      temp: "5°C ~ 14°C",
      score: 5,
      freePolicy: "小众不拥挤",
      keyword: "泰顺承天氡泉",
      role: "方案 C 核心温泉牧场站",
      highlights: [
        "一路往南更暖和且元旦极小众！天然「天下第一氡」承天氡泉私汤房安全卫生。",
        "松垟花开火车乐园（专为低龄打造的网红小火车+城堡滑梯）+ 云岚牧场（大草坪喂小牛）+ 泗溪非遗木拱古廊桥（北涧桥/溪东桥）。"
      ],
      food: "泰顺散养土鸡汤、溪鱼豆腐煲、泰顺土豆饼、婆饼（宝宝友好度拉满）。",
      stay: "「承天氡泉 / 华东大峡谷温泉度假村」（连住 1/1–1/2，优先预订带私汤房型）。",
      tip: "浙南山区高速多隧道弯道，驾驶注意控速；高山牧场午后阳光最暖时去，防风帽围带齐。"
    },
    wuyuan: {
      id: "wuyuan",
      name: "婺源·婺女洲",
      x: 116,
      y: 368,
      lx: 116,
      ly: 392,
      anchor: "middle",
      province: "江西",
      temp: "2°C ~ 10°C",
      score: 4,
      freePolicy: "住景区内免门票",
      keyword: "婺源婺女洲度假区",
      role: "方案 D 烟花跨年核心（0 换宿）",
      highlights: [
        "元旦跨年仪式感之王：非遗打铁花 + 抱玉塔元旦主题烟花秀（以景区当日节目单为准）。",
        "徽市街摇橹船 + 抱玉书肆/皮影戏/鱼灯手作，周边 20 分钟可串游水墨上河或弦高古城。"
      ],
      food: "徽州汽糕（软糯香甜宝宝爱吃）、糊豆腐、粉蒸肉、婺源荷包红鲤鱼、土鸡汤。",
      stay: "务必住景区内：「婺女洲五子登科亲子酒店」或「无梦湖畔酒店 / 故园里酒店」（通常含双人门票，看完烟花步行/接驳车 5 分钟回房睡觉）。",
      tip: "⚠ 必看提醒：烟花和打铁花声响大且人多，务必给 2.5 岁宝宝戴儿童隔音防噪耳罩，推车站在外围开阔视野处；景区内大型纯室内淘气堡较少，江西 1 月湿冷须备厚羽绒。"
    }
  };

  const PLANS = {
    A: {
      id: "A",
      shortName: "方案 A · 溧阳天目湖",
      badge: "综合首选 · 0换宿",
      badgeClass: "badge-rec",
      dirAndDrive: "西北 · 约 2h",
      oneWayTime: "2–2.2h",
      distance: 430,
      hotelSwaps: "0 次换宿",
      hotelSwapsShort: "0 次（连住3晚）",
      hotelSwapsCls: "cmp-zero",
      kidHighlight: "小火车地轨看大熊猫 + 游船登岛 + 卡通儿童温泉",
      adultHighlight: "美岕树屋私汤/涵田湖景 + 砂锅鱼头",
      freeAndCrowd: "几乎全免 · 适中偏热",
      kidStars: "★★★★★",
      kidLabel: "极度省心 · 不搬行李",
      bannerClass: "",
      bannerHtml: "<strong>综合首选（★★★★★）：</strong>杭州西北长深高速 G25 仅 <strong>2 小时</strong>直达，<strong>3 晚 0 次换酒店</strong>！2.5 岁宝宝既能坐小火车地轨看大熊猫、乘大游船喂动物，还能泡专门的卡通儿童温泉池，而且<strong>南山竹海、天目湖游船、御水温泉几乎全免票</strong>。两家合订独栋树屋或相邻湖景房体验绝佳。",
      routeNodes: ["hangzhou", "liyang"],
      sleepNodes: ["liyang"],
      segLabels: [{ from: "hangzhou", to: "liyang", text: "175km · 2h" }],
      defaultCity: "liyang",
      hotelPerNightTotal: 2200, // 两家合计 2 间/独栋树屋参考
      foodTicketsTotal: 3200, // 4 大 3 天餐饮 + 景区联票（两娃几乎全免）
      days: [
        {
          pill: "12/31 晚",
          isEve: true,
          title: "轻松抢跑 · 杭州 → 溧阳（连住第 1 晚）",
          km: "175 km",
          time: "约 2–2.2 小时",
          highway: "长深高速 G25 直达",
          tags: [
            { text: "🌙 晚睡入园", cls: "sleep" },
            { text: "🏠 0 换宿开始", cls: "stroller" }
          ],
          schedule: "19:00 在杭州吃过晚饭出发，宝宝上车不久正好入睡；21:00–21:15 轻松抵达溧阳酒店办理入住。如果是两家合订「美岕 2 居室独栋树屋」，娃睡下后大人正好在私密露台轻松小酌跨年！",
          food: "杭州出发前吃好晚餐；可自带水果、坚果和小食做跨年夜宵。",
          hotel: "连住 3 晚免搬行李：①「美岕山野温泉度假村（2 居室独栋私汤树屋）」；②「天目湖涵田度假村」或「御水温泉度假酒店」（成熟亲子设施+温泉）。",
          navKeyword: "溧阳美岕山野温泉度假村",
          navLabel: "溧阳温泉度假区",
          warn: "元旦树屋和御水温泉房型极抢手，务必提前 1–2 周锁定免费取消房型。"
        },
        {
          pill: "1/1 Day 1",
          isEve: false,
          title: "南山竹海省力看熊猫 + 傍晚御水温泉",
          km: "当地约 15 km",
          time: "车程 15–20 分钟",
          highway: "景区旅游大道",
          tags: [
            { text: "🐼 熊猫馆必看", cls: "stroller" },
            { text: "🚂 小火车+地轨", cls: "stroller" },
            { text: "♨️ 儿童温水泡池", cls: "" }
          ],
          schedule: "09:30 抵达南山竹海：坐「网红地面小火车」至寿星广场 → 换乘「地面缆车」直达鸡鸣村 & 熊猫馆看大熊猫（华丽、星安）。午饭后回酒店让宝宝美美午睡；16:00–17:30 去泡「御水温泉」（专属卡通儿童池，水温温和）或酒店私汤。",
          food: "午餐：竹海牌坊外农家菜（笋干烧肉、清炖土鸡汤、溧阳扎肝）。晚餐：酒店内或戴埠镇清淡家常菜。",
          hotel: "继续连住原酒店，泡完汤直接裹上浴巾回房睡觉，完全不折腾。",
          navKeyword: "溧阳南山竹海",
          navLabel: "南山竹海（熊猫馆）",
          warn: "省力铁律：带 2.5 岁宝宝坚决放弃爬「吴越弟一峰」！看完熊猫原路乘地轨+小火车返回。儿童免票：大门票 1.4m 以下免，小交通与温泉 1.2m 以下免。"
        },
        {
          pill: "1/2 Day 2",
          isEve: false,
          title: "泛舟天目湖山水园 + 砂锅鱼头 + 1号公路兜风",
          km: "当地约 45 km",
          time: "单段 20–30 分钟",
          highway: "溧阳 1 号公路彩虹线",
          tags: [
            { text: "🚢 游船免爬山", cls: "stroller" },
            { text: "🛒 推车极友好", cls: "stroller" },
            { text: "🐟 鱼汤泡饭神菜", cls: "" }
          ],
          schedule: "09:30 玩「天目湖山水园」：几乎全程靠大游船串联岛屿！登龙兴岛看松鼠、孔雀，再去中国茶岛童趣园玩木质无动力设施。中午炫正宗天目湖砂锅鱼头。下午趁娃午睡或阳光好，随心车游「溧阳 1 号公路彩虹段 / 方所文化村」，晚间二刷温泉或酒店儿童乐园。",
          food: "午餐必吃正宗天目湖砂锅鱼头！实名推荐：①「天目湖宾馆·风味小馆」（发源地国宴水准）；②「渔宴楼（天目湖店）」；③「千禧·天目湖鱼头大酒店」。奶白鱼汤拌米饭 2.5 岁宝宝超爱！",
          hotel: "继续连住原酒店（第 3 晚）。",
          navKeyword: "天目湖山水园",
          navLabel: "天目湖山水园",
          warn: "天目湖山水园含游船票 1.2m 以下儿童免票；遇到岛上少量台阶搭配腰凳/背带会更省力。"
        },
        {
          pill: "1/3 Day 3",
          isEve: false,
          title: "睡到自然醒 · 曹山慢逛 · 2h 返杭",
          km: "约 195 km",
          time: "约 2 小时",
          highway: "长深高速 G25 返杭",
          tags: [
            { text: "☀️ 不早起不赶路", cls: "stroller" },
            { text: "🛍 采购白茶/风鹅", cls: "" }
          ],
          schedule: "睡到自然醒享用酒店自助早，退房后去「曹山旅游度假区」或田园咖啡馆放松散步，顺便带点溧阳白茶、风鹅作伴手礼。10:30–11:30 启程，午饭前或午后 13:30 前轻松回到杭州家中！",
          food: "酒店丰盛早餐 + 沿途或回杭州吃午饭（也可在溧阳吃完乌米饭、板栗焖鸡再返程）。",
          hotel: "下午电量满格在家休息，从容衔接 1/4（周一）上班。",
          navKeyword: "杭州",
          navLabel: "返回杭州",
          warn: ""
        }
      ]
    },
    B: {
      id: "B",
      shortName: "方案 B · 宁波+宁海",
      badge: "动物迷 + 海鲜控",
      badgeClass: "badge-easy",
      dirAndDrive: "东南 · 约 2h",
      oneWayTime: "2h（返程2.5–3h）",
      distance: 480,
      hotelSwaps: "1 次换宿",
      hotelSwapsShort: "1 次（2晚+1晚）",
      hotelSwapsCls: "cmp-one",
      kidHighlight: "水上动物游船 + 小火车喂羊驼 + 森林大氧吧温泉",
      adultHighlight: "东钱湖湖景 + 宁波小海鲜大餐",
      freeAndCrowd: "1.1–1.2m 以下免 · 适中",
      kidStars: "★★★★★",
      kidLabel: "动物敏感期最爱 · 车程极短",
      bannerClass: "",
      bannerHtml: "<strong>动物迷 + 海鲜控首选（★★★★★）：</strong>杭州东南 2 小时直达宁波东钱湖，次日串联华东顶配<strong>宁海森林温泉</strong>。2.5 岁宝宝正处动物高度好奇期，<strong>宁波野生动物园的特色水上游船线 + 观光小火车</strong>会让娃兴奋到尖叫！",
      routeNodes: ["hangzhou", "dongqianhu", "ninghai"],
      sleepNodes: ["dongqianhu", "ninghai"],
      segLabels: [
        { from: "hangzhou", to: "dongqianhu", text: "175km · 2h" },
        { from: "dongqianhu", to: "ninghai", text: "75km · 1h" }
      ],
      defaultCity: "dongqianhu",
      hotelPerNightTotal: 1850,
      foodTicketsTotal: 3400,
      days: [
        {
          pill: "12/31 晚",
          isEve: true,
          title: "东南轻松出发 · 杭州 → 宁波东钱湖",
          km: "175 km",
          time: "约 2 小时",
          highway: "杭甬高速 G92",
          tags: [
            { text: "🌙 晚睡抵达", cls: "sleep" },
            { text: "🚗 2 小时轻松开", cls: "" }
          ],
          schedule: "19:00 杭州出发，21:00 抵东钱湖湖畔度假酒店入住，轻松开启 2027 元旦之旅。",
          food: "杭州出发前解决晚餐；带些宝宝夜宵小点。",
          hotel: "东钱湖推荐连住 2 晚：「柏悦 / 华茂希尔顿 / 康得思 / 二灵山温泉酒店」（亲子配套成熟、带恒温泳池）。",
          navKeyword: "宁波东钱湖韩岭老街",
          navLabel: "宁波东钱湖",
          warn: ""
        },
        {
          pill: "1/1 Day 1",
          isEve: false,
          title: "东钱湖慢时光 · 韩岭老街 / 室内兜底遛娃",
          km: "当地约 20 km",
          time: "15–25 分钟",
          highway: "环湖公路",
          tags: [
            { text: "🛒 石板平路好推车", cls: "stroller" },
            { text: "🦀 海鲜湖鲜盛宴", cls: "" }
          ],
          schedule: "上午推婴儿车逛「东钱湖小普陀」和「韩岭老街」，阳光晴好就在湖畔草坪铺野餐垫让娃尽情跑跳。下午如果降温或下雨，开车 25 分钟切换「宁波科学探索中心」或「宁波海洋世界」，晚上回酒店恒温泳池玩水。",
          food: "午餐/晚餐：东钱湖青鱼/湖鲜、宁波小海鲜（清蒸黄鱼、葱油蛏子、白灼虾），老街宁波汤圆和松软米馒头宝宝超爱。",
          hotel: "继续连住东钱湖酒店（第 2 晚）。",
          navKeyword: "宁波韩岭老街",
          navLabel: "韩岭老街 / 东钱湖",
          warn: "湖边冬季风稍大，草坪活动记得给娃穿防风冲锋衣或轻羽绒并戴好帽子。"
        },
        {
          pill: "1/2 Day 2",
          isEve: false,
          title: "宁波野生动物园 → 午睡转场宁海森林温泉",
          km: "约 95 km",
          time: "动物园30m + 宁海1h",
          highway: "甬莞高速 G1523",
          tags: [
            { text: "🚢 特色水上游船看动物", cls: "stroller" },
            { text: "💤 1h 午睡转场", cls: "sleep" },
            { text: "♨️ 森林大氧吧温泉", cls: "" }
          ],
          schedule: "09:00–13:00 重头戏「宁波野生动物园」！先坐特色水上游船从水上近距离看两岸动物，再乘观光小火车+步行喂羊驼、小鹿。午饭后 14:30 趁娃午睡开 1 小时直达宁海深甽镇，入住并泡「宁海森林温泉」。",
          food: "动物园内轻简午餐；晚餐在宁海深甽镇或度假村吃地道宁海土菜（土鸡煲、溪鱼、宁海麦饼）。",
          hotel: "「宁海森林温泉度假村」或深甽镇周边品质温泉民宿（推窗即满山松林）。",
          navKeyword: "宁波野生动物园",
          navLabel: "宁波野生动物园",
          warn: "⚠ 提醒：宁波野生动物园无私家车自驾车行区，园区提供观光小火车、特色游船及代步车租赁。动物园 1.2m 以下免票，宁海森林温泉 1.1m 以下免票。"
        },
        {
          pill: "1/3 Day 3",
          isEve: false,
          title: "森林吸氧早汤 · 轻松返程杭州",
          km: "约 225 km",
          time: "约 2.5–3 小时",
          highway: "甬莞 / 杭州湾环线高速",
          tags: [
            { text: "🌲 负氧离子满格", cls: "stroller" },
            { text: "🍜 午饭宁海五丰面", cls: "" }
          ],
          schedule: "在森林氧吧自然醒，早餐后沿度假村步道漫步吸氧或二刷早汤。11:00–12:30 吃碗鲜美的宁海五丰面后返杭，约 15:00 左右稳稳到家。",
          food: "酒店早餐 + 宁海县城/深甽镇五丰面、前童三宝（清淡嫩滑适合宝宝）。",
          hotel: "下午从容到家洗漱整理。",
          navKeyword: "杭州",
          navLabel: "返回杭州",
          warn: ""
        }
      ]
    },
    C: {
      id: "C",
      shortName: "方案 C · 温州泰顺",
      badge: "往南避寒 · 小众",
      badgeClass: "badge-warm",
      dirAndDrive: "正南 · 3h+2h",
      oneWayTime: "分段 3h + 2h",
      distance: 790,
      hotelSwaps: "1 次换宿",
      hotelSwapsShort: "1 次（丽水1+泰顺2）",
      hotelSwapsCls: "cmp-one",
      kidHighlight: "松垟花开小火车乐园 + 云岚牧场喂小牛 + 氡泉",
      adultHighlight: "气温更暖 5–14℃ · 人少清静不挤",
      freeAndCrowd: "小众极清静 · 体感最暖",
      kidStars: "★★★★☆",
      kidLabel: "小众童话感 · 往南更暖",
      bannerClass: "",
      bannerHtml: "<strong>往南避寒 + 小众党首选（★★★★☆）：</strong>如果你还是想「一路往南走、气温更暖、元旦不人挤人」，浙南泰顺就是完美答案！天然「天下第一氡」<strong>承天氡泉</strong> + 低龄专属<strong>松垟花开火车乐园</strong> + 高山<strong>云岚牧场喂小牛</strong>，既有向南旅行的氛围，又比冲福建轻松一大半。",
      routeNodes: ["hangzhou", "lishui", "taishun"],
      sleepNodes: ["lishui", "taishun"],
      segLabels: [
        { from: "hangzhou", to: "lishui", text: "265km · 3h" },
        { from: "lishui", to: "taishun", text: "140km · 2h" }
      ],
      defaultCity: "taishun",
      hotelPerNightTotal: 1550,
      foodTicketsTotal: 2900,
      days: [
        {
          pill: "12/31 晚",
          isEve: true,
          title: "往南抢跑 · 杭州 → 丽水（中转第 1 晚）",
          km: "265 km",
          time: "约 3 小时",
          highway: "长深高速 G25",
          tags: [
            { text: "🌙 宝宝晚睡段", cls: "sleep" },
            { text: "🚗 分段减轻疲劳", cls: "" }
          ],
          schedule: "18:30 吃过晚饭出发，宝宝上车不久入睡，21:30 抵达丽水市区入住，大人轻松外卖跨年。",
          food: "杭州出发前晚餐；丽水备选缙云烧饼、清淡砂锅粥/馄饨。",
          hotel: "丽水「处州府城 / 银泰周边」中高端连锁酒店（地下车库友好、上高速快）。",
          navKeyword: "丽水处州府城",
          navLabel: "丽水市区",
          warn: ""
        },
        {
          pill: "1/1 Day 1",
          isEve: false,
          title: "小火车乐园 + 云岚牧场 + 承天氡泉",
          km: "140 km",
          time: "约 2 小时",
          highway: "温丽 / 文泰高速",
          tags: [
            { text: "🚂 低龄专属乐园", cls: "stroller" },
            { text: "🐄 高山喂小牛", cls: "" },
            { text: "♨️ 天下第一氡私汤", cls: "" }
          ],
          schedule: "08:30 丽水出发 2h 抵泰顺！上午带娃玩「松垟花开火车乐园」（小火车、城堡滑梯，极度契合 2.5 岁）；午后趁阳光最暖时去「云岚牧场」大草坪喂小牛、看风车；傍晚入住承天氡泉泡私汤。",
          food: "午餐/晚餐：泰顺散养土鸡汤、溪鱼豆腐煲、泰顺土豆饼、婆饼（清淡鲜美宝宝超爱）。",
          hotel: "连住 2 晚：「泰顺承天氡泉」或「华东大峡谷温泉度假村」（强烈推荐订私汤房型）。",
          navKeyword: "泰顺松垟花开火车乐园",
          navLabel: "松垟花开火车乐园",
          warn: "浙南高速多隧道弯道请控速；牧场山顶风凉，务必给宝宝戴防风帽。"
        },
        {
          pill: "1/2 Day 2",
          isEve: false,
          title: "非遗古廊桥慢漫步 · 慢泡氡泉彻底放空",
          km: "当地约 35 km",
          time: "单段 20–30 分钟",
          highway: "泰顺景观县道",
          tags: [
            { text: "🛒 平路古桥散步", cls: "stroller" },
            { text: "♨️ 全天松弛感", cls: "" }
          ],
          schedule: "上午打卡世界非遗「泗溪古廊桥（北涧桥 / 溪东桥）」，平路慢走喂小溪里的鱼；午饭吃一锅热腾腾土鸡汤。下午彻底放空：回酒店午睡、慢泡温泉或玩酒店亲子区（若想次日少开 1.5h，也可傍晚北上回宿丽水古堰画乡）。",
          food: "泗溪镇农家菜：土鸡煲、农家豆腐、高山时蔬（少盐不辣给娃吃）。",
          hotel: "继续连住泰顺温泉度假村（或弹性北上住丽水）。",
          navKeyword: "泰顺北涧桥",
          navLabel: "泗溪古廊桥（北涧桥）",
          warn: "泡温泉后注意立刻擦干保暖，别吹到山谷冷风。"
        },
        {
          pill: "1/3 Day 3",
          isEve: false,
          title: "睡到自然醒 · 沿丽水/金华休整返杭",
          km: "约 390 km",
          time: "约 4.2–4.8 小时",
          highway: "文泰 / 长深高速 G25 返杭",
          tags: [
            { text: "💤 中途午饭放电 1h", cls: "sleep" },
            { text: "🚗 14:30–15:30 抵杭", cls: "" }
          ],
          schedule: "09:00 早饭后退房返杭。约 11:00 在丽水或金华服务区休整午饭放电 1 小时，趁宝宝午睡开完最后 2 小时，稳稳下午回家！",
          food: "酒店早餐 + 沿途服务区/金华市区简餐（金华酥饼+清淡汤面）。",
          hotel: "回到杭州家中，从容休整。",
          navKeyword: "杭州",
          navLabel: "返回杭州",
          warn: "若 1/2 晚选择回宿丽水，1/3 返程仅需约 3 小时，更轻松！"
        }
      ]
    },
    D: {
      id: "D",
      shortName: "方案 D · 婺源婺女洲",
      badge: "烟花跨年 · 0换宿",
      badgeClass: "badge-fire",
      dirAndDrive: "西南 · 约 4h",
      oneWayTime: "4–4.2h",
      distance: 740,
      hotelSwaps: "0 次换宿",
      hotelSwapsShort: "0 次（住景区内）",
      hotelSwapsCls: "cmp-zero",
      kidHighlight: "非遗打铁花 + 抱玉塔烟花秀 + 摇橹船鱼灯",
      adultHighlight: "跨年仪式感拉满 · 看完 5 分钟回房",
      freeAndCrowd: "住景区免票 · 热门需抢",
      kidStars: "★★★★☆",
      kidLabel: "仪式感之王 · 须备耳罩",
      bannerClass: "warn",
      bannerHtml: "<strong>烟花跨年仪式感之王（★★★★☆）：</strong>杭州西南 4 小时直达江西婺源，<strong>住进景区内 0 换宿、无限次免票进出</strong>！核心王牌是<strong>非遗打铁花 + 抱玉塔元旦主题烟花秀</strong>，看完步行/接驳车 5 分钟回房哄娃睡觉！<strong>提醒：</strong>烟花响亮须给宝宝备防噪耳罩，且江西 1 月湿冷需厚羽绒。",
      routeNodes: ["hangzhou", "wuyuan"],
      sleepNodes: ["wuyuan"],
      segLabels: [{ from: "hangzhou", to: "wuyuan", text: "360km · 4h" }],
      defaultCity: "wuyuan",
      hotelPerNightTotal: 1900, // 含双人景区门票，性价比其实不错
      foodTicketsTotal: 2700, // 门票多已含在景区内酒店套餐
      days: [
        {
          pill: "12/31 晚",
          isEve: true,
          title: "西南抢跑 · 杭州 → 婺女洲（连住第 1 晚）",
          km: "360 km",
          time: "约 4–4.2 小时",
          highway: "杭长 / 徽黄高速",
          tags: [
            { text: "🌙 宝宝车上晚睡", cls: "sleep" },
            { text: "🏠 景区内免门票", cls: "stroller" }
          ],
          schedule: "建议 18:00 前吃好饭抢跑出发（宝宝车上晚睡），约 22:00 抵达婺女洲景区内部酒店入住。*备选：若不想开夜车太晚，也可 1/1 早 08:00 出发中午抵达，少住 1 晚更省钱。",
          food: "杭州出发前晚餐；自备温水与宝宝零食。",
          hotel: "务必住景区内部：「婺女洲五子登科亲子酒店」或「无梦湖畔酒店 / 故园里酒店」（通常含双人门票，进出极省心）。",
          navKeyword: "婺源婺女洲度假区",
          navLabel: "婺源婺女洲度假区",
          warn: "元旦景区内酒店最抢手，务必提前数周锁定；如遇降温提前确认沿线高速无结冰。"
        },
        {
          pill: "1/1 Day 1",
          isEve: false,
          title: "徽市街摇橹船 + 非遗打铁花 & 元旦烟花秀",
          km: "景区内步行",
          time: "0 车程",
          highway: "全园步行 / 接驳车",
          tags: [
            { text: "🎆 烟花打铁花重头戏", cls: "" },
            { text: "🎧 必戴儿童防噪耳罩", cls: "warn" },
            { text: "🚣 温和摇橹船", cls: "stroller" }
          ],
          schedule: "上午睡到自然醒，推伞车逛徽市街、带宝宝坐温和的「摇橹船」（穿好救生衣），去抱玉书肆看皮影戏/体验鱼灯手作；下午回房美美午睡；晚间 20:30–21:30 观看重磅「非遗打铁花 + 抱玉塔元旦烟花秀」，结束后 5 分钟回房睡。",
          food: "晚餐：徽州汽糕（软糯香甜宝宝超爱）、糊豆腐、粉蒸肉、婺源荷包红鲤鱼、土鸡汤。",
          hotel: "继续连住景区内酒店（第 2 晚），免除深夜挤大门打车之苦。",
          navKeyword: "婺源婺女洲抱玉塔",
          navLabel: "抱玉塔（烟花观赏点）",
          warn: "⚠ 烟花和打铁花声响非常大且人流密集！务必站在五显湖外围开阔、好撤离的位置，并给 2.5 岁宝宝戴上儿童专用隔音防噪耳罩；表演时间以景区当日公告为准。"
        },
        {
          pill: "1/2 Day 2",
          isEve: false,
          title: "水墨上河 / 弦高古城慢游 + 二刷徽派夜景",
          km: "当地约 25 km",
          time: "单程 20 分钟",
          highway: "婺源景观公路",
          tags: [
            { text: "🛒 慢节奏古村", cls: "stroller" },
            { text: "💤 午后回房补觉", cls: "sleep" }
          ],
          schedule: "上午自驾 20 分钟打卡周边平缓古村「水墨上河」或「弦高古城」，中午吃一顿地道农家徽菜；下午回景区酒店暖气房休整午睡，傍晚二刷古镇灯火夜景、小吃街与民俗巡游。",
          food: "徽州土菜馆：清炖土鸡、清明粿、笋衣烧肉、南瓜糊。",
          hotel: "继续连住景区内酒店（第 3 晚）。",
          navKeyword: "婺源水墨上河",
          navLabel: "水墨上河",
          warn: "婺女洲纯大型室内淘气堡资源较少，白天遇湿冷天气建议以摇橹船、手作工坊和酒店内休整为主。"
        },
        {
          pill: "1/3 Day 3",
          isEve: false,
          title: "早餐后返程杭州 · 建德/淳安中途休整",
          km: "约 360 km",
          time: "约 4–4.5 小时",
          highway: "徽黄 / 杭长高速返杭",
          tags: [
            { text: "🍜 建德/淳安服务区休整", cls: "" },
            { text: "☀️ 14:30 前轻松到家", cls: "" }
          ],
          schedule: "09:00 享用早餐后退房出发，中途在淳安或建德服务区休整午饭放电 45–60 分钟，约 14:30 前稳稳回到杭州。",
          food: "酒店早餐 + 沿途服务区热汤面/馄饨。",
          hotel: "下午在家休息收心。",
          navKeyword: "杭州",
          navLabel: "返回杭州",
          warn: ""
        }
      ]
    }
  };

  const CHECKLIST_DATA = [
    {
      group: "行车安全与低龄推车",
      items: [
        { id: "safe-seat", text: "2 个儿童安全座椅（提前检查 ISOFIX 接口与头枕高度）" },
        { id: "safe-stroller", text: "2 辆轻便折叠伞车 + 腰凳/背带（遇台阶、缆车随时切换）" },
        { id: "safe-walkie", text: "高德地图组队导航 + 备一对对讲机（两车前后照应）" },
        { id: "safe-ear", text: "儿童隔音防噪耳罩（选方案 D 看烟花/打铁花必备！）" },
        { id: "safe-toy", text: "贴纸书、水画本、离线动画/儿歌、防漏零食碗与吸管保温杯" }
      ]
    },
    {
      group: "冬季保暖洋葱穿衣",
      items: [
        { id: "cloth-base", text: "纯棉透气保暖内衣 3–4 套（酒店地暖/室内活动方便）" },
        { id: "cloth-mid", text: "抓绒卫衣 / 针织衫 + 防风冲锋衣外套" },
        { id: "cloth-down", text: "厚羽绒服（竹海山风、湖畔及婺女洲湿冷夜间必备）" },
        { id: "cloth-acc", text: "保暖帽、围巾、手套、厚袜与防滑运动鞋（多备 1 双）" }
      ]
    },
    {
      group: "温泉玩水与洗护",
      items: [
        { id: "spa-swim", text: "宝宝泳衣 + 防水纸尿裤（游泳纸尿裤泡汤/恒温泳池必带）" },
        { id: "spa-robe", text: "连帽大浴巾/斗篷（出水瞬间裹住防山风着凉）" },
        { id: "spa-cream", text: "高保湿润肤霜 + 唇膏（泡温泉和空调房防干燥）" },
        { id: "spa-diaper", text: "纸尿裤/拉拉裤（平时 1.2 倍量）、柔纸巾、湿巾、隔尿垫" }
      ]
    },
    {
      group: "应急药品与证件预约",
      items: [
        { id: "med-temp", text: "耳温枪 + 退热贴 + 美林/泰诺林（谨防温差感冒）" },
        { id: "med-gi", text: "益生菌、蒙脱石散、口服补液盐（防饮食不适应）" },
        { id: "med-sea", text: "生理盐水喷鼻剂、创可贴、碘伏棉签、大人晕车贴" },
        { id: "doc-book", text: "大人身份证 + 宝宝户口本/电子医保卡 + 提前核对联票与私汤房预约" }
      ]
    }
  ];

  const STORAGE_KEY = "ny2027_hz_4plans_checklist_v2";

  let state = {
    plan: "A",
    city: "liyang",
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
      // ignore quota errors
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

  function calcBudgetFor(planId, carMode, fuelMode) {
    const plan = PLANS[planId];
    const dist = plan.distance;
    const cars = carMode === "two" ? 2 : 1;

    // 元旦高速不免费：约 0.50 元/公里/车
    const toll = Math.round(dist * 0.5) * cars;
    // 能耗：燃油约 0.65 元/公里/车；电车约 0.20 元/公里/车
    const unitFuel = fuelMode === "gas" ? 0.65 : 0.2;
    const fuel = Math.round(dist * unitFuel) * cars;
    // 租大 MPV 元旦 4 天参考 ¥2,800
    const rental = carMode === "mpv_rent" ? 2800 : 0;
    // 3 晚 2 间/独栋合计
    const hotel = plan.hotelPerNightTotal * 3;
    const foodTickets = plan.foodTicketsTotal;

    const total = toll + fuel + rental + hotel + foodTickets;
    const perFamily = Math.round(total / 2);
    return { dist, cars, toll, fuel, rental, hotel, foodTickets, total, perFamily };
  }

  function selectPlan(nextPlan, shouldScrollToPlans) {
    if (!PLANS[nextPlan]) return;
    state.plan = nextPlan;
    state.city = PLANS[nextPlan].defaultCity;
    renderCompareTable();
    renderPlanTabsAndSummary();
    renderMap();
    renderCityDetail();
    renderTimeline();
    renderBudget();
    if (shouldScrollToPlans) {
      const target = document.getElementById("plans");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function renderCompareTable() {
    const tbody = document.getElementById("compareTableBody");
    tbody.innerHTML = Object.values(PLANS)
      .map((p) => {
        const b = calcBudgetFor(p.id, state.carMode, state.fuelMode);
        const active = p.id === state.plan;
        return `
        <tr class="${active ? "active-row" : ""}" data-select-plan="${p.id}">
          <td>
            <span class="cmp-name">${p.shortName}</span>
            <span class="cmp-tag ${p.badgeClass}">${p.badge}</span>
          </td>
          <td>${p.dirAndDrive}</td>
          <td><span class="${p.hotelSwapsCls}">${p.hotelSwapsShort}</span></td>
          <td>${p.kidHighlight}</td>
          <td>${p.adultHighlight}</td>
          <td>${p.freeAndCrowd}</td>
          <td class="num"><span class="cmp-aa">${formatRMB(b.perFamily)}</span></td>
        </tr>`;
      })
      .join("");
  }

  function renderPlanTabsAndSummary() {
    const plan = PLANS[state.plan];
    const budget = calcBudgetFor(state.plan, state.carMode, state.fuelMode);

    document.querySelectorAll(".plan-tab").forEach((btn) => {
      const active = btn.dataset.plan === state.plan;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    const banner = document.getElementById("planSummaryBanner");
    banner.className = "plan-banner" + (plan.bannerClass ? " " + plan.bannerClass : "");
    banner.innerHTML = plan.bannerHtml;

    const metrics = [
      { label: "单程驾驶时间", value: plan.oneWayTime, sub: plan.dirAndDrive },
      { label: "全程往返里程", value: plan.distance.toLocaleString("zh-CN") + " km", sub: "含当地景区串点" },
      { label: "换酒店次数", value: plan.hotelSwaps, sub: plan.hotelSwapsShort },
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

  function drawCurvePath(svgNS, p1, p2, bend) {
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2;
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const cx = mx - dy * bend;
    const cy = my + dx * bend;
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", `M ${p1.x} ${p1.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${p2.x} ${p2.y}`);
    return { path, cx, cy };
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

    // 1. 其他未选中方案用淡虚线展示
    Object.values(PLANS).forEach((p) => {
      if (p.id === state.plan) return;
      for (let i = 0; i < p.routeNodes.length - 1; i++) {
        const p1 = CITIES[p.routeNodes[i]];
        const p2 = CITIES[p.routeNodes[i + 1]];
        const { path } = drawCurvePath(svgNS, p1, p2, 0.08);
        path.setAttribute("fill", "none");
        path.setAttribute("stroke", "#A7B4B0");
        path.setAttribute("stroke-width", "2.2");
        path.setAttribute("stroke-dasharray", "6 6");
        path.setAttribute("opacity", "0.7");
        refGroup.appendChild(path);
      }
    });

    // 2. 当前选中方案高亮实线+方向箭头
    const route = plan.routeNodes;
    for (let i = 0; i < route.length - 1; i++) {
      const p1 = CITIES[route[i]];
      const p2 = CITIES[route[i + 1]];
      const { path } = drawCurvePath(svgNS, p1, p2, 0.08);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", "#D96B38");
      path.setAttribute("stroke-width", "4");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("marker-end", "url(#arrowActive)");
      activeGroup.appendChild(path);
    }

    // 3. 里程小胶囊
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

    // 4. 城市节点（分圆点层与文字层，保证文字绝不被圆点遮挡）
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

      const onCityClick = () => {
        state.city = c.id;
        renderMap();
        renderCityDetail();
      };

      const gDot = document.createElementNS(svgNS, "g");
      gDot.setAttribute("class", "city-node-group");
      gDot.addEventListener("click", onCityClick);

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
        ring.setAttribute("fill", "rgba(217,107,56,0.2)");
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
      gLbl.addEventListener("click", onCityClick);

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
    const c = CITIES[state.city] || CITIES.liyang;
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
        <span class="cd-score">2.5 岁推荐：${stars}</span>
        <span class="cd-free">${c.freePolicy}</span>
      </div>

      <div class="cd-block">
        <h4>核心亮点与玩法</h4>
        <ul>
          ${c.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
      </div>

      <div class="cd-block">
        <h4>🍽 实名美食（大人 + 宝宝）</h4>
        <p>${c.food}</p>
      </div>

      <div class="cd-block">
        <h4>🏨 住宿建议</h4>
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
    const b = calcBudgetFor(state.plan, state.carMode, state.fuelMode);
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
          <div class="bh-sub">${PLANS[state.plan].shortName} · 约 ${b.dist.toLocaleString("zh-CN")} km · 3 晚 2 间/独栋</div>
        </div>
        <div class="budget-highlight aa">
          <div class="bh-label">单个家庭 AA 预估（吃住行门票全含）</div>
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
            <td>3 晚住宿（2 间/独栋）</td>
            <td>元旦品质亲子/温泉酒店参考均价（早订更划算）</td>
            <td class="num">${formatRMB(b.hotel)}</td>
            <td class="num">${formatRMB(b.hotel / 2)}</td>
          </tr>
          <tr>
            <td>餐饮 + 门票</td>
            <td>4 大 2 小 3 天正餐、小吃及大人联票（两娃多免票）</td>
            <td class="num">${formatRMB(b.foodTickets)}</td>
            <td class="num">${formatRMB(b.foodTickets / 2)}</td>
          </tr>
        </tbody>
      </table>
      <p class="budget-footnote">注：若方案 D（婺女洲）选择 1/1 早出发少住 1 晚，住宿预算可再减约 ¥1,800–2,000（每家省近 ¥1,000）。</p>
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
    renderCompareTable();
    renderPlanTabsAndSummary();
    renderMap();
    renderCityDetail();
    renderTimeline();
    renderBudget();
    renderChecklist();
  }

  // 事件绑定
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
    copyText(window.location.href, "已复制路书链接，发给另一家即可投票拍板");
  });

  document.body.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy]");
    if (!copyBtn) return;
    const text = copyBtn.getAttribute("data-copy");
    copyText(text, `已复制「${text}」`);
  });

  renderAll();
})();
