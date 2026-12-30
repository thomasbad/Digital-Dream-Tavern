#!/usr/bin/env python3
"""V3 iconic-landmark world images for the 81 advanced worlds.

Approved method (user, 2026-12-31): one unique landmark per world bound to
its hook/rule, varied compositions (not everything centred; centred
symmetry only ~1/10), per-world palette, cinematic painterly, no text /
watermark / brand / close-up people, full-bleed with NO letterbox or
pillarbox bars and NO blurred fill - bar-detected images regenerate.

Output merges into assets/world-images-v3/ alongside the approved 14
starter samples; manifest merges to 95 worlds.

Cost guard: L4 ~US$0.000206/s, estimate = wall seconds x rate + 60s idle
reserve; stops before --stop-usd (default 0.80, hard cap US$1.00).
"""
import argparse, hashlib, io, json, subprocess, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "world-images-v3"
MANIFEST = OUT / "manifest.json"
L4_RATE = 0.000206
IDLE_RESERVE_S = 60

# id: (中文地標概念, English landmark brief, signature palette)
LANDMARKS = {
 # 星塵商路
 "w01": ("懸浮喺行星環上嘅環形市集站，貨船喺環內穿梭", "a colossal ring-shaped market station floating inside a planet's glittering ring, cargo ships threading through its central opening, market domes and docking arms studding the ring, a banded gas giant filling the background sky", "violet nebula and market amber"),
 "w02": ("裂開嘅黑色星門，門後係另一片星空，違禁貨箱堆滿門前", "one gigantic cracked black stargate ring standing on a smuggler dock, a different starfield visible through its torn centre, contraband crates and tarpaulin stalls piled before it, patrol searchlights sweeping the haze", "void black, contraband teal and warning amber"),
 "w03": ("香料沙丘之間嘅巨型香料帆船隊，船帆係香料色綢緞", "a caravan of gigantic spice-sailed sand ships crossing golden dunes between starports, sails of saffron and crimson silk billowing, spice dust glowing in the wind, twin moons over a distant landing spire", "saffron gold and crimson silk"),
 "w04": ("廢船骨架堆成嘅回收港，巨型吊臂吊住半截星艦", "a salvage port built inside the ribcage of a colossal wrecked starship, a huge gantry crane lifting half a hull section, welding sparks raining, stacked engine bells and hull plates forming streets", "rust brown and welding-spark orange"),
 "w05": ("兩座鏡像交易所塔樓面對面，之間懸住一枚巨型金幣", "two mirror-image exchange towers facing each other across a sky plaza, one gigantic golden coin suspended and slowly turning between them, ticker-light ribbons of plain light streaming between the towers, tiny trader shuttles below", "champagne gold and deep space blue"),
 "w06": ("走私者嘅月亮：月面裂縫入面藏住燈火通明嘅地下港", "a small cratered moon split by one glowing fissure, inside the crack a hidden smuggler port of warm lights and docked ships, the moon's dark surface around it, a patrol ship passing unaware in the distance", "moon grey and hidden-port warm gold"),
 "w07": ("整顆拍賣行星被一隻巨型拍賣槌影罩住，穹頂展廳林立", "an auction planet of glass exhibition domes under the shadow of one gigantic auction gavel monument raised over the main dome, spotlit treasures silhouetted inside the domes, bidder yachts orbiting in a neat queue", "velvet burgundy and spotlight gold"),
 "w08": ("信使艦隊母港：巨型郵筒形燈塔，信使小艇如蜂群歸巢", "a gigantic plain unlettered red beacon tower shaped like a rounded mailbox with a glowing slot, at a futuristic courier fleet home port among docking gantries and fuel spheres, swarms of tiny messenger skiffs streaming home in glowing lanes toward the slot, sorting rings rotating around the tower, absolutely no lettering anywhere", "courier red and orbital dawn blue"),
 "w09": ("關稅要塞：星門前一座巨型天秤，一邊貨櫃一邊金錠", "a customs fortress before a stargate dominated by one gigantic balance scale, shipping containers heaped on one pan and gold ingots on the other, fortress walls and inspection gantries around, queue of freighters waiting", "fortress slate and tariff gold"),
 "w10": ("星塵銀行分行：一座建喺小行星入面嘅巨型保險庫門", "a bank branch carved into a hollow asteroid, its face one gigantic circular vault door half open spilling golden light and drifting stardust, armoured tugs moored outside, starfield behind", "vault gold and asteroid charcoal"),
 "w11": ("無人貨運帶：自動貨櫃列車喺太空軌道無盡延伸", "an endless automated freight belt in space, container trains gliding along a luminous orbital track that curves away to the horizon of a planet, robotic arms loading in silence, no crew anywhere, cold starlight", "cold steel blue and track-light cyan"),
 # 古神邊境
 "w12": ("沉睡者小鎮：成個鎮建喺一隻閉目巨臉嘅額頭上", "a quiet town built across the forehead of one colossal sleeping stone face half-buried in misty hills, rooftops along the brow ridge, one closed eyelid the size of a plaza, church spire by the ear, dream-mist curling from the nostrils", "dream mist grey and roof-tile rust"),
 "w13": ("霧牆修道院：修道院背靠一面直立嘅霧牆，牆入面有影", "a stone monastery pressed against one vertical wall of fog that rises like a cliff, vague colossal shadows moving inside the fog wall, monks' lanterns along the cloister, dead trees clawing at the edge", "fog white and candle amber"),
 "w14": ("倒影湖：湖面倒影係另一個唔同嘅世界，岸邊樹影唔對稱", "a still black lake whose reflection shows a different world - an inverted city with a red moon - while the real shore is empty pine forest under a pale sky, one rowboat crossing between the two realities", "mirror black and reflection crimson"),
 "w15": ("無聲鐘樓：巨鐘冇指針，鐘面係一隻閉合嘅眼", "one gigantic silent bell tower over a hushed town, its clock face a single closed stone eye instead of hands, pigeons frozen mid-flight around the belfry, every window shuttered, dusk that never ends", "dusk mauve and stone grey"),
 "w16": ("獻祭劇場：露天劇場舞台係一張巨型石造嘴巴", "an ancient open-air theatre whose stage is one gigantic carved stone mouth open in a silent chant, rows of empty stone seats, braziers burning along the aisles, a full moon caught between the stone teeth", "bone white and brazier ember"),
 "w17": ("邊境燈塔：燈塔光束照向陸地霧牆，唔係照海", "a border lighthouse on a cliff whose beam points inland at a wall of darkness instead of the sea, the light revealing writhing shapes that retreat from it, keeper's cottage and salt grass below, storm sea behind", "lighthouse white and abyss black"),
 "w18": ("夢境檢疫站：玻璃穹頂入面漂浮住被隔離嘅夢境泡泡", "a quarantine station of glass domes on a grey plain, inside the largest dome dozens of translucent dream bubbles floating, each holding a tiny scene, decontamination arches and warning lanterns outside, mist pressing on the glass", "clinical pale green and dream-bubble iridescence"),
 "w19": ("舊神圖書館：書架係巨型肋骨，書頁自己翻動", "a library built inside the ribcage of a dead god, towering rib-bone shelves of chained tomes, loose pages flying like moths toward a green reading lamp glow, a spiral stair winding up a vertebra", "bone ivory and lamp green"),
 "w20": ("鹽柱荒原：成片人形鹽柱面朝同一個方向", "a salt desert of hundreds of human-shaped salt pillars all facing the same direction toward a distant black sun, cracked salt flats, one fresh pillar still glistening, wind-blown salt haze", "salt white and black-sun umber"),
 "w21": ("回聲洞窟：洞口係一隻巨型耳朵，聲波紋喺空氣凝結", "a cave entrance shaped like one gigantic stone ear in a cliff face, visible concentric sound ripples frozen in the air before it, stalactite teeth inside the dark, a rope bridge to the listening platform", "cavern teal and echo silver"),
 # 劍與王冠
 "w22": ("斷劍王都：巨劍斷成兩截插喺王城兩邊，劍柄做王宮", "a royal capital split by one colossal broken sword, its hilt and crossguard forming the palace on one hill and the snapped blade tip buried in the opposite hill, a bridge of chains spanning the break over the city", "royal crimson and broken-steel grey"),
 "w23": ("龍息邊境：火山裂谷上空龍影盤旋，邊境牆被燒熔", "a frontier wall melted and sagging along a volcanic rift, a vast dragon silhouette circling in smoke above, lava rivers lighting the watchtowers from below, scorched banners hanging limp", "lava orange and ash black"),
 "w24": ("精靈退潮林：巨樹根部露出海床，精靈船擱淺樹冠", "an elven forest at impossible low tide, colossal tree roots exposed over glistening seabed, elegant elven ships stranded in the canopy branches, tide pools reflecting silver leaves, mist between the trunks", "silver-green and tidepool pearl"),
 "w25": ("矮人熔爐城：整座山係一隻巨型熔爐，煙囪係山峰", "a dwarven forge-city inside a mountain shaped like one gigantic furnace, the peak itself a chimney breathing sparks, molten channels lighting carved stone streets, great bellows and anvil halls at its base", "forge orange and mountain iron"),
 "w26": ("騎士團廢墟：巨型騎士石像跪倒，盾牌做咗城門", "the ruins of a knightly order beneath one colossal kneeling stone knight, its tower shield fallen flat as the city gate, ivy over broken cloisters, a single banner still flying from the statue's lance", "moss green and weathered marble"),
 "w27": ("巫師塔林：幾十座歪斜法師塔，塔尖互相放電", "a forest of dozens of crooked wizard towers leaning at impossible angles, arcs of blue lightning crackling between their spires, floating staircases and levitating lanterns, storm clouds swirling around the tallest", "arcane violet and lightning blue"),
 "w28": ("瘟疫村莊：村口巨型烏鴉面具醫生石像，街道空無一人", "an empty plague village watched over by one gigantic stone plague-doctor statue with a long beaked mask at the village gate, shuttered cottages, crows on every roof, a cart of white flowers abandoned in the lane", "plague grey and crow black"),
 "w29": ("比武大會城：巨型騎槍交叉成凱旋門，競技場環繞", "a tournament city entered through two colossal crossed lances forming a triumphal arch, a circular jousting arena ringed with striped pavilions and plain pennants, dust and banners in golden light", "tournament gold and pennant crimson"),
 "w30": ("王冠陵墓：半埋地底嘅巨型王冠，寶石係墓室窗", "one gigantic royal crown half-buried in a misty necropolis, its gemstones glowing as tomb windows, broken sceptre columns around it, stone kings' statues bowing toward the crown, crows and cold dawn", "tomb gold and necropolis mist"),
 "w31": ("邊境自由市：城牆由各國旗幟同貨車圍成，中央自由鐘", "a free border city whose wall is a ring of merchant wagons and plain colourful banners from many lands, one great liberty bell tower at its centre, market tents spilling outside the ring, mountains behind", "banner multicolour and liberty bronze"),
 # 霓虹廢土
 "w32": ("霓虹下城：巨型霓虹鯉魚招牌（無字）游喺高樓峽谷", "a neon undercity canyon of towers where one gigantic glowing neon koi fish sign without any lettering swims through the rain between buildings, steam vents, tangled cables, crowds of tiny umbrellas far below", "neon pink and rain-soaked indigo"),
 "w33": ("義體診所街：街口巨型機械手臂招牌，手指逐隻發光", "a cyberpunk clinic street dominated by one gigantic robotic arm sign reaching over the road, each fingertip glowing a different colour, rain-slick pavement reflecting clinic lights, steam and tangled wires", "clinic cyan and prosthetic chrome"),
 "w34": ("廢土車隊營：裝甲巴士圍成圓陣，中央巨型水塔", "a wasteland caravan camp of armoured buses and trucks circled like wagons around one gigantic rusted water tower, dust storm on the horizon, campfires and jury-rigged antennas, cracked highway running past", "dust ochre and rust red"),
 "w35": ("企業穹頂區：完美玻璃穹頂入面綠洲城市，穹頂外廢土", "a flawless corporate glass dome containing a green utopian arcology, manicured towers and artificial sky inside, cracked wasteland and shanties pressed against the outside of the glass, security drones patrolling the seam", "dome emerald and wasteland ash"),
 "w36": ("黑客修道院：哥德教堂改裝，彩窗係電路板圖案", "a gothic cathedral converted into a hacker monastery, its stained-glass windows replaced with glowing circuit-board patterns, server racks in the nave, monks' hooded silhouettes at terminals, cables like vines up the spire", "cathedral stone and circuit green"),
 "w37": ("輻射農場：發光綠色巨型南瓜田，稻草人著防護衣", "a radiation farm of gigantic faintly glowing green pumpkins in neat rows, a scarecrow in a tattered hazmat suit, cracked cooling tower on the horizon, sickly yellow sky, crows avoiding the field", "radiation green and sickly yellow"),
 "w38": ("記憶交易所：巨型大腦形建築，記憶光纖如瀑布垂下", "a memory exchange built as one gigantic translucent brain-shaped building, waterfalls of glowing fibre-optic strands pouring from it into trading pits below, memory orbs drifting upward like bubbles", "synapse violet and memory gold"),
 "w39": ("幫派停戰區：兩邊霓虹高牆，中間一張巨型談判桌", "a gang truce zone between two neon-lit barricade walls of stacked cars, one gigantic negotiation table standing in the empty street between them, two flags of plain colour planted at its ends, searchlights crossed overhead", "truce white and gang neon magenta"),
 "w40": ("舊地鐵王國：廢棄地鐵站改成王宮，列車做王座大廳", "an abandoned metro station turned underground kingdom, a royal throne hall inside a gilded old train, chandeliers hanging from the tunnel vault, market stalls along the platform, a great round tunnel mouth glowing behind the throne", "tunnel bronze and royal purple"),
 "w41": ("天空廣告塔：巨型全息廣告塔（無字圖案）照亮成個廢土夜空", "one gigantic holographic advertising tower of shifting blank geometric light shapes illuminating a wasteland night, shanty rooftops and antenna forests below, drones circling the hologram like moths", "hologram cyan and wasteland night black"),
 # 山海異聞
 "w42": ("白澤書院：白澤神獸雕像托住書院，書頁如雪飄落", "one colossal white Baize mythical beast with a single horn and flowing mane standing in profile in a lush full-colour mountain landscape at golden dusk, an academy pavilion with vermilion tiled roofs resting on its broad back, loose blank pages falling like snow, green pine cliffs and a waterfall below, rich colour everywhere, the beast unmistakable and filling the frame", "baize white, vermilion roofs and golden dusk"),
 "w43": ("蛟龍渡口：蛟龍身體做橋，渡船喺龍鬚下穿過", "a river ferry crossing where one colossal flood-dragon's arched body forms the bridge, ferry boats passing beneath its whiskers, lantern-lit docks on both banks, mist over green water", "river jade and dragon scale gold"),
 "w44": ("山神廟會：山神巨像手掌托住成個廟會市集", "a mountain god festival held on the open palm of one gigantic stone god statue emerging from the cliff, market stalls and lantern strings across the fingers, incense smoke curling up the wrist, valley far below", "incense gold and cliff green"),
 "w45": ("狐仙驛站：九尾狐雕像尾巴做驛站屋頂，狐火漂浮", "a relay inn sheltered under the nine sweeping tails of one colossal fox statue, each tail a tiled roof, blue fox-fires floating over the courtyard, travellers' horses at the trough, moonlit bamboo behind", "foxfire blue and moonlit silver"),
 "w46": ("昆侖腳下：天梯直上雲端昆侖，山腳朝聖者營地", "the foot of Mount Kunlun where one colossal stairway of white jade climbs from pilgrim camps straight into the clouds, prayer flags of plain colour along the first flight, snow peaks vanishing above", "kunlun white and pilgrim saffron"),
 "w47": ("精怪市集：夜市攤檔建喺巨型蘑菇同樹洞入面，妖火照明", "a spirit market at night with stalls built inside gigantic glowing mushrooms and hollow tree trunks, will-o'-wisp lanterns, tiny spirit silhouettes bargaining, fireflies and mist between the stalls", "mushroom glow amber and spirit teal"),
 "w48": ("河伯新娘村：河邊巨型紅轎半沉水面，紅燈籠漂河", "a riverside village where one gigantic red bridal sedan chair sits half-sunk in the river, red lanterns drifting downstream, wedding banners of plain red cloth on the bank, mist and willow trees, sombre dusk", "bridal red and river mist grey"),
 "w49": ("鳳凰梧桐林：巨型梧桐樹冠燃燒如鳳凰展翅", "a forest of tall wutong trees crowned by one colossal tree whose canopy burns in the shape of a phoenix spreading its wings, embers drifting like petals, a still lake reflecting the fire-bird below", "phoenix flame orange and wutong green"),
 "w50": ("地府驛道：黃泉路上巨型石門，彼岸花海兩邊開", "a road to the underworld passing through one gigantic stone gate carved with plain swirling clouds, seas of red spider lilies on both sides, paper lanterns floating over a dark river, ghostly mist", "spider-lily red and underworld grey"),
 "w51": ("仙人棋局山：整座山係棋盤，巨型黑白棋子散落山坡", "a mountain whose slopes form one gigantic Go board grid, colossal black and white stones scattered as boulders across it, two tiny immortal silhouettes playing at the summit pavilion, clouds drifting between the stones", "go-stone black and white with pine green"),
 # 深海王庭
 "w52": ("珊瑚王庭：巨型珊瑚宮殿，海龜馱住王座", "an underwater coral palace of branching pink towers, one colossal sea turtle carrying the throne platform on its shell before the gates, schools of fish streaming like banners, god-rays through deep blue water", "coral pink and abyss blue"),
 "w53": ("沉船墓地：海底沉船森林，桅杆如墓碑林立", "an undersea shipwreck graveyard where dozens of sunken galleons stand upright in silt, masts like tombstones, one gigantic admiral's flagship at the centre with lanterns still glowing in its stern windows, sharks circling above", "wreck bronze and deep-sea green"),
 "w54": ("人魚歌劇院：巨型貝殼舞台，珍珠燈光照住水母觀眾", "an undersea opera house inside one gigantic open scallop shell, pearl spotlights beaming onto the stage, an audience of glowing jellyfish drifting in tiers, coral balconies and bubble curtains", "pearl white and opera violet"),
 "w55": ("深海監獄：海溝峭壁上嘅鐵籠塔，探照燈掃過", "a deep-sea prison of iron cage towers bolted to a trench cliff, searchlight beams sweeping the black water, chains descending into darkness, one escape tunnel of bubbles rising from a cracked cell", "prison iron and searchlight white"),
 "w56": ("潮汐神殿：神殿柱係凝固嘅巨浪，月亮喺水面之上", "an undersea tide temple whose columns are frozen curling waves of glassy water, a great moon visible through the surface far above, tide pools of light on the temple steps, priestess silhouettes tiny at the altar", "tide glass teal and moon silver"),
 "w57": ("鯨落之城：巨鯨骨架入面建城，肋骨做拱門", "a city built inside the skeleton of one colossal whale on the seabed, rib bones forming arched streets, lantern-lit homes in the skull, gardens of tube worms and anemones, marine snow falling", "whale-bone ivory and lantern amber"),
 "w58": ("海溝邊境哨：哨站建喺海溝邊緣，對面係無盡黑暗", "a border outpost of brass domes and watchtowers perched on the edge of an abyssal trench, its lamps facing an endless wall of black water, a rope bridge to a lone beacon rock, giant squid shadow passing below", "brass gold and trench black"),
 "w59": ("珍珠稅關：巨型珍珠蚌做稅關大門，商船排隊", "a customs gate formed by one gigantic pearl oyster shell slowly opening, merchant submersibles queuing before it, officials' booths in smaller shells, strings of pearls as boundary markers", "pearl iridescence and customs teal"),
 "w60": ("幽靈艦隊港：半透明幽靈船隊停泊，船身透光", "a harbour of translucent ghost ships at anchor under a green aurora sea-sky, their hulls glowing faintly and see-through, spectral lanterns reflected in black water, a ruined lighthouse on the point", "ghost green and spectral silver"),
 "w61": ("海底火山鍛爐：火山熔岩流入海水，鍛爐建喺熔岩河邊", "an undersea volcano forge where lava rivers pour into the sea raising steam curtains, forge halls of black basalt along the flow, glowing anvils and chimneys, ember fish darting through the heat shimmer", "lava orange and basalt black"),
 # 時鐘塔群
 "w62": ("逆流鐘塔：鐘塔指針倒行，瀑布向上流", "one gigantic clock tower whose hands sweep backwards, a waterfall beside it flowing upward into the sky, leaves rising from the ground, townsfolk silhouettes walking in reverse along the plaza", "reverse-time sepia and waterfall silver"),
 "w63": ("停滯車站：火車站時鐘停喺同一秒，乘客凝固半空", "a grand railway station frozen in one second, its great clock stopped, passengers suspended mid-stride and a departing train halted in steam that hangs motionless, pigeons frozen around the glass roof", "frozen amber and station iron"),
 "w64": ("借時銀行：銀行大樓係巨型沙漏，沙係金色時間", "a bank built as one gigantic hourglass, golden sand of time streaming through its narrow waist into vaults below, queues of tiny clients at brass counters, clock gears turning in the glass walls", "hourglass gold and bank marble"),
 "w65": ("老年市集：市集攤檔賣住瓶裝青春，老人影子係年輕人", "a twilight market for the old where every stall shelf glows with rows of bottled youth, golden liquid in round flasks, elderly shoppers with canes casting tall young silhouettes as their shadows on the pavement, rocking chairs and hourglass lanterns, no ferris wheel", "bottled-youth gold and dusk rose"),
 "w66": ("童年重演街：街道兩邊係放大版童年玩具屋", "a street of oversized childhood toy houses, a gigantic wooden rocking horse at the corner, paper planes frozen in the sky, hopscotch chalk glowing on the pavement, nostalgic summer light", "toy-box primary colours softened by nostalgia"),
 "w67": ("午夜圖書館：圖書館只喺午夜出現，書架直達星空", "a library that exists only at midnight, its shelves rising through a roofless hall straight into the starry sky, floating ladders and reading lamps like constellations, a great moon as the reading-room window", "midnight indigo and reading-lamp gold"),
 "w68": ("倒數競技場：競技場上空巨型沙漏倒數，觀眾席係齒輪", "a countdown arena beneath one gigantic hourglass in the sky, its last sand falling onto the arena floor, spectator stands built from enormous clock gears, banners of plain colour, tense dusk light", "arena bronze and countdown red"),
 "w69": ("時間走私巷：窄巷兩邊鐘錶店，巷尾係另一個年代", "a narrow smugglers' alley lined with clock shops, each doorway opening onto a different era's street beyond, pocket-watch lanterns strung overhead, fog and brass and cobblestones", "brass and alley fog grey"),
 "w70": ("永恆婚禮堂：婚禮堂花瓣凝固半空，新人影子重疊", "an eternal wedding hall where rose petals hang frozen mid-air, a great stained-glass rose window without figures, two overlapping silhouettes at the altar caught between moments, candles burning without melting", "wedding ivory and rose pink"),
 "w71": ("最後一分鐘酒館：酒館建喺巨鐘鐘面入面，59秒永遠唔到", "a tavern built inside the face of one gigantic clock, its windows between the hour markers, the second hand trembling just before twelve, warm light and steam inside, a frozen city square below", "tavern amber and clock-face cream"),
 # 無主之地
 "w72": ("流亡者營地：各界帳篷圍住一棵掛滿鑰匙嘅許願樹", "an exile camp of tents in a dozen architectural styles around one great wish tree hung with hundreds of keys, campfires and laundry lines, mismatched banners of plain colour, dawn over a border plain", "campfire orange and dawn grey-blue"),
 "w73": ("無旗要塞：要塞旗桿空空，城牆由各界武器熔鑄", "a fortress with one tall empty flagpole at its centre, its walls visibly cast from melted weapons of many worlds - sword hilts, gun barrels, spearheads in the iron - a moat of still black water", "weapon-iron grey and moat black"),
 "w74": ("賞金獵人鎮：鎮口巨型通緝板（無字畫像框），獵人酒館", "a bounty hunter frontier town entered under one gigantic wooden arch covered in blank empty portrait frames with absolutely no words or letters, a saloon with swinging doors, tumbleweed and dust, a water tower with a lookout, harsh noon sun", "desert noon gold and saloon brown"),
 "w75": ("異界難民港：港口停滿各界飛船同帆船，難民帳篷沿岸", "a refugee port where starships, sailing junks and airships crowd the same harbour, rows of relief tents along the shore, a great lighthouse of stacked containers, gulls and morning mist", "harbour mist blue and relief-tent canvas"),
 "w76": ("法外決鬥場：荒原上巨型天秤，一邊劍一邊槍", "a lawless duelling ground in a red desert beneath one gigantic balance scale, a sword on one pan and a revolver on the other, a ring of standing stones, vultures circling, long evening shadows", "red desert and duel steel"),
 "w77": ("拾荒者王國：垃圾山上建王宮，廢鐵王座", "a scavenger kingdom whose palace crowns a mountain of sorted scrap, a throne of welded engine parts on the summit, crane arms as palace towers, subjects' shacks terraced down the scrap slopes, sunset glinting on metal", "scrap copper and sunset gold"),
 "w78": ("瘋子預言村：村屋屋頂全部倒轉，預言石陣", "a prophet village where every cottage roof is built upside down like open bowls catching the sky, a circle of prophecy standing stones at its centre, ravens perched on the stones, eerie green dusk", "prophecy green and roof-tile red"),
 "w79": ("中立醫療站：白色巨型帳篷醫院，紅色新月旗（無十字）", "a neutral field hospital of one gigantic plain white tent with completely blank unmarked canvas, rows of smaller white tents, lantern-lit paths, empty stretchers lined outside, a tall plain white flag with no symbol at all, calm dawn, absolutely no emblems, no circles, no crosses, no markings", "hospital white and crescent red"),
 "w80": ("黑市法庭：地下法庭，法官席係巨型骰子，天平歪斜", "an underground black-market courtroom where the judge's bench is one gigantic dice, a tilted balance scale beside it, vaulted brick ceiling, contraband crates as gallery seats, single shaft of light from a grate above", "courtroom shadow and dice ivory"),
 "w81": ("新秩序議會：圓形議會廳，各界席位圍住一張空白憲章石碑", "a circular council hall of many worlds' seats in tiers around one blank charter stele of white stone, banners of plain colour hanging between columns, dawn light through a round oculus onto the stele", "charter white and council bronze"),
}

