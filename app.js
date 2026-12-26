(function () {
  "use strict";

  const CITIES = {
    hangzhou: {
      id: "hangzhou",
      name: "杭州（出发/返程）",
      x: 500,
      y: 108,
      lx: 482,
      ly: 94,
      anchor: "end",
      province: "浙江",
      temp: "2°C ~ 10°C",
      score: 5,
      freePolicy: "出发/返程中心",
      keyword: "杭州",
      role: "双家庭集合点",
      highlights: [
        "北线走杭新景/徽黄高速直奔婺源、景德镇（约 4–5h）；南线走沪昆 G60 直奔上饶葛仙村（约 4h）。",
        "若 12/31 晚有空，可提前半晚开 2.5–3h 宿衢州或建德，次日只需再开 1.5–2h 入赣更从容！"
      ],
      food: "出发前给宝宝吃清淡热乎饭菜，随车备温水、防漏小零食与推车盖毯。",
      stay: "提前检查两家安全座椅 ISOFIX 接口、油/电量，并在「畅游景德镇」小程序提前 5 天预约博物馆。",
      tip: "2027 年元旦（1/1—1/3）高速正常收费不免费，按约 ¥0.50/km 预留通行费。"
    },
    quzhou: {
      id: "quzhou",
      name: "衢州（中转站）",
      x: 386,
      y: 266,
      lx: 404,
      ly: 272,
      anchor: "start",
      province: "浙江",
      temp: "3°C ~ 12°C",
      score: 4,
      freePolicy: "美食午饭休整",
      keyword: "衢州水亭门",
      role: "上饶线往返黄金休整点",
      highlights: [
        "位于杭州与上饶（葛仙村/望仙谷）正中间，返程下高速休整 1 小时吃午饭、给娃空地放电最舒服。",
        "水亭门平缓好推车，停车方便；午饭后 13:00 趁娃午睡开最后 2.5–3h 回杭。"
      ],
      food: "大人炫：三头一掌（鸭头）、衢州烤饼、炒粉干；宝宝版：不辣蒸蛋、青菜肉丝面/山药排骨汤。",
      stay: "若 12/31 晚提前抢跑入赣，衢州是极佳的过渡过夜站。",
      tip: "节假日沪昆 G60 衢州段车流略大，午饭后 13:00 错峰返杭体验更好。"
    },
    wunyuzhou: {
      id: "wunyuzhou",
      name: "婺源·婺女洲",
      x: 214,
      y: 224,
      lx: 214,
      ly: 202,
      anchor: "middle",
      province: "江西上饶",
      temp: "2°C ~ 10°C",
      score: 4,
      freePolicy: "住景区内免门票",
      keyword: "婺源婺女洲度假区",
      role: "方案 A/D 烟花跨年核心",
      highlights: [
        "非遗打铁花 + 抱玉塔元旦主题烟花秀（以景区当日公告为准），夜游仪式感满分！",
        "徽市街摇橹船（穿救生衣）+ 抱玉书肆看皮影/做鱼灯，推轻便伞车友好。",
        "住进景区内酒店，看完烟花步行/接驳车 5 分钟回房哄娃睡觉，免去深夜堵车打车！"
      ],
      food: "大人：荷包红鲤鱼、粉蒸肉、糊豆腐；宝宝不辣：徽州汽糕（软糯香甜）、清炖土鸡汤、蒸蛋。",
      stay: "推荐住景区内：「五子登科亲子酒店」或「无梦湖畔酒店 / 故园里酒店」（通常含双人门票）。",
      tip: "⚠ 烟花和打铁花声响非常大且人多，务必给 2.5 岁宝宝戴儿童隔音防噪耳罩，推车站在五显湖外围开阔视野处！"
    },
    jingdezhen: {
      id: "jingdezhen",
      name: "景德镇（瓷都）",
      x: 98,
      y: 174,
      lx: 98,
      ly: 204,
      anchor: "middle",
      province: "江西",
      temp: "3°C ~ 11°C",
      score: 5,
      freePolicy: "1.2m以下免 · 需预约",
      keyword: "景德镇中国陶瓷博物馆",
      role: "方案 A/C 核心室内遛娃",
      highlights: [
        "中国陶瓷博物馆（室内暖和！提供免费行李寄存和童车租赁），带娃直奔 6 楼网红「无语佛」。",
        "陶溪川文创街区路面平整超好推车，夜景灯光有氛围；雕塑瓷厂/三宝村有低龄友好玩泥巴捏陶体验。",
        "室内御窑博物馆红砖穹顶极出片，江西湿冷/下雨完全不受影响！"
      ],
      food: "大人：瓷泥煨鸡、辣椒炒肉、冷粉；宝宝不辣：清汤（小馄饨）、南瓜馅饺子粑、油条包麻糍、不辣牛骨粉。",
      stay: "陶溪川文创街区 / 陶阳里周边品质亲子酒店（停车方便、夜晚散步即达）。",
      tip: "⚠ 硬性预约：中国陶瓷博物馆极其抢手！必须提前 5 天在「畅游景德镇」小程序预约，大人和 2.5 岁宝宝都要填信息，未预约无法入馆！"
    },
    huangling: {
      id: "huangling",
      name: "婺源·篁岭",
      x: 246,
      y: 134,
      lx: 230,
      ly: 132,
      anchor: "end",
      province: "江西上饶",
      temp: "1°C ~ 9°C",
      score: 4,
      freePolicy: "6岁/1.2m以下免大门票",
      keyword: "婺源篁岭",
      role: "方案 D 晒秋梯田半日游",
      highlights: [
        "距离婺女洲仅约 40 km / 45 分钟，坐索道上山看冬日徽派晒秋、古村云海与天街风貌。",
        "凭宝宝户口本/身份证享 6 周岁或 1.2m 以下大门票免票（索道优待政策以景区当日公告为准）。"
      ],
      food: "徽州土菜、糊豆腐、汽糕、土鸡汤、清明粿。",
      stay: "建议仍连住婺女洲景区内酒店，减少搬行李。",
      tip: "⚠ 篁岭天街石阶较多，推车部分路段不便，务必「轻便伞车 + 腰凳/背带」双保险！"
    },
    gexiancun: {
      id: "gexiancun",
      name: "上饶·葛仙村",
      x: 132,
      y: 396,
      lx: 132,
      ly: 424,
      anchor: "middle",
      province: "江西上饶",
      temp: "3°C ~ 12°C",
      score: 5,
      freePolicy: "6岁/1.2m以下免大门票",
      keyword: "上饶葛仙村度假区",
      role: "方案 B 推车0压力仙侠村",
      highlights: [
        "距离杭州最近的江西仙侠度假村（沪昆 G60 约 335 km / 4h）！",
        "全园一马平川，推婴儿车 0 压力！白天雾森仙境、喂超大锦鲤、坐游船、泡温泉，晚上水幕电影+鱼灯巡游+灯光秀。",
        "连住景区内 2 晚 0 换宿，宝宝困了随时步行回房午睡。"
      ],
      food: "大人：铅山烫粉、灯盏粿、上饶鸡腿；宝宝不辣：铅山烫粉免辣版、清炖土鸡汤、炒青菜。",
      stay: "强烈建议住景区内酒店/客栈（含门票、推车直达）。",
      tip: "凭宝宝户口本可享 6 周岁或 1.2m 以下免大门票；看夜景鱼灯与水幕秀务必戴好帽子与推车盖毯防湿冷。"
    },
    wangxiangu: {
      id: "wangxiangu",
      name: "上饶·望仙谷",
      x: 244,
      y: 336,
      lx: 244,
      ly: 362,
      anchor: "middle",
      province: "江西上饶",
      temp: "3°C ~ 11°C",
      score: 3,
      freePolicy: "6岁/1.2m以下免大门票",
      keyword: "上饶望仙谷",
      role: "方案 B 可选加玩悬崖夜景",
      highlights: [
        "距葛仙村仅 75 km / 1.5 小时，震撼的仙侠风悬崖民宿群与亮灯夜景，大人拍照超绝。",
        "绝大部分主干步道修缮完善，配合腰凳/背带带娃走一圈不至于太累。"
      ],
      food: "上饶烤鸡腿、葛粉丸子、灯盏粿、清汤米粉。",
      stay: "若 Day 2 加玩望仙谷，可宿望仙谷附近精品民宿，次日直返杭州约 380 km / 4.5h。",
      tip: "⚠ 峡谷栈道有台阶且晚间人流量很大，2.5 岁宝宝建议优先用腰凳/背带，推车在部分台阶处需折叠。"
    }
  };

  const PLANS = {
    A: {
      id: "A",
      shortName: "方案 A · 婺女洲+景德镇",
      badge: "综合首选 · 双城",
      badgeClass: "badge-rec",
      driveMeta: "4–4.2h / 860km",
      oneWayTime: "4–4.2h",
      distance: 860,
      hotelSwaps: "1 次换宿",
      hotelSwapsShort: "1 次（两地各1晚）",
      hotelSwapsCls: "cmp-one",
      kidHighlight: "摇橹船 + 烟花打铁花 + 室内无语佛/捏泥巴",
      adultHighlight: "瓷都美学咖啡 + 烟花古镇 + 美食",
      indoorAndStroller: "室内 50% · 推车友好",
      kidStars: "★★★★★",
      kidLabel: "动静兼顾 · 最好玩",
      bannerClass: "",
      bannerHtml: "<strong>综合首选双城记（★★★★★）：</strong>婺女洲与景德镇相距仅 <strong>80 km / 1.3 小时</strong>！1 天体验江西最震撼的「非遗打铁花 + 抱玉塔烟花 + 摇橹船」，1 天躲进室内占比极高的「中国陶瓷博物馆 + 陶溪川/雕塑瓷厂玩陶泥」，<strong>视觉震撼与室内保暖全都要！</strong>",
      routeNodes: ["hangzhou", "wunyuzhou", "jingdezhen"],
      sleepNodes: ["wunyuzhou", "jingdezhen"],
      segLabels: [
        { from: "hangzhou", to: "wunyuzhou", text: "360km · 4h" },
        { from: "wunyuzhou", to: "jingdezhen", text: "80km · 1.3h" }
      ],
      defaultCity: "jingdezhen",
      hotelPerNightTotal: 1750, // 2 间房/晚均价（婺女洲含门票略高、景德镇适中）
      foodTicketsTotal: 2500, // 4大2小 3天餐饮+少量体验/门票（2.5岁几乎全免）
      days: [
        {
          pill: "Day 1 · 1/1",
          isEve: true,
          title: "杭州 → 婺女洲（摇橹船 + 非遗打铁花 + 烟花）",
          km: "360 km",
          time: "约 4–4.2 小时",
          highway: "杭长 / 徽黄高速",
          tags: [
            { text: "🎆 元旦烟花重头戏", cls: "" },
            { text: "🎧 必戴防噪耳罩", cls: "warn" },
            { text: "🚣 温和摇橹船", cls: "stroller" }
          ],
          schedule: "08:00 杭州出发（中途建德/淳安服务区休整 1 次；若 12/31 晚已提前住建德/衢州，今天仅开 2h！）。12:30 抵婺女洲入住景区内酒店并午休。傍晚推伞车逛徽市街、坐温和摇橹船、抱玉书肆看皮影；20:30 看「非遗打铁花 + 抱玉塔元旦烟花秀」，5 分钟回房哄娃睡觉。",
          food: "晚餐（婺女洲内）：大人荷包红鲤鱼、粉蒸肉；宝宝不辣：徽州汽糕（软糯香甜）、清炖土鸡汤、蒸蛋。",
          hotel: "务必住景区内：「五子登科亲子酒店」或「无梦湖畔 / 故园里酒店」（通常含双人门票，随时回房午睡）。",
          navKeyword: "婺源婺女洲度假区",
          navLabel: "婺源婺女洲度假区",
          warn: "烟花和打铁花声响很大且人多，务必站五显湖外围开阔处并给宝宝戴儿童隔音防噪耳罩！节目时间以景区当日公告为准。"
        },
        {
          pill: "Day 2 · 1/2",
          isEve: false,
          title: "婺女洲 → 景德镇（中国陶瓷博物馆 + 陶溪川捏泥巴）",
          km: "80 km",
          time: "约 1.3 小时",
          highway: "德婺 / 杭瑞高速",
          tags: [
            { text: "🏛 室内暖和不怕冷", cls: "stroller" },
            { text: "📱 提前5天预约", cls: "warn" },
            { text: "🛒 推车极友好", cls: "stroller" }
          ],
          schedule: "09:00 自然醒退房，开车 1.3h 抵景德镇。按预约时段逛「景德镇中国陶瓷博物馆」（室内暖和、有免费童车租赁与行李寄存，直奔 6 楼网红无语佛，约 2–3h）。下午去「雕塑瓷厂 / 陶溪川」带两娃室内捏陶泥/涂色释放天性，傍晚平路推车逛陶溪川灯光夜景！",
          food: "午餐/晚餐：大人瓷泥煨鸡、辣椒炒肉、冷粉；宝宝不辣：清汤（小馄饨）、南瓜馅饺子粑、油条包麻糍、不辣牛骨粉。",
          hotel: "陶溪川文创街区 / 陶阳里周边品质亲子酒店（地下车库友好、步行即逛夜市）。",
          navKeyword: "景德镇中国陶瓷博物馆",
          navLabel: "中国陶瓷博物馆",
          warn: "⚠ 硬性预约：陶瓷博物馆必须在「畅游景德镇」小程序提前 5 天抢票，大人和 2.5 岁宝宝都必须添加身份信息预约！"
        },
        {
          pill: "Day 3 · 1/3",
          isEve: false,
          title: "御窑博物馆 / 三宝村慢逛 → 午睡发车返杭",
          km: "约 410 km",
          time: "约 4.8–5 小时",
          highway: "杭瑞 / 杭新景高速返杭",
          tags: [
            { text: "💤 13:00 午睡返程", cls: "sleep" },
            { text: "🏺 防震装好瓷器", cls: "" }
          ],
          schedule: "上午逛室内红砖穹顶网红「御窑博物馆」或去「三宝村」喝咖啡淘瓷器伴手礼；中午吃一顿清淡热乎的宝宝餐。12:30–13:00 趁两娃午睡发车返杭，中途黄山/建德服务区休整 1 次，18:00 前稳稳到家。",
          food: "午餐：清汤面、饺子粑、瓷泥煨鸡、农家炒青菜。",
          hotel: "当晚回到杭州家中，留足整理时间准备 1/4 上班。",
          navKeyword: "景德镇御窑博物馆",
          navLabel: "御窑博物馆（上午）",
          warn: "返程买回的陶瓷伴手礼务必用气泡膜裹好平放固定，切勿和重行李箱挤压。"
        }
      ]
    },
    B: {
      id: "B",
      shortName: "方案 B · 上饶葛仙村",
      badge: "最省力 · 推车0压力",
      badgeClass: "badge-easy",
      driveMeta: "4h / 700km",
      oneWayTime: "约 4h",
      distance: 700,
      hotelSwaps: "0 次换宿",
      hotelSwapsShort: "0 次（连住2晚）",
      hotelSwapsCls: "cmp-zero",
      kidHighlight: "全园平路喂大锦鲤 + 雾森游船 + 鱼灯水幕秀",
      adultHighlight: "距杭州最近 · 可选加玩望仙谷悬崖",
      indoorAndStroller: "全平路 · 推车 0 压力",
      kidStars: "★★★★★",
      kidLabel: "最轻松 · 0换宿不搬行李",
      bannerClass: "",
      bannerHtml: "<strong>最省力推车友好（★★★★★）：</strong>距杭州最近的江西仙侠村（沪昆 G60 约 <strong>335 km / 4h</strong>）！葛仙村一马平川<strong>推婴儿车 0 压力</strong>，<strong>连住景区内 2 晚 0 换宿</strong>。Day 2 既可彻底放空慢游，也可按精力弹性加玩 <strong>75 km / 1.5h</strong> 外的悬崖夜景<strong>望仙谷</strong>！",
      routeNodes: ["hangzhou", "quzhou", "gexiancun", "wangxiangu"],
      sleepNodes: ["gexiancun"],
      segLabels: [
        { from: "hangzhou", to: "quzhou", text: "225km · 2.5h" },
        { from: "quzhou", to: "gexiancun", text: "130km · 1.5h" },
        { from: "gexiancun", to: "wangxiangu", text: "可选+75km" }
      ],
      defaultCity: "gexiancun",
      hotelPerNightTotal: 1800,
      foodTicketsTotal: 2300,
      days: [
        {
          pill: "Day 1 · 1/1",
          isEve: true,
          title: "杭州 → 上饶葛仙村（喂锦鲤 + 鱼灯水幕秀）",
          km: "335 km",
          time: "约 4 小时",
          highway: "沪昆高速 G60",
          tags: [
            { text: "🛒 推车 0 压力", cls: "stroller" },
            { text: "🏠 连住 2 晚 0 换宿", cls: "stroller" }
          ],
          schedule: "08:30 杭州出发（中途衢州服务区休整一次），13:00 抵葛仙村入住景区内部酒店并午休。下午推婴儿车喂超大锦鲤、逛灵宝仙街、看雾森仙境或泡山野温泉；晚上看灯光秀、水幕电影与梦幻鱼灯巡游！",
          food: "晚餐（葛仙村内）：铅山烫粉（给娃做免辣版）、上饶鸡腿、灯盏粿、清炖土鸡汤。",
          hotel: "连住 2 晚景区内部酒店/客栈（含门票，宝宝困了随时回房睡觉）。",
          navKeyword: "上饶葛仙村度假区",
          navLabel: "上饶葛仙村度假区",
          warn: "带好宝宝户口本享 6 周岁/1.2m 以下免大门票；推车看夜游请备小盖毯与防风帽。"
        },
        {
          pill: "Day 2 · 1/2",
          isEve: false,
          title: "轻松慢游葛仙村（或弹性加玩悬崖「望仙谷」）",
          km: "0 km / 可选+75km",
          time: "全天自由 / +1.5h",
          highway: "景区内步行（加玩走上饶省道）",
          tags: [
            { text: "😌 A版：彻底放空", cls: "stroller" },
            { text: "⛰️ B版：加玩望仙谷", cls: "warn" }
          ],
          schedule: "【轻松 0 换宿版（最推荐）】上午坐缆车看云海或在村里坐游船、体验非遗手工、泡温泉慢度假，晚上二刷灯火夜景。【双谷版（+望仙谷）】13:30 开车 75 km / 1.5h 前往「望仙谷」看震撼悬崖亮灯夜景，晚宿望仙谷附近民宿（次日直返杭州约 380 km / 4.5h）。",
          food: "午/晚餐：村内土菜馆或望仙谷葛粉丸子、清汤米粉、土鸡煲。",
          hotel: "继续连住葛仙村景区内（若选双谷版，可住望仙谷山脚民宿）。",
          navKeyword: "上饶望仙谷",
          navLabel: "可选 · 上饶望仙谷",
          warn: "望仙谷峡谷栈道有台阶且晚间人流大，若去望仙谷建议准备腰凳/背带搭配轻便伞车。"
        },
        {
          pill: "Day 3 · 1/3",
          isEve: false,
          title: "自然醒返杭 · 衢州美食午饭中转",
          km: "约 335 km",
          time: "约 4 小时",
          highway: "沪昆高速 G60 返杭",
          tags: [
            { text: "🍜 衢州休整 1h", cls: "" },
            { text: "💤 13:00 午睡回杭", cls: "sleep" }
          ],
          schedule: "睡到自然醒早饭后 10:00–11:00 启程返杭 → 中午在衢州下高速休整 1 小时吃午饭放电 → 13:00 趁宝宝午睡开完最后 2.5–3h，15:30–16:00 轻松回到杭州家中！",
          food: "午餐（衢州）：大人鸭头、烤饼、炒粉干；宝宝不辣蒸蛋、山药排骨汤、青菜面。",
          hotel: "早早回家休息收心，全家电量满格。",
          navKeyword: "衢州水亭门",
          navLabel: "衢州（午饭中转）",
          warn: ""
        }
      ]
    },
    C: {
      id: "C",
      shortName: "方案 C · 纯景德镇",
      badge: "不怕冷 · 雨天无敌",
      badgeClass: "badge-warm",
      driveMeta: "4.8h / 850km",
      oneWayTime: "4.8–5h",
      distance: 850,
      hotelSwaps: "0 次换宿",
      hotelSwapsShort: "0 次（连住2晚）",
      hotelSwapsCls: "cmp-zero",
      kidHighlight: "室内看无语佛 + 捏泥巴涂色 + 平路慢逛",
      adultHighlight: "室内占比 70% · 淘瓷器吃美食爽翻",
      indoorAndStroller: "室内 70% · 推车无敌",
      kidStars: "★★★★★",
      kidLabel: "最不怕湿冷下雨",
      bannerClass: "",
      bannerHtml: "<strong>最不怕降温下雨（★★★★★）：</strong>江西 1 月湿冷，<strong>纯景德镇室内场馆占比约 70%</strong>！连住 2 晚 <strong>0 换宿不搬行李</strong>，带宝宝看陶瓷博物馆、室内玩陶泥、逛御窑博物馆和陶溪川，大人淘瓷器吃小吃无比惬意。",
      routeNodes: ["hangzhou", "jingdezhen"],
      sleepNodes: ["jingdezhen"],
      segLabels: [{ from: "hangzhou", to: "jingdezhen", text: "410km · 4.8h" }],
      defaultCity: "jingdezhen",
      hotelPerNightTotal: 1500,
      foodTicketsTotal: 2200,
      days: [
        {
          pill: "Day 1 · 1/1",
          isEve: true,
          title: "杭州 → 景德镇（陶阳里 + 御窑博物馆）",
          km: "410 km",
          time: "约 4.8–5 小时",
          highway: "杭新景 / 杭瑞高速",
          tags: [
            { text: "🏛 室内暖和出片", cls: "stroller" },
            { text: "🏠 连住 2 晚 0 换宿", cls: "stroller" }
          ],
          schedule: "08:00 杭州出发（中途建德/黄山服务区午休简餐放电 1h），13:30 抵景德镇办理入住。下午逛「陶阳里 & 御窑博物馆」（室内红砖穹顶暖和又出片，平路推车极友好）。",
          food: "晚餐：瓷泥煨鸡、清汤（小馄饨）、油条包麻糍、农家小炒。",
          hotel: "连住 2 晚陶溪川文创街区 / 陶阳里周边品质亲子酒店。",
          navKeyword: "景德镇御窑博物馆",
          navLabel: "陶阳里 / 御窑博物馆",
          warn: "单程约 4.8h 略长，建议中途 2.5h 强制停服务区让宝宝活动喝水。"
        },
        {
          pill: "Day 2 · 1/2",
          isEve: false,
          title: "中国陶瓷博物馆 + 雕塑瓷厂捏陶泥 + 陶溪川夜景",
          km: "当地约 20 km",
          time: "15–20 分钟",
          highway: "景德镇市区",
          tags: [
            { text: "📱 提前5天预约", cls: "warn" },
            { text: "🎨 低龄玩泥巴涂色", cls: "stroller" }
          ],
          schedule: "上午按预约时间逛「中国陶瓷博物馆」（馆内有免费童车租赁与行李寄存，打卡 6 楼无语佛）。午休后去「雕塑瓷厂 / 陶溪川」找低龄友好手作店带两娃玩陶泥涂色，傍晚平路逛陶溪川文创灯光集市！",
          food: "午/晚餐：不辣牛骨粉、南瓜馅饺子粑、清蒸鱼、家常炒蛋。",
          hotel: "继续连住原酒店（第 2 晚）。",
          navKeyword: "景德镇中国陶瓷博物馆",
          navLabel: "中国陶瓷博物馆",
          warn: "⚠ 再次强调：中国陶瓷博物馆必须提前 5 天在「畅游景德镇」小程序预约，大人和 2.5 岁宝宝都要填信息！"
        },
        {
          pill: "Day 3 · 1/3",
          isEve: false,
          title: "三宝村咖啡淘瓷 → 午睡发车返杭",
          km: "约 410 km",
          time: "约 4.8–5 小时",
          highway: "杭瑞 / 杭新景高速返杭",
          tags: [
            { text: "☕ 大人淘瓷喝咖啡", cls: "" },
            { text: "💤 13:00 午睡回杭", cls: "sleep" }
          ],
          schedule: "上午睡到自然醒，漫步文艺「三宝村」喝咖啡买陶瓷伴手礼，中午吃顿清淡热乎的午饭。12:30–13:00 趁娃午睡出发返杭，17:30–18:00 到家。",
          food: "早午餐：景德镇特色早餐拌粉/清汤、三宝村简餐。",
          hotel: "当晚返回杭州家中。",
          navKeyword: "景德镇三宝村",
          navLabel: "景德镇三宝村",
          warn: ""
        }
      ]
    },
    D: {
      id: "D",
      shortName: "方案 D · 婺女洲+篁岭",
      badge: "晒秋烟花 · 0换宿",
      badgeClass: "badge-fire",
      driveMeta: "4h / 790km",
      oneWayTime: "4–4.2h",
      distance: 790,
      hotelSwaps: "0 次换宿",
      hotelSwapsShort: "0 次（连住婺女洲）",
      hotelSwapsCls: "cmp-zero",
      kidHighlight: "摇橹船 + 抱玉塔烟花 + 缆车看晒秋云海",
      adultHighlight: "全程不出县 · 经典徽韵晒秋大片",
      indoorAndStroller: "篁岭有台阶 · 备腰凳",
      kidStars: "★★★★☆",
      kidLabel: "风景绝美 · 备耳罩腰凳",
      bannerClass: "warn",
      bannerHtml: "<strong>徽派晒秋 + 烟花连玩（★★★★☆）：</strong>全程只在婺源县内慢逛，<strong>连住婺女洲景区内 2 晚 0 换宿</strong>！Day 1 看非遗打铁花 + 抱玉塔烟花，Day 2 开车仅 <strong>40 km / 45 分钟</strong>去<strong>篁岭</strong>坐索道看冬日晒秋云海。<strong>提醒：</strong>篁岭天街石阶较多，务必带腰凳/背带 + 防噪耳罩。",
      routeNodes: ["hangzhou", "wunyuzhou", "huangling"],
      sleepNodes: ["wunyuzhou"],
      segLabels: [
        { from: "hangzhou", to: "wunyuzhou", text: "360km · 4h" },
        { from: "wunyuzhou", to: "huangling", text: "40km · 45m" }
      ],
      defaultCity: "huangling",
      hotelPerNightTotal: 1900, // 含双人婺女洲门票
      foodTicketsTotal: 2500, // 含篁岭大人票（2.5岁免大门票）
      days: [
        {
          pill: "Day 1 · 1/1",
          isEve: true,
          title: "杭州 → 婺女洲（摇橹船 + 打铁花 + 元旦烟花）",
          km: "360 km",
          time: "约 4–4.2 小时",
          highway: "杭长 / 徽黄高速",
          tags: [
            { text: "🎆 抱玉塔烟花秀", cls: "" },
            { text: "🎧 必戴防噪耳罩", cls: "warn" },
            { text: "🏠 连住景区内 2 晚", cls: "stroller" }
          ],
          schedule: "08:00 杭州出发（中途建德/淳安服务区休整），12:30 抵婺女洲入住景区内酒店午休。傍晚逛徽市街、坐摇橹船、看皮影戏；20:30 看「非遗打铁花 + 抱玉塔烟花秀」，结束后 5 分钟回房睡！",
          food: "晚餐：徽州汽糕（宝宝爱吃）、糊豆腐、粉蒸肉、荷包红鲤鱼、土鸡汤。",
          hotel: "连住 2 晚婺女洲景区内（「五子登科亲子酒店」或「无梦湖畔 / 故园里」）。",
          navKeyword: "婺源婺女洲度假区",
          navLabel: "婺源婺女洲度假区",
          warn: "烟花和打铁花声响很大且人流多，务必给宝宝戴防噪耳罩并站五显湖外围开阔处。"
        },
        {
          pill: "Day 2 · 1/2",
          isEve: false,
          title: "篁岭索道晒秋云海 → 返回婺女洲暖气房休整",
          km: "往返约 80 km",
          time: "单程 45 分钟",
          highway: "婺源县内景观路",
          tags: [
            { text: "🚡 索道上山看云海", cls: "" },
            { text: "👶 石阶多必带腰凳", cls: "warn" }
          ],
          schedule: "09:00 退掉早起焦虑，轻松开车 45 分钟抵篁岭游客中心，乘缆车上山看冬日徽派晒秋、梯田云海与天街风貌（约玩 3–4 小时）。午后回婺女洲景区酒店暖气房补觉，傍晚轻松二刷古镇灯火。",
          food: "午餐（篁岭/山下）：清炖土鸡汤、糊豆腐、清明粿、蒸蛋；晚餐回婺女洲吃小吃。",
          hotel: "继续连住婺女洲景区内（第 2 晚），免搬行李。",
          navKeyword: "婺源篁岭",
          navLabel: "婺源篁岭游客中心",
          warn: "⚠ 篁岭天街石阶较多，婴儿车上下不便，建议主用腰凳/背带！凭宝宝户口本享 6 周岁或 1.2m 以下大门票免票。"
        },
        {
          pill: "Day 3 · 1/3",
          isEve: false,
          title: "自然醒早饭后返杭 · 建德/淳安中途休整",
          km: "约 360 km",
          time: "约 4–4.5 小时",
          highway: "徽黄 / 杭长高速返杭",
          tags: [
            { text: "🍜 建德/淳安午饭", cls: "" },
            { text: "☀️ 15:00 前到家", cls: "" }
          ],
          schedule: "09:00–09:30 享用早餐后退房出发，中途在淳安或建德服务区休整午饭放电 1 小时，14:30–15:00 稳稳回到杭州家中。",
          food: "酒店早餐 + 沿途服务区清淡热汤面/馄饨。",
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
      group: "证件预约与免票必备",
      items: [
        { id: "doc-book", text: "宝宝户口本/身份证原件（查 6 周岁以下免大门票必带！）" },
        { id: "doc-jdz", text: "「畅游景德镇」小程序提前 5 天预约陶瓷博物馆（娃也要填！）" },
        { id: "doc-ticket", text: "大人身份证 + 电子医保卡 + 提前 1–3 天订好望仙谷/葛仙村/篁岭门票" },
        { id: "doc-hotel", text: "确认景区内酒店（婺女洲/葛仙村）是否已含双人门票与车位" }
      ]
    },
    {
      group: "推车、听觉与行车安全",
      items: [
        { id: "safe-seat", text: "2 个儿童安全座椅（出发前查 ISOFIX 卡扣与头枕高度）" },
        { id: "safe-stroller", text: "2 辆轻便折叠伞车 + 腰凳/背带（篁岭/望仙谷台阶切换神器）" },
        { id: "safe-ear", text: "儿童隔音防噪耳罩（婺女洲/葛仙村看烟花打铁花必备！）" },
        { id: "safe-walkie", text: "高德地图组队导航 + 一对对讲机（两车前后照应）" },
        { id: "safe-toy", text: "贴纸书、水画本、离线儿歌动画、防漏零食碗与吸管保温杯" }
      ]
    },
    {
      group: "江西 1 月湿冷保暖穿衣",
      items: [
        { id: "cloth-blanket", text: "推车专用轻便小盖毯（宝宝坐车不动极易着凉，超实用！）" },
        { id: "cloth-down", text: "厚羽绒服 / 摇粒绒冲锋衣（上饶、婺源山区早晚湿冷必备）" },
        { id: "cloth-base", text: "纯棉透气保暖内衣 3 套（景德镇室内博物馆/酒店空调房方便穿脱）" },
        { id: "cloth-acc", text: "保暖帽、围巾、手套、厚袜与防滑鞋（多备 1 双替换）" }
      ]
    },
    {
      group: "应急药品与日常洗护",
      items: [
        { id: "med-temp", text: "耳温枪 + 退热贴 + 美林/泰诺林（谨防山区湿冷感冒）" },
        { id: "med-gi", text: "益生菌、蒙脱石散、口服补液盐（防饮食/微辣肠胃不适应）" },
        { id: "med-skin", text: "高保湿润肤霜 + 唇膏 + 生理盐水喷鼻剂 + 创可贴" },
        { id: "med-diaper", text: "纸尿裤/拉拉裤（按平时 1.2 倍量）、柔纸巾、消毒湿巾、便携餐具" }
      ]
    }
  ];

  const STORAGE_KEY = "ny2027_jx_3d2n_checklist_v3";

  let state = {
    plan: "A",
    city: "jingdezhen",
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

  function calcBudgetFor(planId, carMode, fuelMode) {
    const plan = PLANS[planId];
    const dist = plan.distance;
    const cars = carMode === "two" ? 2 : 1;

    // 元旦高速不免费：约 0.50 元/公里/车
    const toll = Math.round(dist * 0.5) * cars;
    // 能耗：燃油约 0.65 元/公里/车；电车约 0.20 元/公里/车
    const unitFuel = fuelMode === "gas" ? 0.65 : 0.2;
    const fuel = Math.round(dist * unitFuel) * cars;
    // 租大 MPV 元旦 3 天参考 ¥2,200
    const rental = carMode === "mpv_rent" ? 2200 : 0;
    // 严格按 2 晚 × 2 间房测算
    const hotel = plan.hotelPerNightTotal * 2;
    const foodTickets = plan.foodTicketsTotal;

    const total = toll + fuel + rental + hotel + foodTickets;
    const perFamily = Math.round(total / 2);
    return { dist, cars, toll, fuel, rental, hotel, foodTickets, total, perFamily };
  }

  function selectPlan(nextPlan, shouldScroll) {
    if (!PLANS[nextPlan]) return;
    state.plan = nextPlan;
    state.city = PLANS[nextPlan].defaultCity;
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
        const b = calcBudgetFor(p.id, state.carMode, state.fuelMode);
        const active = p.id === state.plan;
        return `
        <tr class="${active ? "active-row" : ""}" data-select-plan="${p.id}">
          <td>
            <span class="cmp-name">${p.shortName}</span>
            <span class="cmp-tag ${p.badgeClass}">${p.badge}</span>
          </td>
          <td>${p.driveMeta}</td>
          <td><span class="${p.hotelSwapsCls}">${p.hotelSwapsShort}</span></td>
          <td>${p.kidHighlight}</td>
          <td>${p.adultHighlight}</td>
          <td>${p.indoorAndStroller}</td>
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
      { label: "单程参考时间", value: plan.oneWayTime, sub: "杭州出发直达江西" },
      { label: "全程往返里程", value: plan.distance.toLocaleString("zh-CN") + " km", sub: "含当地景区串点" },
      { label: "换酒店次数", value: plan.hotelSwaps, sub: plan.hotelSwapsShort },
      { label: "2.5 岁友好度", value: plan.kidStars, sub: plan.kidLabel },
      {
        label: "每家 AA 预估",
        value: formatRMB(budget.perFamily),
        sub: state.carMode === "two" ? "2 晚 · 2 辆家用车" : state.carMode === "mpv_own" ? "2 晚 · 1 辆自有 MPV" : "2 晚 · 含租大 MPV ¥2,200",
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

    // 1. 其他方案用淡虚线展示（去重）
    const drawnRef = new Set();
    Object.values(PLANS).forEach((p) => {
      if (p.id === state.plan) return;
      for (let i = 0; i < p.routeNodes.length - 1; i++) {
        const key = `${p.routeNodes[i]}-${p.routeNodes[i + 1]}`;
        if (drawnRef.has(key)) continue;
        drawnRef.add(key);
        const path = drawCurvePath(svgNS, CITIES[p.routeNodes[i]], CITIES[p.routeNodes[i + 1]], 0.08);
        path.setAttribute("fill", "none");
        path.setAttribute("stroke", "#A3B3AD");
        path.setAttribute("stroke-width", "2.2");
        path.setAttribute("stroke-dasharray", "6 6");
        path.setAttribute("opacity", "0.72");
        refGroup.appendChild(path);
      }
    });

    // 2. 当前选中方案高亮实线+方向箭头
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

    // 3. 里程小胶囊
    plan.segLabels.forEach((sl) => {
      const a = CITIES[sl.from];
      const b = CITIES[sl.to];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const x = (a.x + b.x) / 2 - dy * 0.06;
      const y = (a.y + b.y) / 2 + dx * 0.06;
      const cjk = (sl.text.match(/[\u4e00-\u9fa5]/g) || []).length;
      const w = (sl.text.length - cjk) * 6 + cjk * 10 + 14;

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

    // 4. 城市节点（分圆点层与文字层避免遮挡）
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
    const c = CITIES[state.city] || CITIES.jingdezhen;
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
        <h4>🍽 美食指南（大人 + 不辣宝宝菜）</h4>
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
              <h4>🍽 餐饮建议（防辣贴士）</h4>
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
          <div class="bh-sub">${PLANS[state.plan].shortName} · 约 ${b.dist.toLocaleString("zh-CN")} km · 2 晚 2 间房</div>
        </div>
        <div class="budget-highlight aa">
          <div class="bh-label">单个家庭 AA 预估（吃住行门票全含）</div>
          <div class="bh-value">${formatRMB(b.perFamily)}</div>
          <div class="bh-sub">元旦高速不免费，已计入 2 晚住宿与全部餐饮</div>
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
                  <td>元旦 3 天参考均价（GL8/腾势 D9 等含基础险）</td>
                  <td class="num">${formatRMB(b.rental)}</td>
                  <td class="num">${formatRMB(b.rental / 2)}</td>
                </tr>`
              : ""
          }
          <tr>
            <td>2 晚住宿（2 间）</td>
            <td>景区内/商圈品质亲子酒店均价（早订更划算）</td>
            <td class="num">${formatRMB(b.hotel)}</td>
            <td class="num">${formatRMB(b.hotel / 2)}</td>
          </tr>
          <tr>
            <td>餐饮 + 门票</td>
            <td>4 大 2 小 3 天正餐小吃与大人票（两娃大门票全免）</td>
            <td class="num">${formatRMB(b.foodTickets)}</td>
            <td class="num">${formatRMB(b.foodTickets / 2)}</td>
          </tr>
        </tbody>
      </table>
      <p class="budget-footnote">注：若 12/31 晚选择提前抢跑宿衢州/建德，需额外加 1 晚过渡酒店（2 间约 ¥600–800，每家约 ¥300–400）；方案 B 若加玩望仙谷总里程约 820 km。</p>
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
    copyText(window.location.href, "已复制江西 3 天 2 夜路书链接，可直接发群");
  });

  document.body.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy]");
    if (!copyBtn) return;
    const text = copyBtn.getAttribute("data-copy");
    copyText(text, `已复制「${text}」`);
  });

  renderAll();
})();
