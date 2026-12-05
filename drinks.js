const drinkData=[
{name:"特曲晶彩花椒菠萝",base:"特曲晶彩",flavor:"菠萝、花椒",group:"酸爽明亮",tags:["热带果香","轻麻","鲜明"],recipe:"当前可检索到的原稿记录了酒款名称与风味方向，尚未检索到这款的完整用量和制作步骤。",ingredients:"菠萝、花椒",method:"原稿未载明具体工艺"},
{name:"黑盖蓝莓酸酒",base:"黑盖",flavor:"蓝莓",group:"酸爽明亮",tags:["莓果","酸甜","清亮"],recipe:"黑盖 20ml + 蓝莓泥 25ml + 柠檬 15ml + 糖浆 8ml + 鹰嘴豆汁/蛋清 15ml（可选）。",ingredients:"蓝莓泥、柠檬、糖浆、鹰嘴豆汁或蛋清（可选）",method:"加冰摇匀，双重过滤入杯。"},
{name:"百调精酿青梅",base:"百调精酿",flavor:"青梅",group:"酸爽明亮",tags:["青梅","麦芽","清爽"],recipe:"百调精酿 130ml + 李梅梅 35ml + 青柠 8ml + 苏打 20ml（可选）。",ingredients:"李梅梅、青柠、苏打（可选）",method:"杯中加冰，先加入李梅梅与青柠，再缓慢倒入精酿；啤酒最后加入，不摇晃。"},
{name:"李梅梅桂花青梅冷萃",base:"李梅梅",flavor:"青梅、桂花",group:"酸爽明亮",tags:["青梅","桂花","茶香"],recipe:"李梅梅 50ml + 冷萃乌龙 30ml + 桂花糖浆 6ml + 柠檬 10ml + 苏打 30ml。",ingredients:"冷萃乌龙、桂花糖浆、柠檬、苏打",method:"加冰摇匀后过滤入杯，最后补苏打。"},
{name:"高光玫瑰荔枝马天尼",base:"高光",flavor:"玫瑰、荔枝",group:"清甜柔和",tags:["花香","荔枝","柔和"],recipe:"高光 25ml + 荔枝汁 30ml + 玫瑰糖浆 5ml + 柠檬 8ml + 干味美思 10ml（可选）。",ingredients:"荔枝汁、玫瑰糖浆、柠檬、干味美思（可选）",method:"加冰摇匀，双重过滤入冰镇马天尼杯。"},
{name:"二曲西瓜薄荷",base:"二曲/头曲（原稿配方使用头曲）",flavor:"西瓜、薄荷",group:"清甜柔和",tags:["西瓜","薄荷","气泡"],recipe:"头曲 20ml + 西瓜汁 55ml + 青柠 10ml + 薄荷糖浆 5ml + 苏打 70ml。",ingredients:"西瓜汁、青柠、薄荷糖浆、苏打",method:"加冰摇匀后倒入高球杯，补苏打轻搅。"},
{name:"黑盖蜜桃乌梅宾治",base:"黑盖",flavor:"蜜桃、乌梅",group:"清甜柔和",tags:["蜜桃","乌梅","酸甜"],recipe:"黑盖 15ml + 蜜桃汁 40ml + 酸梅汤 50ml + 柠檬 8ml + 蜂蜜糖浆 5ml + 苏打 40ml。",ingredients:"蜜桃汁、酸梅汤、柠檬、蜂蜜糖浆、苏打",method:"加冰摇匀，过滤入杯后补苏打。"},
{name:"百调精酿白桃茉莉",base:"百调精酿（原稿建议）",flavor:"白桃、茉莉",group:"清甜柔和",tags:["白桃","茉莉","麦芽"],recipe:"百调精酿 140ml + 白桃汁 30ml + 茉莉茶 20ml + 柠檬 5ml。",ingredients:"白桃汁、茉莉茶、柠檬",method:"杯中加冰，先加入白桃汁、茉莉茶与柠檬，最后缓慢倒入精酿，不摇晃。"},
{name:"茗酿咖啡马天尼",base:"茗酿",flavor:"咖啡",group:"醇厚温润",tags:["咖啡","烘焙","绵密"],recipe:"茗酿 15ml + 浓缩咖啡 25ml + 咖啡利口酒 15ml + 糖浆 5ml + 盐水 1 滴。",ingredients:"浓缩咖啡、咖啡利口酒、糖浆、盐水",method:"加冰充分摇匀，过滤入冰镇马天尼杯。"},
{name:"特曲晶彩陈皮曼哈顿",base:"特曲晶彩",flavor:"陈皮",group:"醇厚温润",tags:["陈皮","香料","醇厚"],recipe:"当前可检索到的原稿有“1952 陈皮曼哈顿式”：1952 15ml + 甜味美思 15ml + 陈皮糖浆 5ml + 苦精 1–2 dash；并非明确标注为特曲晶彩版本。",ingredients:"甜味美思、陈皮糖浆、苦精",method:"原稿建议加冰搅拌后滤入冰镇杯；基酒版本需按原酒单复核。"},
{name:"窖龄桂花",base:"窖龄酒",flavor:"桂花",group:"醇厚温润",tags:["桂花","蜂蜜","陈香"],recipe:"窖龄酒 20ml + 桂花蜂蜜糖浆 5ml + 芳香苦精 2 dash + 橙皮。",ingredients:"桂花蜂蜜糖浆、芳香苦精、橙皮",method:"加冰搅拌至冰透，滤入杯中，以橙皮表达香气。"},
{name:"国窖橙香",base:"国窖1573",flavor:"橙香",group:"醇厚温润",tags:["橙皮","香料","厚实"],recipe:"国窖 1573 15ml + 橙皮糖浆 5ml + 芳香苦精 2 dash + 少量水 + 橙皮。",ingredients:"橙皮糖浆、芳香苦精、少量水、橙皮",method:"加冰搅拌，滤入冰镇杯，以橙皮装饰。"},
{name:"百调精酿热带沙瓦",base:"百调精酿",flavor:"热带水果",group:"清苦馥郁",tags:["热带果香","酸感","气泡"],recipe:"百调精酿 150ml + 百香果汁 20ml + 柠檬 8ml + 蜂蜜糖浆 5ml。",ingredients:"百香果汁、柠檬、蜂蜜糖浆",method:"杯中加冰，加入果汁与糖浆轻搅，最后缓慢补入精酿。"},
{name:"高光柠檬乌龙苏打",base:"高光",flavor:"柠檬、乌龙",group:"清苦馥郁",tags:["乌龙","柠檬","气泡"],recipe:"高光 20ml + 冷泡乌龙 40ml + 柠檬 8ml + 苏打 100ml + 糖浆 0–5ml。",ingredients:"冷泡乌龙、柠檬、苏打、糖浆（可选）",method:"冰杯中加入高光、乌龙与柠檬，轻搅后补苏打。"},
{name:"二曲薄荷柠檬苏打",base:"二曲",flavor:"薄荷、柠檬",group:"清苦馥郁",tags:["薄荷","柠檬","清凉"],recipe:"二曲 15ml + 柠檬 8ml + 薄荷糖浆 5ml + 苏打 120ml。",ingredients:"柠檬、薄荷糖浆、苏打",method:"杯中加冰，加入二曲、柠檬与薄荷糖浆，补苏打轻搅。"},
{name:"茗酿青瓜气泡",base:"茗酿",flavor:"青瓜、气泡",group:"清苦馥郁",tags:["青瓜","清新","气泡"],recipe:"茗酿 15ml + 黄瓜汁 25ml + 汤力水 100ml + 青柠 5ml + 盐水 1–2 滴。",ingredients:"黄瓜汁、汤力水、青柠、盐水",method:"加冰直调，轻轻搅匀即可。"}
];
window.drinkData = drinkData;