COMPOSITIONS = [
 ("三分法偏左", "Rule-of-thirds composition with the landmark on the left third of the frame, the right two-thirds opening onto its surrounding world with a path, shore or street leading the eye toward it"),
 ("對角線引導線", "Diagonal leading-line composition: a road, stair, river or track cuts diagonally from one lower corner up toward the landmark in the opposite upper area, the diagonal dividing the frame"),
 ("水面倒影構圖", "Reflection composition: the landmark occupies the upper half and its mirror reflection fills the lower half in still water, polished stone or glass, horizon across the middle"),
 ("前景框景", "Foreground frame composition: the scene is seen through a dark arch, doorway, branches or wreckage framing the picture edges, the landmark glowing beyond the frame"),
 ("俯瞰鳥瞰", "Aerial bird's-eye composition looking down on the landmark and its surroundings like a living map, patterns of streets, fields or water spreading to every edge"),
 ("剪影逆光", "Silhouette backlight composition: the landmark rendered as a bold near-black silhouette against one huge glowing backdrop of sky, fog-light or fire, rim light tracing its outline"),
 ("三分法偏右", "Rule-of-thirds composition with the landmark on the right third of the frame, the left two-thirds opening onto its surrounding world with sky and foreground leading toward it"),
 ("極低角度仰望", "Extreme low-angle composition: camera near the ground looking steeply up, foreground silhouettes along the bottom edge, the landmark looming overhead into a dramatic sky"),
 ("細小旅人襯托比例", "Tiny-traveller scale composition: one tiny lone silhouetted traveller small in the foreground, dwarfed by the landmark in the middle distance, vast environment around both"),
 ("前景遮擋層次", "Foreground occlusion layers composition: large soft out-of-focus foreground elements blur across the front corners, the landmark sharp in the middle ground, its world layered behind"),
 ("S形路徑", "Winding S-curve composition: a river, road, ribbon or procession winds in a long S-curve through the frame toward the landmark in the far corner"),
 ("室內望出室外", "Interior-looking-out composition: seen from inside a dim interior, window or doorway frames silhouetted in the foreground, the landmark in bright light outside"),
 ("局部特寫（主體可認）", "Close crop composition: the landmark fills most of the frame and is cropped by one edge, yet its whole identity stays instantly readable, fine detail and texture in the foreground"),
]
CENTRED = ("置中對稱", "Centred symmetrical composition: the landmark exactly in the centre with mirrored surroundings on both sides, one dramatic beam or axis of light through the middle")
CENTRED_IDS = {"w05", "w16", "w30", "w41", "w52", "w62", "w70", "w81"}
# QA overrides: frame/interior compositions kept rendering as bordered
# screens for these worlds, so they were reassigned to open compositions.
COMP_OVERRIDES = {"w13": 0, "w26": 8, "w39": 1, "w42": 6, "w55": 5,
                  "w60": 2, "w65": 6, "w78": 4, "w79": 0}

