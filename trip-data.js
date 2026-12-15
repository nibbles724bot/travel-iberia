// Planning estimates; 2027 dates, sea conditions and opening hours require reconfirmation.
const cities = [
 {
  "id": "porto",
  "name": "波多",
  "en": "PORTO",
  "dates": "09.12 — 09.14",
  "nights": 3,
  "color": "#e7cb83",
  "symbol": "♡",
  "stay": "Bolhão／São Bento",
  "intro": "波多（Porto，又譯波爾圖）是葡萄牙北部杜羅河出海口的港口城市，也是葡萄牙第二大城。整座城市以起伏山坡、紅瓦屋頂、藍白磁磚建築和悠閒的河畔步調聞名，舊城區於 1996 年列入聯合國教科文組織世界文化遺產。"
 },
 {
  "id": "lisbon",
  "name": "里斯本",
  "en": "LISBON",
  "dates": "09.15 — 09.17",
  "nights": 3,
  "color": "#bacfd7",
  "symbol": "≈",
  "stay": "Baixa／Chiado，優先近地鐵",
  "intro": "里斯本（Lisboa）是葡萄牙首都，與羅馬一樣擁有「七丘之城」的稱號。起伏的山丘地形，讓黃色小電車、登山纜車與升降梯成為城市的鮮明風景，串起坡道與老城街巷。巷弄間保留許多古蹟，每條街巷各有特色，適合放慢腳步，用步行感受城市。保留辛特拉，在貝倫與老城之間挑喜歡的風景。"
 },
 {
  "id": "algarve",
  "name": "阿爾加維",
  "en": "ALGARVE",
  "dates": "09.18 — 09.19",
  "nights": 2,
  "color": "#b7d5cf",
  "symbol": "≈",
  "stay": "Lagos 拉古什／Portimão 波爾蒂芒（近船遊出發碼頭）",
  "intro": "住兩晚，把一天完整留給貝納吉爾海蝕洞。"
 },
 {
  "id": "seville",
  "name": "塞維亞",
  "en": "SEVILLE",
  "dates": "09.20 — 09.21",
  "nights": 2,
  "color": "#c7d1af",
  "symbol": "❋",
  "stay": "Santa Cruz／Centro",
  "intro": "塞維亞曾獲《孤獨星球》Best in Travel 2018 最佳旅遊城市榜首。官方旅遊介紹以每年約 300 天陽光形容這座城市；王宮與西班牙廣場也曾成為《冰與火之歌：權力遊戲》及《星際大戰二部曲》的取景地。王宮、大教堂與聖十字區等主要景點集中在舊城，適合靠雙腳慢慢串接；西班牙廣場位於舊城外，走累時可搭車。從葡萄牙南部跨境而來，把重點留給王宮與大教堂。"
 },
 {
  "id": "granada",
  "name": "格拉納達",
  "en": "GRANADA",
  "dates": "09.22 — 09.23",
  "nights": 2,
  "color": "#e8ad95",
  "symbol": "✿",
  "stay": "Centro／大教堂周邊",
  "intro": "順路停科爾多瓦，紅色宮殿是這段的主角。"
 },
 {
  "id": "madrid",
  "name": "馬德里",
  "en": "MADRID",
  "dates": "09.24 — 09.26",
  "nights": 3,
  "color": "#f4bd4b",
  "symbol": "☀",
  "stay": "Las Letras／Retiro 周邊",
  "intro": "皇宮、美術館與托雷多，各留一點時間。"
 },
 {
  "id": "barcelona",
  "name": "巴塞隆納",
  "en": "BARCELONA",
  "dates": "09.27 — 09.30",
  "nights": 3,
  "color": "#d9ad83",
  "symbol": "✺",
  "stay": "Eixample／近地鐵",
  "intro": "以高第的曲線和地中海，替旅行收尾。",
  "caution": "巴塞隆納扒手多，地鐵、Sants 車站、蘭布拉大道、哥德區、聖家堂周邊與巴塞隆內塔海灘最常見。包包斜背在身前並拉上拉鍊，手機不放桌上或後口袋；有人潑東西、請你簽名或湊近問路時，先護好包包。西班牙規定外國人須能出示身分與合法停留證件，外出請帶護照正本，放在衣服內的隱藏腰包或斜背包內層拉鍊袋，不和錢包、手機放一起；手機存護照照片、旅宿留一份影本備用。"
 }
];
const plan = [
 [
  "transit",
  "台北出發，往葡萄牙去",
  "依航班時間前往桃園機場，辦理報到與行李託運。",
  "台北飛往波多，轉機安排依實際機票。",
  "機上或轉機途中休息，預計隔日抵達。",
  ""
 ],
 [
  "porto",
  "抵達波多，把步調放慢",
  "抵達波多機場，接駁至旅宿並寄放行李。",
  "有體力再到 Ribeira 河畔散步，累了就休息。",
  "旅宿附近晚餐，調整時差。",
  "宿波多；抵達日不排付費預約，保留延誤與補眠彈性。"
 ],
 [
  "porto",
  "瓷磚、老城與一座河上的橋",
  "走市區線：聖伊德豐索教堂、靈魂禮拜堂、同盟大道、牧師塔，到卡爾莫教堂看花磚牆。",
  "走河岸線：聖本篤車站、波多主教座堂、花街，下坡到里貝拉廣場。萊羅書店、證券交易所宮、加亞酒窖三選一，都要先訂時段。",
  "過路易一世大橋下層到加亞，搭纜車上 Jardim do Morro 花園看夕陽，等大橋亮燈後走上層回來。",
  "宿波多；坡路與階梯多，搭配叫車。付費景點三選一，主行程以老城為主。"
 ],
 [
  "porto",
  "杜羅河谷，葡萄梯田的一整天",
  "參加波多出發的杜羅河谷一日遊，安排河谷與梯田攝影。",
  "參訪事先預約的酒莊，享用午餐；短程遊船依團型選擇。",
  "返回波多吃簡單晚餐，整理明天移動的行李。",
  "正式一日遊，9/14 是週二，全天約 9–11 小時，不再排市區景點。確認所選酒莊週二營業；不把週一當固定可參訪日。採收／踩葡萄是否舉辦須向酒莊確認，不飲酒可選無酒精飲品。"
 ],
 [
  "lisbon",
  "搭火車，往里斯本去",
  "選早上班次搭 CP Alfa Pendular／Intercidades，Porto Campanhã 前往里斯本。",
  "車程估約 3–3.5 小時，另留兩端接駁；抵達後寄放行李、午餐與休息。",
  "下午到 Baixa 與 Chiado 輕鬆散步，傍晚吃晚餐。",
  "9/15 從波多前往里斯本；波多入住為 9/12–9/14 三晚、9/15 退房。依開賣班次選早班，不預設固定發車時間。"
 ],
 [
  "lisbon",
  "貝倫與老城，留下里斯本的印象",
  "依預約參觀熱羅尼莫斯修道院，吃一顆貝倫蛋塔。",
  "視體力選貝倫河畔（發現者紀念碑、貝倫塔外觀）或回阿爾法瑪、聖露西亞觀景台，不兩區全走。",
  "回旅宿休息；想聽法朵（Fado）就訂一間小酒館邊吃邊聽，避免太晚。",
  "宿里斯本；貝倫與阿爾法瑪擇重點，保留午餐、交通與午休。修道院通常週一休館，本行程 9/16 為週四。葡萄牙國家瓷磚博物館目前整修關閉，暫不列必訪、不預購門票。"
 ],
 [
  "lisbon",
  "辛特拉，山上的童話",
  "搭火車往辛特拉；預訂佩納宮指定時段與上山接駁。",
  "午餐後視體力選雷加萊拉莊園或老城散步。",
  "回里斯本，整理隔天南下阿爾加維的行李。",
  "宿里斯本；9/17 辛特拉一整天，佩納宮定時入場，雷加萊拉莊園依體力選配，不再塞海角。"
 ],
 [
  "algarve",
  "向南到阿爾加維，先安頓下來",
  "里斯本前往拉古什或波爾蒂芒；先依船遊出發碼頭選住宿，再比較城際巴士或 Tunes 轉乘火車。",
  "南下含轉乘及接駁先留半天；波爾蒂芒估約 4–5 小時，拉古什依班次另留餘裕，入住後午休。",
  "旅宿附近晚餐，確認明日船班集合點與海況通知。",
  "住宿只選 Lagos 拉古什或 Portimão 波爾蒂芒，法魯僅作轉車點、不住宿。若搭火車需確認 Tunes 接續班次，這天只移動與休息。"
 ],
 [
  "algarve",
  "貝納吉爾海蝕洞，光從天窗落下",
  "預訂合規業者的貝納吉爾沿岸船遊，優先選較早船班；依業者到指定碼頭集合。",
  "船遊估 1.5–2 小時，集合與接駁另留時間。午餐後可短暫看馬里尼亞海灘／海岸景觀，累了就回旅宿。",
  "回拉古什或波爾蒂芒的旅宿休息，整理隔天跨境移動的行李。",
  "宿拉古什或波爾蒂芒，不住法魯。海況與港務管制可能取消或禁止進洞，選有明確改退規則的團；不游泳進洞、不登上洞內沙灘，不安排自行划艇。海浪不適合時改海岸散步，不強行出海。2027 規定須再確認。"
 ],
 [
  "seville",
  "全程最累的跨境日，只移動與晚餐",
  "由拉古什或波爾蒂芒前往法魯轉車；波爾蒂芒段先留約 1.5–2 小時含轉乘，拉古什出發需另留更長緩衝，依實際班次確認。",
  "法魯→塞維亞巴士保守估約 3.5–4 小時；加上住宿地到法魯、候車與轉乘，預留一整天，可能傍晚才抵達。",
  "抵達後只辦理入住、在旅宿附近吃晚餐與休息；完全不排景點或門票。",
  "兩段車班先確認接續，西班牙比葡萄牙快 1 小時，票面抵達時間須換算。法魯只轉車、不住宿；9/20 不補塞任何觀光點，9/21 才是塞維亞唯一完整觀光日。"
 ],
 [
  "seville",
  "上午王宮與大教堂，傍晚西班牙廣場",
  "先約塞維亞王宮最早可參觀場次，再接大教堂上午末段或接近中午時段；兩處間預留 30–45 分鐘移動與入場緩衝。",
  "午餐後回旅宿午休，避開中午高溫。不再加入特里亞納或公園行程。",
  "傍晚較涼時到西班牙廣場散步，再吃晚餐；體力不足就縮短停留。",
  "這是塞維亞唯一完整日，王宮與大教堂分別預約，先查可銜接時段；不為了硬塞在正午前而壓縮參觀或轉場。戶外只留早晚，吉拉達塔依體力選配。"
 ],
 [
  "granada",
  "科爾多瓦有條件中停，行李與車班先確認",
  "A 案：早班火車塞維亞→科爾多瓦。出發前確認寄放地點、營業時間、行李尺寸及可用性，再訂兩段車票。",
  "扣除寄取行李與車站往返後，市區先保守抓約 3 小時；只參觀清真寺主教座堂約 1.5–2 小時，中午以室內為主，不再塞橋、花巷或購物。",
  "取回行李搭車前往格拉納達，抵達後用餐與休息，為明日阿爾罕布拉留體力。",
  "2027/9/22 為週三，不是週日；仍須查當日宗教活動與開放日曆。B 案：行李寄放不確定或兩段車班接不上，就取消中停，直接搭塞維亞→格拉納達巴士（約 3–4 小時，依班次），不趕末班車。"
 ],
 [
  "granada",
  "阿爾罕布拉宮，紅色庭院的一天",
  "依指定時段參觀納斯里德宮，帶上與具名票一致的護照。",
  "午間優先安排宮殿室內與休息；花園、阿爾卡薩巴等戶外區域依指定票券順序與體力調整，整園留 4–5 小時。",
  "有體力再走阿爾拜辛、聖尼古拉斯觀景台；累了回旅宿休息。",
  "先鎖定納斯里德宮指定時段，不可為避熱錯過入場。南部九月仍可能炎熱，花園與山城散步盡量放早晚，中午多用室內、補水與休息。"
 ],
 [
  "madrid",
  "抵達馬德里，留白與藝術的午後",
  "早班火車格拉納達→馬德里，估約 3.5–4.5 小時。",
  "預設不進皇宮。抵達、寄放行李及午餐後，若有體力與合適入場時段，才選普拉多；較晚抵達就只到麗池公園短暫散步。",
  "旅宿附近晚餐，早點休息，不補塞皇宮。",
  "格拉納達早班火車估約 4 小時，另留車站接駁及行李時間。普拉多為彈性選擇，不預約無法銜接的門票；若今天沒參觀，改 9/25 下午並刪減公園。皇宮固定移至 9/25。"
 ],
 [
  "madrid",
  "皇宮的一個上午，午後保留彈性",
  "預約馬德里王宮，預留約 2–3 小時，從容欣賞宮殿。",
  "若前一天已看普拉多，今天逛麗池公園與午休；若未看，下午改普拉多並取消公園，不兩者全排。",
  "Las Letras 文學區晚餐，早點休息。",
  "宿馬德里；皇宮依 9/25 官方開放預約，國事活動可能調整。9/26 保留托雷多，不再挪皇宮過去。"
 ],
 [
  "madrid",
  "托雷多，一頁中世紀",
  "火車往返托雷多，先逛老城與猶太區。",
  "依週日開放時段參觀大教堂；山谷觀景台視體力選配，可搭接駁省腳力。",
  "回馬德里晚餐，整理隔天前往巴塞隆納的行李。",
  "宿馬德里；預留車站到老城接駁，坡路與石板路較多。"
 ],
 [
  "barcelona",
  "搭高鐵到海邊，走進哥德區",
  "Madrid Puerta de Atocha 搭高鐵到 Barcelona Sants，估約 3–3.5 小時。",
  "入住後逛哥德區與巴塞隆納主教座堂外觀。",
  "旅宿附近晚餐，為明天預留體力。",
  "宿巴塞隆納；起訖車站與時間依車票確認，抵達日不排硬性入場。Sants 車站與地鐵上拖著行李最容易被盯上，包包放身前、手機收好。"
 ],
 [
  "barcelona",
  "早上奎爾公園，午後進聖家堂聽導覽",
  "奎爾公園選最早對一般遊客開放的可訂時段；避開中午戶外高溫，不把居民專用晨間當成可入場。",
  "午餐與休息後進聖家堂：先跟真人導覽約 50 分鐘，再用中文語音導覽自己慢慢看，共留 2–3 小時。",
  "Gràcia 街區簡單晚餐，累了就回旅宿。",
  "聖家堂遲到就不能入場，請提早到；帶護照正本與耳機，遵守服裝規定。兩處分別預約，保留至少 3 小時間隔與上山交通時間。音樂宮改排 9/29，取代高第住宅入內，不另加聖保羅醫院。"
 ],
 [
  "barcelona",
  "音樂宮參觀，告別地中海",
  "上午依預約參觀加泰隆尼亞音樂宮。官方參觀約 50 分鐘，連同提早抵達與入場預留 1–1.5 小時。",
  "格拉西亞大道看巴特婁之家、米拉之家外觀，之後回旅宿午休與整理行李；不再另訂高第住宅入內。",
  "依體力到巴塞隆內塔海灘散步、告別晚餐。",
  "宿巴塞隆納；音樂宮取代原本的高第住宅入內，門票不重複加計。參觀票不等於音樂會票，想聽演出須另確認；累了縮短下午散步。海灘上隨時顧好包包與手機。"
 ],
 [
  "barcelona",
  "巴塞隆納出發，帶著陽光回家",
  "退房，依航班時間前往巴塞隆納機場。",
  "國際線起飛前依航空公司要求提早抵達，辦理托運與安檢。",
  "搭機返台或轉機，在交通途中休息。",
  "9/30 巴塞隆納出發，優先選 10/1 抵達台灣的班次；確認行李直掛及轉機時間。"
 ],
 [
  "return",
  "回到台灣，替假期畫下句點",
  "",
  "預計抵達桃園機場，辦理入境、領取行李。",
  "返家休息，調整時差。",
  "10/1 預留回程交通與抵台日；實際時間依所訂航班，訂票時確認可在當日抵台。"
 ]
];
const dayPlaces = [
 [],
 [
  "ribeira"
 ],
 [
  "sao-bento",
  "porto-cathedral",
  "clerigos",
  "lello",
  "luis",
  "morro",
  "gaia"
 ],
 [
  "douro"
 ],
 [
  "baixa",
  "chiado"
 ],
 [
  "jeronimos",
  "discoveries",
  "belem",
  "alfama",
  "santa-luzia"
 ],
 [
  "pena",
  "regaleira"
 ],
 [
  "benagil"
 ],
 [
  "benagil",
  "marinha"
 ],
 [],
 [
  "alcazar",
  "seville-cathedral",
  "giralda",
  "plaza-espana"
 ],
 [
  "cordoba-mosque",
  "granada-cathedral"
 ],
 [
  "nasrid",
  "alcazaba",
  "generalife",
  "albaicin",
  "san-nicolas"
 ],
 [
  "prado",
  "retiro"
 ],
 [
  "royal-madrid",
  "retiro",
  "prado",
  "letras"
 ],
 [
  "toledo-cathedral",
  "toledo-jewish",
  "toledo-view"
 ],
 [
  "gothic",
  "barcelona-cathedral"
 ],
 [
  "guell",
  "sagrada",
  "gracia"
 ],
 [
  "palau",
  "batllo",
  "mila",
  "passeig",
  "barceloneta"
 ],
 [],
 []
];
const dayEffort = [
 [
  "0–1",
  "機場平路／久坐",
  "低"
 ],
 [
  "2–4",
  "河畔平路，回旅宿有坡",
  "低"
 ],
 [
  "6–9",
  "陡坡、石階與橋面",
  "高"
 ],
 [
  "2–4",
  "梯田坡路；車程長",
  "中"
 ],
 [
  "2–4",
  "車站平路與市區緩坡",
  "低"
 ],
 [
  "4–7",
  "河畔平路；選阿爾法瑪則有陡坡",
  "中高"
 ],
 [
  "5–8",
  "山坡、宮殿階梯",
  "高"
 ],
 [
  "1–3",
  "車站平路、轉乘及久坐",
  "低"
 ],
 [
  "2–4",
  "碼頭台階、船隻晃動；海岸步道有高低差",
  "中"
 ],
 [
  "1–3",
  "長途轉乘、拖行李與久坐，雖步行少仍疲累",
  "高（交通疲勞）"
 ],
 [
  "5–8",
  "宮殿室內久站，傍晚廣場平路",
  "中高"
 ],
 [
  "3–5",
  "寄取行李、轉乘與室內參觀，時間較緊",
  "中高"
 ],
 [
  "6–9",
  "園區斜坡、階梯與山城",
  "高"
 ],
 [
  "2–4",
  "長途移動後少量步行，博物館依體力選配",
  "中"
 ],
 [
  "4–7",
  "宮殿室內久站，午後二擇一",
  "中"
 ],
 [
  "5–8",
  "山城陡坡與石板路",
  "高"
 ],
 [
  "3–5",
  "市區平路、老城石板",
  "中"
 ],
 [
  "5–8",
  "公園上坡與階梯",
  "中高"
 ],
 [
  "4–7",
  "大道與海邊大致平坦",
  "中"
 ],
 [
  "1–3",
  "機場平路／久坐",
  "低"
 ],
 [
  "0–2",
  "機場平路／久坐",
  "低"
 ]
];
const bookingCatalog = {
 "royal-madrid": [
  "馬德里王宮",
  "https://tickets.patrimonionacional.es/en/tickets/palacio-real-de-madrid",
  "2–3 小時",
  "官方活動可能臨時關閉；先核對當日時間",
  "已改排 9/25 上午，9/24 移動日預設不入內。確認國事活動及官方開放日曆。"
 ],
 "prado": [
  "普拉多美術館",
  "https://www.museodelprado.es/en/visit-the-museum",
  "2.5–3 小時",
  "通常每日開放；特定假日休館，以官網日曆確認",
  "9/24 下午僅在抵達時間與體力足夠時安排；否則改 9/25 下午，替代公園。二選一日期，不重複購票。"
 ],
 "cordoba-mosque": [
  "清真寺主教座堂",
  "https://tickets.mezquita-catedraldecordoba.es/",
  "1.5–2 小時",
  "9/22 為週三；週日上午宗教活動可能限制參觀，其他日期仍依當日日曆。",
  "先確認行李寄放與兩段車班；市區只保守抓約 3 小時，無法銜接就取消中停改直達格拉納達。"
 ],
 "nasrid": [
  "阿爾罕布拉宮／納斯里德宮",
  "https://tickets.alhambra-patronato.es/en/",
  "整園區 4–5 小時",
  "通常每日開放；特殊節日與活動依官方日曆",
  "阿爾罕布拉宮門票熱門，納斯里德宮（Nasrid Palaces，亦譯奈斯爾宮殿）尤其搶手。提前準備姓名與護照資料，開放旅期售票後優先訂指定時段；具名票需與護照一致。"
 ],
 "alcazar": [
  "塞維亞王宮",
  "https://www.alcazarsevilla.org/",
  "2–3 小時",
  "官方活動或特殊日期可能調整，核對售票日曆",
  "9/21 優先選最早場，再與大教堂上午末段銜接，兩處間留 30–45 分鐘。"
 ],
 "seville-cathedral": [
  "塞維亞大教堂／吉拉達塔",
  "https://www.catedraldesevilla.es/en/",
  "1.5–2 小時",
  "宗教活動影響開放；週日一般較晚開門",
  "9/21 與王宮放同一上午至接近中午，不壓縮轉場；中午休息，吉拉達塔依體力選配。"
 ],
 "jeronimos": [
  "熱羅尼莫斯修道院",
  "https://mosteirojeronimos.torrebelem.gov.pt/en/visitar",
  "1.5–2 小時",
  "通常週一及指定節日休館；國事活動可能臨時關閉",
  "本行程 9/16（四），仍需查 2027 開放日曆。"
 ],
 "pena": [
  "佩納宮",
  "https://www.parquesdesintra.pt/en/parks-monuments/park-and-national-palace-of-pena/",
  "2–3 小時",
  "通常每日開放；天候／防災可能調整",
  "入宮依指定時段；上山與入口步行另留緩衝。"
 ],
 "regaleira": [
  "雷加萊拉莊園（選配）",
  "https://www.regaleira.pt/en/",
  "1.5–2 小時",
  "指定節日或特殊情況調整，以官網確認",
  "與老城散步擇一；確認佩納宮後再訂。"
 ],
 "sagrada": [
  "聖家堂",
  "https://sagradafamilia.org/en/sagrada-familia-and-guided-tour",
  "2–3 小時",
  "通常每日開放；宗教活動會調整時段",
  "9/28 午後預約。選「Sagrada Família with guided tour」：含入場、約 50 分鐘真人導覽與語音導覽 App，目前每人 €30。導覽語言依季節與時段而異，訂票時選聽得懂的場次；語音導覽有中文。",
  "必進・必聽導覽"
 ],
 "guell": [
  "奎爾公園",
  "https://parkguell.barcelona/en/buy-tickets/",
  "1.5–2 小時",
  "通常每日開放，部分時段限制一般遊客",
  "9/28 選最早對一般遊客開放的可訂時段，非居民專用晨間；聖家堂改午後，保留至少 3 小時間隔。"
 ],
 "batllo": [
  "巴特婁之家（擇一）",
  "https://www.casabatllo.es/en/online-tickets/",
  "1.5–2 小時",
  "通常每日開放，活動時段依官網",
  "與米拉之家擇一入內，避免重複預算。"
 ],
 "mila": [
  "米拉之家（擇一）",
  "https://www.lapedrera.com/en/visits",
  "1.5–2 小時",
  "通常每日開放，特殊活動依官網",
  "與巴特婁之家擇一入內。"
 ],
 "lello": [
  "萊羅書店（選配）",
  "https://www.livrarialello.pt/en/",
  "45–60 分鐘",
  "每天 9:00–19:00（2026/12 官網），出發前再確認",
  "與證券交易所宮、加亞酒窖三選一。門票要先選時段，可折抵買書。"
 ],
 "douro": [
  "杜羅河谷正式一日遊",
  "https://www.visitportugal.com/en/content/portugal-vindima-experience",
  "9–11 小時（含往返）",
  "酒莊休息日與採收活動依各莊園確認",
  "9/14 為週二；先確認所選酒莊週二營業，避免週一休館風險。預訂含往返車的團，午餐／遊船／採收活動是否包含逐項確認。"
 ],
 "toledo-cathedral": [
  "托雷多大教堂",
  "https://www.catedralprimada.es/",
  "1.5–2 小時",
  "週日宗教活動影響遊客開放；先確認午後參觀時段",
  "本行程 9/26 為週日，上午先逛老城，下午再依官方時段入內。"
 ],
 "benagil": [
  "貝納吉爾海蝕洞船遊",
  "https://www.visitportugal.com/en/content/praia-de-benagil",
  "船遊約 1.5–2 小時，集合接駁另留時間",
  "依海況與港務公告開停，不保證能進洞",
  "先確認出發碼頭、是否進洞、退改與取消規則；選合規業者，不游泳進洞、不登洞內沙灘。連結為官方旅遊資訊，實際訂票須向業者確認。"
 ],
 "palau": [
  "加泰隆尼亞音樂宮",
  "https://www.palaumusica.cat/en/buy-tickets_1641072/",
  "參觀約 50 分鐘；含入場預留 1–1.5 小時",
  "依排練、音樂會與官方參觀日曆調整，先查可預訂時段。",
  "安排 9/29 上午；可選導覽或自行參觀，參觀票與音樂會票分開。取代原本高第住宅入內，不同時預購兩者門票。",
  "建議預約"
 ]
};
const bookingDays = [
 [],
 [],
 [
  "lello"
 ],
 [
  "douro"
 ],
 [],
 [
  "jeronimos"
 ],
 [
  "pena",
  "regaleira"
 ],
 [],
 [
  "benagil"
 ],
 [],
 [
  "alcazar",
  "seville-cathedral"
 ],
 [
  "cordoba-mosque"
 ],
 [
  "nasrid"
 ],
 [
  "prado"
 ],
 [
  "royal-madrid"
 ],
 [
  "toledo-cathedral"
 ],
 [],
 [
  "guell",
  "sagrada"
 ],
 [
  "palau"
 ],
 [],
 []
];
const hotelRates = {
 "porto": [
  [
   80,
   125
  ],
  [
   125,
   190
  ],
  [
   190,
   280
  ]
 ],
 "lisbon": [
  [
   90,
   140
  ],
  [
   140,
   220
  ],
  [
   220,
   330
  ]
 ],
 "seville": [
  [
   85,
   135
  ],
  [
   135,
   210
  ],
  [
   210,
   300
  ]
 ],
 "granada": [
  [
   70,
   110
  ],
  [
   110,
   170
  ],
  [
   170,
   250
  ]
 ],
 "madrid": [
  [
   90,
   140
  ],
  [
   140,
   210
  ],
  [
   210,
   320
  ]
 ],
 "barcelona": [
  [
   100,
   160
  ],
  [
   160,
   240
  ],
  [
   240,
   360
  ]
 ],
 "algarve": [
  [
   85,
   130
  ],
  [
   130,
   200
  ],
  [
   200,
   300
  ]
 ]
};
const transportCosts = [
 [
  "波多機場→市區",
  "機場接駁",
  3,
  12
 ],
 [
  "波多→里斯本",
  "火車",
  20,
  45
 ],
 [
  "里斯本→阿爾加維住宿地",
  "城際巴士／火車",
  25,
  45
 ],
 [
  "阿爾加維住宿地→法魯轉車",
  "巴士／區間火車",
  8,
  18
 ],
 [
  "貝納吉爾／海岸兩端接駁",
  "當地接駁",
  15,
  35
 ],
 [
  "塞維亞→科爾多瓦",
  "火車",
  15,
  35
 ],
 [
  "科爾多瓦→格拉納達",
  "火車",
  25,
  55
 ],
 [
  "科爾多瓦行李寄放",
  "行李",
  5,
  12
 ],
 [
  "格拉納達→馬德里",
  "高鐵",
  35,
  80
 ],
 [
  "馬德里→巴塞隆納",
  "高鐵",
  45,
  100
 ],
 [
  "巴塞隆納市區→機場",
  "機場接駁",
  8,
  18
 ],
 [
  "波多市區交通",
  "市區",
  12,
  20
 ],
 [
  "里斯本市區交通",
  "市區",
  15,
  30
 ],
 [
  "塞維亞市區交通",
  "市區",
  8,
  15
 ],
 [
  "格拉納達市區交通",
  "市區",
  8,
  15
 ],
 [
  "馬德里市區交通",
  "市區",
  15,
  25
 ],
 [
  "巴塞隆納市區交通",
  "市區",
  15,
  25
 ],
 [
  "托雷多往返及接駁",
  "近郊",
  25,
  45
 ],
 [
  "辛特拉往返及上山接駁",
  "近郊",
  15,
  30
 ]
];
// Where to sleep in each city: planning suggestions, confirm against the booked tickets and boat pier.
const lodgingGuide = {
 porto: {area: "Bolhão 地鐵站附近優先，São Bento 火車站附近備選", why: "生活機能好，搭大眾運輸也方便；機場地鐵 E 線直達 Bolhão，走路可到主教座堂與 Ribeira 河畔。São Bento 車站在斜坡中間，往哪個方向走都要上下坡，帶行李選 Bolhão 比較輕鬆；杜羅河谷一日遊多在市中心集合。", hotels: [
  {name: "Grande Hotel do Porto 波爾圖大酒店", query: "Grande Hotel do Porto", note: "優先看這間。到 Bolhão 地鐵站走 3 分鐘，路大多平坦。參考價每晚約 NT$4,954。"},
  {name: "Mercure Porto Centro Aliados 阿利亞多斯美居", query: "Mercure Porto Centro Aliados", note: "近同盟大道，到 Bolhão 走 9 分鐘，路大多平坦。參考價每晚約 NT$4,362。"},
  {name: "262 Boutique Aliados", query: "262 Boutique Aliados Porto", note: "在市政廳旁，到 Trindade 地鐵站走 6 分鐘，去機場不用轉車。參考價每晚約 NT$3,661。"}
 ], alt: "住舊城區，景點都能走路到；住河岸區主要是為了房間看得到杜羅河。下訂前先用 Google 地圖街景，從車站走一遍到旅宿門口，看清楚坡度和階梯。Ribeira 河畔景色最好，但坡陡、石板路多，拖行李辛苦，夜裡也較熱鬧。"},
 lisbon: {area: "Baixa／Chiado", why: "Baixa 是里斯本少數的平地，近 Baixa-Chiado 地鐵站；步行到 Rossio 車站搭火車去辛特拉，往貝倫的電車也在附近。", alt: "Avenida da Liberdade／Restauradores 一樣平坦、近 Rossio；阿爾法瑪氣氛好但坡多，不建議拖大行李入住。"},
 algarve: {area: "Portimão 波爾蒂芒或 Lagos 拉古什", why: "先訂好貝納吉爾船遊，再住出發碼頭附近：Portimão 離貝納吉爾較近，Lagos 老城較有味道。兩地都有往法魯的火車與巴士，9/20 跨境比較順。", alt: "選火車站或巴士站步行可到的旅宿；法魯只轉車、不住宿。"},
 seville: {area: "Santa Cruz／Centro", why: "走路就到王宮與大教堂，趕得上上午最早的入場時段，中午也能回旅宿避暑。", alt: "Santa Cruz 巷弄窄、車子進不去，挑靠 Puerta de Jerez 或 Menéndez Pelayo 大道的旅宿，計程車才停得到門口；Arenal 區是備選。"},
 granada: {area: "Centro／大教堂周邊", why: "地勢平坦，往阿爾罕布拉宮的小巴從市中心 Plaza Isabel la Católica 出發，車站接駁與吃飯都方便。", alt: "Albaicín 下段（Paseo de los Tristes 一帶）看得到阿爾罕布拉宮，但上坡多；不建議拖行李住山坡上段。"},
 madrid: {area: "Las Letras／Retiro 周邊", why: "步行可到普拉多美術館與 Retiro 公園；離 Atocha 車站近，往托雷多與巴塞隆納的火車都從這裡出發。", alt: "Sol／Ópera 離皇宮近、餐廳多，但晚上比較吵。"},
 barcelona: {area: "Eixample（Passeig de Gràcia／Diagonal 地鐵站附近）", why: "街道寬、晚上較安靜；走路到巴特婁之家與米拉之家，地鐵直達聖家堂（L2／L5）與奎爾公園一帶（L3），機場巴士停 Plaça Catalunya。", alt: "避開蘭布拉大道沿線：扒手多、夜裡吵；哥德區有氣氛但巷弄窄，拖行李不方便。"}
};
// Short introductions shown under a landmark's photo. Key = id in places.
const placeNotes = {
 "lello": "紅色弧形樓梯、彩繪玻璃天窗和木雕書架都很美，人也很多。常聽說它是哈利波特的靈感來源，但 J.K. 羅琳 2020 年澄清自己從沒來過。門票可以折抵買書。",
 "clerigos": "又譯教士塔，高約 75 公尺，在老城抬頭常常看得到。18 世紀的巴洛克建築，由建築師納索尼（Nicolau Nasoni）設計，1763 年完工。買票可以登頂看 360 度市景，要爬 200 多階。",
 "ribeira": "杜羅河邊的小廣場，彩色老屋圍著露天座位，餐廳和小店很多。適合點杯飲料配河景，坐下來歇歇腳。",
 "luis": "橫跨杜羅河的雙層鐵橋，上下層都可步行，是看河景與日落的經典位置。白天和亮燈後是兩種風景，9/13 傍晚可以一次看到。",
 "palau": "現代主義音樂廳，以彩色玻璃天窗、馬賽克與室內裝飾聞名。9/29 上午正式安排入內；參觀票與音樂會票分開。"
};
// A short story shown at the top of a city's chapter. photo = key in places.
const cityStories = {
 "lisbon": [
  {
   "title": "Fado 法朵之夜",
   "lead": "一把吉他、一個歌聲，9/16 晚餐時聽一場。",
   "parts": [
    {
     "when": "先認識它",
     "title": "葡萄牙的靈魂歌謠",
     "text": "法朵（Fado）是葡萄牙傳統音樂，19 世紀在里斯本的老街區傳唱開來。歌手配著葡萄牙吉他，唱思念、命運、愛情與大海。2011 年列入聯合國教科文組織非物質文化遺產。"
    },
    {
     "when": "9/16 晚上",
     "title": "找一間小酒館，邊吃邊聽",
     "text": "阿爾法瑪（Alfama）和莫拉里亞（Mouraria）的老巷裡，有很多法朵小酒館與餐廳。演出多在晚餐後開始，熱門店先訂位，並問清楚開演時間、低消和表演費。隔天要去辛特拉，聽完前段就回旅宿，老街坡多，直接叫車。"
    },
    {
     "when": "入場禮儀",
     "title": "燈光暗下來，就別說話",
     "text": "歌手開唱時，全場會安靜下來。請停下聊天和點餐，手機靜音，拍照前先問店家、不開閃光燈，唱完再鼓掌。"
    },
    {
     "when": "備案",
     "title": "在波多也聽得到",
     "text": "波多同樣有法朵餐廳和小型演出。9/13 看完夕陽還有體力，也可以提前在波多聽，9/16 就能早點休息。"
    }
   ]
  },
  {
   "title": "Lisboa Card · 先算再買",
   "lead": "交通＋指定景點通行；不是所有景點都免費，也不一定需要買滿 72 小時。",
   "parts": [
    {
     "when": "使用方式",
     "title": "24／48／72 小時，首次使用啟用",
     "text": "里斯本官方城市卡，含適用交通與部分景點免費或折扣。首次使用才啟用；連續時數不是日曆天。2027/9 月價格尚待公布，購買前查官網，不把現行票價當成旅期報價。",
     "map": "https://www.google.com/maps/search/?api=1&query=Ask%20Me%20Lisboa",
     "source": "https://shop.visitlisboa.com/products/lisboa-card"
    },
    {
     "when": "交通範圍",
     "title": "市區交通與辛特拉／卡斯凱什市郊火車",
     "text": "適用地鐵、CARRIS 指定公車與電車，以及 CP 適用市郊路線。辛特拉火車不等於佩納宮門票、山區接駁或所有交通都包含；波多→里斯本的 AP／IC 長途車也不在此範圍。",
     "map": "https://www.google.com/maps/search/?api=1&query=Lisboa%20Rossio%20train%20station",
     "source": "https://www.cp.pt/info/en/w/lisboa-card-benefits"
    },
    {
     "when": "目前行程怎麼選",
     "title": "先比較 9/16 貝倫日，再決定時數",
     "text": "先加總真正會入內的景點票價與交通費，再和卡價比較。只逛街巷、吃蛋塔或看建築外觀時，不必為回本多塞景點；9/17 辛特拉以指定時段門票優先。",
     "map": "https://www.google.com/maps/search/?api=1&query=Belem%20Lisboa",
     "source": "https://shop.visitlisboa.com/products/lisboa-card"
    },
    {
     "when": "預約限制",
     "title": "持卡仍可能要預約",
     "text": "目前官方對熱羅尼莫斯修道院與貝倫塔要求持實體卡號另約時段，卡友名額有限，買卡不保證入場；辛特拉宮殿折扣與預售票限制另查。先確認能否配合門票，再決定是否買卡，預算不重複加計已涵蓋費用。",
     "map": "https://www.google.com/maps/search/?api=1&query=Mosteiro%20dos%20Jeronimos%20Lisboa",
     "source": "https://shop.visitlisboa.com/products/lisboa-card"
    }
   ]
  },
  {
   "title": "上城、Bica 與希亞多慢逛",
   "lead": "9/15 下午依抵達時間選一小段；咖啡與晚餐為候選，不全排。",
   "parts": [
    {
     "when": "城市氣氛",
     "title": "Bairro Alto 上城",
     "text": "上城位於下城西北側的山丘，與希亞多街區相接。白天看老街與小店，夜間則有酒吧、餐廳與音樂文化；抵達日走累就回旅宿，不必為夜生活熬夜。",
     "map": "https://www.google.com/maps/search/?api=1&query=Bairro%20Alto%20Lisboa",
     "source": "https://www.visitlisboa.com/en/places/bairro-alto"
    },
    {
     "when": "交通與拍照 · 選配",
     "title": "Bica 登山纜車街道",
     "text": "這是沿斜坡街道行駛的登山纜車，不是一般路面電車，也不是空中纜車。2026/12/15 查核 CARRIS：Bica、Glória、Lavra 與 Santa Justa 仍列暫停服務；2027 是否恢復須出發前再查。以街景外觀選配，不預設可搭乘，勿走入軌道拍照。",
     "map": "https://www.google.com/maps/search/?api=1&query=Ascensor%20da%20Bica%20Lisboa",
     "source": "https://carris.pt/viaje/alteracoes-de-servico/ascensores-e-elevador-da-carris-temporariamente-encerrados/"
    },
    {
     "when": "咖啡停留 · 選配",
     "title": "A Brasileira 巴西人咖啡館",
     "text": "1905 年創立於希亞多，是里斯本文人與藝術家的歷史聚會地，門外有佩索亞銅像。散步途中可喝咖啡、看建築；先看菜單與現場候位，不把它當成必排正餐。",
     "map": "https://www.google.com/maps/search/?api=1&query=Cafe%20A%20Brasileira%20Chiado%20Lisboa",
     "source": "https://www.visitportugal.com/pt-pt/content/cafe-a-brasileira-lisboa"
    },
    {
     "when": "9/15 晚餐候選",
     "title": "Café Buenos Aires 阿根廷小酒館",
     "text": "位於 Calçada do Duque 31 B，可配合希亞多周邊散步，想去先訂位。官網目前列週一至週六晚間營業，且不接受信用卡／簽帳金融卡，2027 再確認營業與付款方式。這是晚餐候選，非 9/16 法朵演出餐廳。",
     "map": "https://www.google.com/maps/search/?api=1&query=Cafe%20Buenos%20Aires%20Calcada%20do%20Duque%2031%20B%20Lisboa",
     "source": "https://www.cafebuenosaires.pt/en/"
    }
   ]
  },
  {
   "title": "貝倫半日 · 修道院、蛋塔與河岸",
   "lead": "9/16 修道院＋蛋塔為主；河岸看體力，不為四個點壓縮休息與法朵。",
   "parts": [
    {
     "when": "優先 · 依入場時段",
     "title": "熱羅尼莫斯修道院",
     "text": "貝倫區的核心參觀重點，與貝倫塔同在 1983 年列入世界遺產。依已確認的票種、時段與當日開放安排，參觀後再去附近蛋塔店。",
     "map": "https://www.google.com/maps/search/?api=1&query=Mosteiro%20dos%20Jeronimos%20Lisboa",
     "source": "https://whc.unesco.org/en/list/263",
     "photo": "jeronimos"
    },
    {
     "when": "順路點心",
     "title": "Pastéis de Belém 百年蛋塔老店",
     "text": "店家自 1837 年開始製作貝倫蛋塔，位在修道院附近。外帶或內用擇一，排隊過長就縮短停留，不另排第二間分店。",
     "map": "https://www.google.com/maps/search/?api=1&query=Pasteis%20de%20Belem%20Lisboa",
     "source": "https://pasteisdebelem.pt/en/history/"
    },
    {
     "when": "河岸選配 · 外觀為主",
     "title": "發現者紀念碑",
     "text": "從修道院往河岸方向走，感受葡萄牙航海歷史；當天以外觀與河景為主，不預設登頂。往河岸須依合法人行通道穿越道路與鐵路，不能照示意圖直穿。",
     "map": "https://www.google.com/maps/search/?api=1&query=Padrao%20dos%20Descobrimentos%20Lisboa",
     "source": "https://www.visitportugal.com/en/content/discovering-lisbon",
     "photo": "discoveries"
    },
    {
     "when": "再往西 · 有體力才去",
     "title": "貝倫塔 Torre de Belém",
     "text": "16 世紀港口防禦建築，也是葡萄牙航海時代的象徵；1983 年與修道院一起列入世界遺產。位於紀念碑西側河岸，當天以外觀選配；入內與持卡預約另確認，時間不足就省略。",
     "map": "https://www.google.com/maps/search/?api=1&query=Torre%20de%20Belem%20Lisboa",
     "source": "https://whc.unesco.org/en/list/263",
     "photo": "belem"
    }
   ]
  }
 ],
 "porto": [
  {
   "title": "波多怎麼走",
   "lead": "市區靠雙腳就夠，但要小心石板路大魔王。",
   "parts": [
    {
     "when": "9/12 抵達",
     "title": "波多機場（OPO）到市區",
     "text": "搭地鐵 E 線到 Bolhão 約 30–40 分鐘，不用換車；住 São Bento 就在 Trindade 轉 D 線。單程（Z4）€2.30，第一次另付 Andante 卡 €0.60，每人要有自己的卡，上車前先感應。兩人帶大行李，叫 Uber 或 Bolt 約 20 分鐘、€15–25，直接到門口更輕鬆，通常也比排班計程車便宜。地鐵開到半夜 12 點半左右；更晚抵達就叫車、預約接送（約 €25–50），或搭深夜巴士 3M。"
    },
    {
     "when": "市區移動",
     "title": "景點集中，走路就能走透透",
     "text": "聖本篤車站、主教座堂、牧師塔、Ribeira 河畔和路易一世大橋都在步行範圍內，不需要買交通一日券。地鐵只要記兩條：紫色 E 線往機場，黃色 D 線貫穿老城，經過 São Bento，再走路易一世大橋上層到對岸的 Jardim do Morro；兩線在 Trindade 站轉乘。"
    },
    {
     "when": "石板路大魔王",
     "title": "最殘酷的是腳下",
     "text": "石板路凹凸不平，加上陡坡和階梯，下雨還會滑。穿好走的防滑鞋，別穿新鞋或高跟鞋。行李箱的輪子也很受考驗，出發前先檢查輪子和拉桿；拖行李時不要硬走，直接叫車到旅宿門口。逛街盡量從高處往河邊走，回程再搭車上坡。"
    },
    {
     "when": "有空再搭",
     "title": "復古電車：坐著看河景",
     "text": "波多也有路面電車，觀光成分比交通大，部分車身還有花磚圖樣。1 號線從 Ribeira 旁的 Infante 沿河開到海邊的 Passeio Alegre，約 40 分鐘，去程坐靠河那一側。單程約 €6，上車向司機買票，地鐵的 Andante 卡不能用。中午前後常要排隊，9 點剛開或 17 點後人較少；隊伍太長就改搭 500 號公車，同樣沿河到海邊，約 €2.50。"
    },
    {
     "when": "9/15 離開",
     "title": "火車到里斯本",
     "text": "搭葡萄牙國鐵（CP）：高速列車 AP 約 2 小時 50 分，城際列車 IC 約 3 小時 15 分；區域列車 R 很慢，不要買。長途車從 Campanhã 站出發，不是聖本篤；從 Bolhão 搭地鐵、從聖本篤搭區間車都能到。票約提前 60 天開賣，大約 7 月中就能查；早買最多省 65%，優惠票通常不能退。葡萄牙鐵路偶爾罷工，出發前一週和前一天都看一下 CP 官網公告。火車停駛或賣完時，改搭 Rede Expressos 或 FlixBus 巴士，約 3 小時 15 分到 3 小時半，從 Campanhã 旁的轉運站出發。飛機雖然只飛 1 小時，加上機場往返要 3–4 小時，不划算。"
    }
   ]
  },
  {
   "title": "一日散步路線",
   "lead": "9/13 上午走市區線，下午走河岸線，合計約 6.3 公里。",
   "parts": [
    {
     "when": "上午 · 市區線約 2.7 公里",
     "title": "聖伊德豐索教堂 → 卡爾莫教堂",
     "text": "聖伊德豐索教堂 → Majestic 咖啡館 → 靈魂禮拜堂 → Bolhão 市場 → 市政廳 → 同盟大道 → 自由廣場 → 牧師塔 → 萊羅書店 → 卡爾莫教堂。牧師塔可以登頂看全城；自由廣場旁有一間裝潢很美的麥當勞，可以進去歇腳。",
     "photo": "clerigos",
     "map": "https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=Igreja%20de%20Santo%20Ildefonso%2C%20Porto&destination=Igreja%20do%20Carmo%2C%20Porto&waypoints=Capela%20das%20Almas%2C%20Porto%7CC%C3%A2mara%20Municipal%20do%20Porto%7CTorre%20dos%20Cl%C3%A9rigos%2C%20Porto"
    },
    {
     "when": "下午 · 河岸線約 3.6 公里",
     "title": "聖本篤車站 → 加亞碼頭",
     "text": "聖本篤車站 → 花街（Rua das Flores）→ 證券交易所宮 → 里貝拉廣場 → 路易一世大橋下層 → 加亞河岸。到河邊大多是下坡，可以在里貝拉廣場的露天座位吃下午茶、看河景，再過橋。想看主教座堂室內，就從聖本篤先繞過去，別留到晚上。",
     "photo": "ribeira",
     "map": "https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=S%C3%A3o%20Bento%20Station%2C%20Porto&destination=Telef%C3%A9rico%20de%20Gaia%2C%20Cais%20de%20Gaia&waypoints=Rua%20das%20Flores%2C%20Porto%7CPal%C3%A1cio%20da%20Bolsa%2C%20Porto%7CPra%C3%A7a%20da%20Ribeira%2C%20Porto"
    },
    {
     "when": "傍晚到晚上 · 夕陽和夜景",
     "title": "上山等日落，看大橋亮燈再回來",
     "text": "從加亞碼頭搭纜車到 Jardim do Morro 花園，單程約 €7，不用爬坡。九月中開到 20:00，建議 19:00 前搭上去。想用走的，從橋下到對岸修道院約 20 分鐘，沿路都是河景，但全程上坡。Serra do Pilar 修道院外的觀景台看大橋和老城最完整，日落約 19:45，多留一小時等大橋亮燈。最後走大橋上層回波多，會經過主教座堂外面；上層有地鐵通過，走在人行道上。走不動就從 Jardim do Morro 站搭地鐵 D 線過橋，住 Bolhão 在 Trindade 轉車。",
     "photo": "morro",
     "map": "https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=Jardim%20do%20Morro%2C%20Vila%20Nova%20de%20Gaia&destination=S%C3%A9%20do%20Porto&waypoints=Miradouro%20da%20Serra%20do%20Pilar%2C%20Vila%20Nova%20de%20Gaia"
    },
    {
     "when": "付費景點",
     "title": "萊羅書店、證券交易所宮、酒窖，挑一個",
     "text": "三個都要先訂時段，全排會太趕。萊羅書店每天 9:00–19:00，剛開門人較少；證券交易所宮只能跟導覽參觀；加亞酒窖可以試喝波特酒。牧師塔登頂另外買票，上午經過時看體力決定。"
    },
    {
     "when": "咖啡 · 上午會經過",
     "title": "Majestic Café：羅琳真的寫作過的地方",
     "text": "1920 年代的華麗老咖啡館，木雕、大鏡子和水晶燈都還在，常被列入世界最美咖啡館。J.K. 羅琳說自己在這裡寫過作，哈利波特迷來這裡才對。週一到週六 9:00–23:00，週日休息，9/13 是週一有開。價格比一般咖啡館高，坐下前先看門口菜單；9 點剛開門比較不用等。"
    },
    {
     "when": "購物 · 下午會經過",
     "title": "花街 Rua das Flores",
     "text": "從聖本篤車站旁走到底約 500 公尺，不停下來只要 6 分鐘，兩邊都是紀念品和特色小店，建議留 40 分鐘慢慢逛。走到底有蛋塔店 Castro，買一顆再往河邊走。"
    },
    {
     "when": "正餐和法朵",
     "title": "其他順路選擇",
     "text": "Café Santiago 的濕答答三明治（Francesinha）份量大，可以兩人分一份。想在波多聽法朵，有 Ideal Clube de Fado、Casa do Fado、Fado na Baixa 和 Fado Maior do Porto，先看最新評價再訂位。"
    }
   ]
  },
  {
   "title": "藍白花磚散步",
   "lead": "三間花磚教堂加一座車站，都在 9/13 的散步路線上。",
   "parts": [
    {
     "when": "第 1 站 · Batalha 廣場",
     "title": "聖伊德豐索教堂 Igreja de Santo Ildefonso",
     "text": "正面約有 11,000 片花磚，1932 年由喬治．科拉索（Jorge Colaço）製作。記住這個名字，最後一站也是他的作品。"
    },
    {
     "when": "第 2 站 · Bolhão 地鐵站旁",
     "title": "靈魂禮拜堂 Capela das Almas",
     "text": "整面外牆貼滿藍白花磚，1929 年完成，畫的是聖方濟各與聖加大利納的故事。就在熱鬧的 Santa Catarina 街上，人多時要等一下才拍得到整面牆。"
    },
    {
     "when": "第 3 站 · 牧師塔附近",
     "title": "卡爾莫教堂 Igreja do Carmo",
     "text": "教堂側面整片都是藍白花磚，20 世紀初貼上，是波多最有名的拍照牆之一。站到對街，才能把整面牆拍進去。"
    },
    {
     "when": "第 4 站 · 河岸線起點",
     "title": "聖本篤車站 São Bento",
     "text": "走進大廳，四面牆都是科拉索的花磚畫，描繪葡萄牙的歷史與生活。這裡是使用中的車站，拍照時留意旅客和隨身包包。",
     "photo": "sao-bento"
    }
   ]
  }
 ],
 "seville": [
  {
   "title": "塞維亞佛朗明哥 · 晚間選配",
   "lead": "9/21 若還有體力再選一場，不排在 9/20 跨境抵達日。",
   "parts": [
    {
     "when": "認識表演",
     "title": "歌聲、吉他與舞蹈",
     "text": "佛朗明哥是安達魯西亞的重要表演文化，塞維亞有劇場、tablao 與小酒館等不同形式。比較演出長度、座位、是否含餐飲及費用後，只選一場；原定西班牙廣場若與演出時間衝突，就調整傍晚安排，不硬塞。",
     "map": "https://www.google.com/maps/search/?api=1&query=Flamenco%20Sevilla",
     "source": "https://visitasevilla.es/en/wp-content/uploads/sites/2/2024/04/Folleto-Flamenco-ENG.pdf"
    },
    {
     "when": "候選 · 營運待確認",
     "title": "La Carbonería 小酒館",
     "text": "你提供的參考是曾以輕鬆小酒館氣氛著名的 La Carbonería。已有暫停營業的相關訊息，尚未核實恢復；2027 年先向店家確認是否營業，再問場次、入場與消費方式。不把舊文章的「免費、每天三場」寫成已確認安排，也不預先專程前往。",
     "map": "https://www.google.com/maps/search/?api=1&query=La%20Carboneria%20Sevilla",
     "source": "https://lacarboneria.com"
    },
    {
     "when": "選擇方式",
     "title": "小酒館或售票表演，擇一",
     "text": "若 La Carbonería 未確認開放，從塞維亞官方佛朗明哥指南找其他場館，再核對各館當日節目與票價。沒有合適時段就保留晚餐與休息；表演費目前未另加到預算，確定後再更新。",
     "map": "https://www.google.com/maps/search/?api=1&query=Flamenco%20Sevilla",
     "source": "https://visitasevilla.es/en/wp-content/uploads/sites/2/2024/04/Folleto-Flamenco-ENG.pdf"
    }
   ]
  },
  {
   "title": "塞維亞鬥牛 · 場館與賽事分開看",
   "lead": "Real Maestranza 鬥牛場與博物館列為候選，實際賽事尚未確認。",
   "parts": [
    {
     "when": "文化與建築",
     "title": "Real Maestranza 鬥牛場／博物館",
     "text": "位於舊城西側、瓜達幾維河附近的 El Arenal 區。可透過場館與博物館了解塞維亞鬥牛文化，展覽包含歷史圖像與相關文物；一般參觀票與觀看鬥牛賽事是不同票種。",
     "map": "https://www.google.com/maps/search/?api=1&query=Plaza%20de%20Toros%20de%20la%20Real%20Maestranza%20Sevilla",
     "source": "https://turismosevilla.org/es/que-ver-y-hacer/patrimonio/museos-y-otros-espacios-expositivos/plaza-de-toros-de-la-real-maestranza"
    },
    {
     "when": "實際比賽 · 尚未安排",
     "title": "不是每天都有鬥牛",
     "text": "尚未確認 2027/9/21 有賽事，不把一般場館導覽當成表演。若想看實際鬥牛，先從場館官方入口核對賽程、票種與座位，再決定是否調整 9/21 傍晚；不以代售網站的預售頁當成確認場次。",
     "map": "https://www.google.com/maps/search/?api=1&query=Plaza%20de%20Toros%20de%20la%20Real%20Maestranza%20Sevilla",
     "source": "https://www.realmaestranza.com/"
    },
    {
     "when": "9/21 如何取捨",
     "title": "維持王宮、大教堂與西班牙廣場優先",
     "text": "當天已是塞維亞唯一完整日。若特別想入內參觀鬥牛場，應替換部分下午或傍晚安排，不把鬥牛場、鬥牛賽與佛朗明哥全排；9/20 維持純交通、晚餐與休息。",
     "map": "https://www.google.com/maps/search/?api=1&query=Plaza%20de%20Toros%20de%20la%20Real%20Maestranza%20Sevilla",
     "source": "https://www.realmaestranza.com/"
    }
   ]
  }
 ],
 "madrid": {
  "title": "馬德里散步筆記 · 水晶宮與太陽門",
  "lead": "9/25 下午依體力選公園或市中心，不把所有點擠在一起。",
  "parts": [
   {
    "when": "麗池公園 · 選配",
    "title": "水晶宮 Palacio de Cristal",
    "text": "水晶宮是麗池公園內的玻璃與鐵構建築。2026/12/15 查核：官方仍有整修閉館資訊，工程預計在 2027 年進行，未確認 9 月已重新開放。行程先以公園散步與可見外觀為主；若出發前確認開放，再依現場規則參觀，不預設能進大廳拍照。",
    "map": "https://www.google.com/maps/search/?api=1&query=Palacio+de+Cristal+Madrid",
    "source": "https://www.museoreinasofia.es/en/visit/retiro-park-galleries/"
   },
   {
    "when": "太陽門廣場 · 市中心選配",
    "title": "零公里標誌與舊郵政大樓",
    "text": "太陽門廣場上的零公里標誌，代表西班牙放射狀公路的里程起點，不是西班牙地理中心。標誌在舊郵政大樓 Real Casa de Correos 前的人行道，經過時可短暫拍照，留意人潮與隨身物品。大樓現為馬德里自治區政府所在地；每年跨年夜，大家隨鐘聲吃十二顆葡萄迎接新年，並非每天午夜都有這項活動。",
    "photo": "sol",
    "map": "https://www.google.com/maps/search/?api=1&query=Kilometro+Cero+Puerta+del+Sol+Madrid",
    "source": "https://www.comunidad.madrid/real-casa-correos"
   }
  ]
 },
 "barcelona": {
  "title": "高第的故事",
  "lead": "出發前花三分鐘認識他，9/28 和 9/29 看到的曲線會更有意思。",
  "parts": [
   {
    "when": "1852–1878",
    "title": "看著大自然長大的孩子",
    "text": "安東尼．高第（Antoni Gaudí）出生在加泰隆尼亞南部的銅匠家庭。他小時候受風濕病所苦，不能常和同伴玩，便花很多時間觀察植物、動物與石頭。這些形狀後來都長進了他的建築。相傳他從建築學校畢業時，校長說：不知道這張文憑是給了天才，還是瘋子。"
   },
   {
    "when": "1900–1914",
    "title": "奎爾公園：賣不出去的社區",
    "text": "實業家奎爾欣賞高第，成為他最重要的贊助人。兩人原本想在山坡上蓋一座花園住宅區，規劃約 60 塊建地，最後只蓋了兩棟房子。計畫失敗了，卻留下彩色碎瓷磚長椅與像樹林的石柱，後來成為市民的公園。",
    "visit": "9/28 上午去看",
    "photo": "guell"
   },
   {
    "when": "1904–1912",
    "title": "兩棟房子，一條大道",
    "text": "巴特婁之家是舊屋改造，屋頂像龍背，陽台像面具。幾百公尺外的米拉之家外牆如海浪起伏，當年被市民取笑為「採石場」（La Pedrera），這個綽號一直用到今天。",
    "visit": "9/29 看外觀，不另訂入內",
    "photo": "batllo"
   },
   {
    "when": "1883–1926",
    "title": "聖家堂：蓋不完的一生",
    "text": "高第 31 歲接手聖家堂，人生最後十多年幾乎只做這一件事。他知道自己看不到完工，仍留下模型讓後人接續。走進室內，柱子像樹幹一樣向上分枝，陽光穿過彩色玻璃，就像站在森林裡。",
    "visit": "9/28 午後入內聽導覽",
    "photo": "sagrada"
   },
   {
    "when": "1926 年 6 月",
    "title": "沒有被認出來的大師",
    "text": "高第在路上被電車撞倒。他衣著樸素，身上沒有證件，被當成流浪漢，延誤了救治，三天後過世，享年 73 歲。許多市民上街送別，他長眠在聖家堂的地下墓室。"
   }
  ]
 }
};