def load_worlds():
    js = (ROOT / "src" / "worlds.js").read_text()
    return json.loads(js[js.index("["):js.rindex("]") + 1])

def seed_for(world_id):
    h = hashlib.sha256(f"ddt-world-image-v3-{world_id}".encode()).hexdigest()
    return int(h[:8], 16) % (2**31)

def composition_for(world_id, index):
    if world_id in COMP_OVERRIDES:
        return COMPOSITIONS[COMP_OVERRIDES[world_id]]
    if world_id in CENTRED_IDS:
        return CENTRED
    return COMPOSITIONS[(index * 5 + 3) % len(COMPOSITIONS)]

def prompt_for(world_id, index):
    concept, brief, palette = LANDMARKS[world_id]
    comp_zh, comp_en = composition_for(world_id, index)
    return (
        f"Cinematic painterly concept art of one iconic landmark: {brief}. "
        f"{comp_en}. "
        f"Bold readable landmark silhouette, strong chiaroscuro contrast, "
        f"signature palette of {palette}, visible brushwork, dramatic sky. "
        f"Wide 16:9 cinematic scene filling the entire frame edge to edge, "
        f"full-bleed with absolutely no borders, no letterbox bars, no pillarbox "
        f"bars, no white margins, no poster frame, no labels or plates. "
        f"Plain unlettered surfaces throughout, blank banners and signs, clean image "
        f"with no text, no lettering, no watermark, no logos, no brand marks, "
        f"no close-up people; at most one or two tiny distant silhouetted figures for scale."
    )

def has_bars(img):
    """Detect letterbox/pillarbox bars: near-uniform bright/dark edge bands."""
    from PIL import ImageStat
    g = img.convert("L")
    w, h = g.size
    def uniform(box):
        stat = ImageStat.Stat(g.crop(box))
        return (stat.mean[0] > 238 or stat.mean[0] < 10) and stat.stddev[0] < 14
    return (uniform((0, 0, w, 10)) or uniform((0, h - 10, w, h)) or
            uniform((0, 0, 10, h)) or uniform((w - 10, 0, w, h)))

def billing():
    try:
        r = subprocess.run([str(Path.home() / "workspace/goals/modal-sdxl/.venv/bin/modal"),
                            "billing", "summary", "--json"],
                           capture_output=True, text=True, timeout=120)
        d = json.loads(r.stdout)
        return {"metered": d.get("metered_cost"), "billed": d.get("billed_cost"),
                "credits": (d.get("adjustments") or {}).get("credits")}
    except Exception as e:
        return {"error": str(e)}

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--stop-usd", type=float, default=0.80)
    ap.add_argument("--contact-sheets", action="store_true")
    args = ap.parse_args()
    worlds = [w for w in load_worlds() if w["id"] in LANDMARKS]
    assert len(worlds) == 81, len(worlds)
    index = {w["id"]: i for i, w in enumerate(worlds)}
    OUT.mkdir(parents=True, exist_ok=True)
    if args.contact_sheets:
        make_contact_sheets(worlds); return
    if args.only:
        ids = [s.strip() for s in args.only.split(",") if s.strip()]
        worlds = [w for w in worlds if w["id"] in ids]
    manifest = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}
    todo = [w for w in worlds if args.force or not (OUT / f"{w['id']}.webp").exists()
            or manifest.get(w["id"], {}).get("status") != "ok"]
    if not todo:
        print("nothing to do"); return
    import modal
    from PIL import Image
    model = modal.Cls.from_name("muse-models", "ZImageModel")()
    spent_s = 0.0; done = 0; gens = 0
    print("billing before:", json.dumps(billing()), flush=True)
    for n, w in enumerate(todo, 1):
        est = (spent_s + IDLE_RESERVE_S) * L4_RATE
        if est >= args.stop_usd:
            print(f"STOP est US${est:.3f} >= stop US${args.stop_usd}"); break
        if n > 1 and (n - 1) % 20 == 0:
            print(f"meter check after {n-1}: est US${est:.3f} billing {json.dumps(billing())}", flush=True)
        prompt = prompt_for(w["id"], index[w["id"]])
        regen = manifest.get(w["id"], {}).get("regenerations", 0) + (1 if (OUT / f"{w['id']}.webp").exists() else 0)
        seed = seed_for(w["id"]) + regen * 104729
        last_err = None; bars = False
        for attempt in (1, 2):
            t0 = time.monotonic()
            try:
                p = prompt if attempt == 1 else prompt + (
                    " The scene must touch all four edges of the wide frame with "
                    "continuous scenery; absolutely no empty bands at top, bottom or sides.")
                res = model.generate.remote(prompt=p, width=1024, height=576,
                    steps=9, seed=seed + (attempt - 1) * 104729,
                    use_lora=False, lora_strength=0.0)
                wall = time.monotonic() - t0; spent_s += wall; gens += 1
                img = Image.open(io.BytesIO(res["image"])).convert("RGB")
                assert img.size == (1024, 576), img.size
                bars = has_bars(img)
                if bars and attempt == 1:
                    print(f"{w['id']} {w['name']} bars detected, regenerating", flush=True)
                    continue
                path = OUT / f"{w['id']}.webp"
                img.save(path, "WEBP", quality=80, method=6)
                size = path.stat().st_size
                if size > 180_000:
                    img.save(path, "WEBP", quality=68, method=6); size = path.stat().st_size
                manifest[w["id"]] = {
                    "status": "ok", "name": w["name"], "domain": w["domain"],
                    "landmark_concept_zh": LANDMARKS[w["id"]][0],
                    "composition_zh": composition_for(w["id"], index[w["id"]])[0],
                    "palette": LANDMARKS[w["id"]][2],
                    "seed": seed + (attempt - 1) * 104729, "prompt": p,
                    "file": path.name, "bytes": size, "wall_s": round(wall, 2),
                    "attempts": attempt, "regenerations": regen,
                    "bars_after_retry": bars, "ts": int(time.time())}
                MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=1))
                done += 1
                print(f"{w['id']} {w['name']} ok {size//1024}KB wall={wall:.1f}s "
                      f"est=US${(spent_s + IDLE_RESERVE_S) * L4_RATE:.3f}", flush=True)
                last_err = None; break
            except Exception as e:
                wall = time.monotonic() - t0; spent_s += wall; gens += 1; last_err = e
                print(f"{w['id']} attempt {attempt} failed {wall:.1f}s: {e}", flush=True)
        if last_err is not None:
            manifest[w["id"]] = {"status": "failed", "name": w["name"],
                                 "error": str(last_err)[:300], "ts": int(time.time())}
            MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=1))
    print(f"finished {done}/{len(todo)} generations={gens} wall={spent_s:.0f}s "
          f"est=US${(spent_s + IDLE_RESERVE_S) * L4_RATE:.3f}")
    print("billing after:", json.dumps(billing()))

def make_contact_sheets(worlds):
    from PIL import Image, ImageDraw, ImageFont
    manifest = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}
    cols, tw, th, label_h = 3, 640, 360, 64
    font = ImageFont.truetype("/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc", 26)
    font2 = ImageFont.truetype("/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc", 20)
    for sheet_i in range(3):
        chunk = worlds[sheet_i * 27:(sheet_i + 1) * 27]
        rows = (len(chunk) + cols - 1) // cols
        sheet = Image.new("RGB", (cols * tw, rows * (th + label_h)), (18, 18, 22))
        draw = ImageDraw.Draw(sheet)
        for i, w in enumerate(chunk):
            x, y = (i % cols) * tw, (i // cols) * (th + label_h)
            p = OUT / f"{w['id']}.webp"
            if p.exists():
                sheet.paste(Image.open(p).convert("RGB").resize((tw, th)), (x, y))
            else:
                draw.rectangle([x, y, x + tw, y + th], fill=(60, 30, 30))
                draw.text((x + 12, y + 12), "MISSING", fill=(255, 180, 180), font=font)
            draw.text((x + 8, y + th + 3), f"{w['id']} {w['name']}",
                      fill=(240, 235, 220), font=font)
            comp = manifest.get(w["id"], {}).get("composition_zh", "")
            concept = manifest.get(w["id"], {}).get("landmark_concept_zh", "")
            draw.text((x + 8, y + th + 36), (comp + "｜" + concept)[:40],
                      fill=(190, 190, 200), font=font2)
        out = OUT / f"contact-advanced-v3-{sheet_i + 1}.jpg"
        sheet.save(out, "JPEG", quality=85)
        print(out, sheet.size, out.stat().st_size // 1024, "KB")

if __name__ == "__main__":
    main()
