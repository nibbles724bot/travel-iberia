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
  "car": true,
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
  "intro": "從塞維亞直達，省去科爾多瓦中停，把完整一天留給阿爾罕布拉宮。"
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
  "抵達波多，河畔與加亞輕散步",
  "抵達波多機場，接駁旅宿、寄放行李並休息；不訂固定時段的酒窖導覽。",
  "若航班早到且精神足夠，從 Ribeira 河畔走路易一世大橋下層到加亞酒窖區；可現場選簡單品酒，不再排市區登塔。",
  "在旅宿或河畔附近晚餐；累了直接搭車回去，不勉強過河。",
  "宿波多。抵達日以恢復體力為主，加亞與品酒都是有餘裕才做；若延誤就取消，不移到隔天硬塞。"
 ],
 [
  "porto",
  "老城與萊羅書店，傍晚 Jardim do Morro",
  "優先預約萊羅書店最早可訂場次，再依體力看附近卡爾莫教堂外觀與牧師塔；登塔選配。",
  "參觀聖本篤車站與波多主教座堂，午餐後回旅宿休息；其他花磚教堂、咖啡館只選順路一處。",
  "傍晚走大橋上層或搭地鐵 D 線到 Jardim do Morro 看夕陽；回程可搭車，不再繞加亞酒窖或橋下河岸。",
  "宿波多。今天只走老城核心與夕陽兩段，步行約 4–6 公里，可用地鐵縮短；不追求所有清單打卡，酒窖已移到抵達日選配。"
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
  "南下阿爾加維，海邊慢慢安頓",
  "早上搭 CP Alfa Pendular／Intercidades 到 Tunes，再轉區間車或叫車至拉古什／波爾蒂芒。里斯本到 Tunes 約 2.5–3.5 小時僅為火車段估計。",
  "含轉乘、接駁與放行李，先保留半天，住宿地整段約 3.5–5 小時或更久。抵達後首選附近海灘散步；若早到且體力足夠，可叫車到七懸谷步道走一小段。",
  "在天黑前離開懸崖步道，回旅宿附近晚餐；確認隔日集合碼頭、取消規則與海況通知。",
  "自駕選配：在拉古什或波爾蒂芒租車 2 天（9/18 下午取車、9/20 早上還車），七懸谷、貝納吉爾與馬里尼亞海灘就能自己串，不用等接駁。租車時加裝高速公路電子收費器，出發前辦國際駕照，連同台灣駕照一起帶。住拉古什或波爾蒂芒，法魯不住宿。9/18 不安排第二次海蝕洞船遊；七懸谷步道非必走，需另計來回車資、留返回時間，不拖行李走。若業者因 9/19 海況建議提前，只有早到且已安頓時才改期至今天，兩天擇一、不重複付費。"
 ],
 [
  "algarve",
  "貝納吉爾主行程，海岸依體力選配",
  "上午參加合規業者的貝納吉爾船班，依實際海況決定是否出航／進洞；上午不保證海況或採光最好。只訂一次海蝕洞活動。",
  "船遊約 1.5–2 小時，集合接駁另計。若碼頭位置與體力允許，再接 Praia da Marinha 馬里尼亞海灘；不預設從拉古什或波爾蒂芒碼頭可直接步行到海灘。",
  "回住宿地休息，整理 9/20 跨境行李，別再排第二次船遊。",
  "有租車就自己開到貝納吉爾或卡爾沃埃羅碼頭集合，船遊後再開到馬里尼亞海灘；九月海灘停車場小，早點到。船遊為主；若偏好獨木舟，只考慮官方允許、持牌業者帶領的替代活動，另核對集合點、海況與報價，不自行划艇。不游泳進洞、不登洞內沙灘；取消則改陸上海岸活動，9/20 不補船遊。"
 ],
 [
  "seville",
  "跨境移動日：上午巴士或包車",
  "葡萄牙南部與安達魯西亞沒有直達跨境火車。A 案：優先查住宿地附近直達塞維亞的上午巴士；若沒有合適班次，再由 Faro 或 Albufeira 轉 ALSA／FlixBus。",
  "A 案 Faro→塞維亞巴士約 2.5–4 小時依停站與班次而異，住宿地接駁、候車另計。B 案包車可直送飯店，從拉古什／波爾蒂芒起算約 3–4 小時或更久，不把 Faro 出發的時間套用全段。",
  "抵達後入住、附近散步吃 Tapas、休息；完全不排景點與定時門票。",
  "若有租車：早上在拉古什或波爾蒂芒還車再搭巴士，不開進西班牙，避免跨國異地還車費。先核對整段銜接與行李規則，西班牙比葡萄牙快 1 小時。包車須先拿整車含稅、過路費及行李報價，兩人分攤後再決定；若採包車，替換現有接駁與跨境巴士預算，不重複加計。"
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
  "塞維亞慢早餐，直達格拉納達",
  "悠閒早餐後，搭 Renfe Avant 直達格拉納達，常見車程約 2.5–3 小時；以 2027 車班確認，不下車中停科爾多瓦。",
  "寄放行李、午餐與休息後，依開放時段參觀格拉納達大教堂，再走一小段 Alcaicería 阿拉伯市集街。",
  "在市中心簡單晚餐，提早休息，為翌日阿爾罕布拉宮保留體力。",
  "取消科爾多瓦中停，沒有寄物櫃與兩段車票的壓力；直達指免換車，不代表途中不停站。若當日直達火車不合適，可改 ALSA 塞維亞→格拉納達巴士約 3–4 小時。大教堂入內依抵達時間與體力，太晚就只看外觀。"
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
  "抵達馬德里，普拉多與短暫公園散步",
  "早上搭格拉納達→馬德里火車，估約 3.5–4.5 小時；加上接駁與寄放行李，下午開始市區行程。",
  "以普拉多美術館為今天唯一主要入內景點，預約下午購票時段；若抵達順利，參觀後可到附近麗池公園短暫散步，不逛完整公園。",
  "若改用普拉多目前週一至週六 18:00–20:00 免費時段，須確認 2027 規則與候位，公園可省略；晚餐後休息。",
  "預設不進皇宮。普拉多只安排 9/24，不再重列到 9/25；免費入場不保證免排隊。若火車延誤，縮短或取消美術館／公園，不硬塞隔天。"
 ],
 [
  "madrid",
  "王宮上午，文學區與太陽門慢逛",
  "預約馬德里王宮開門第一批可訂時段，預留約 2–3 小時。",
  "中午聖米格爾市場若已恢復開放就順路用餐；目前有整修公告，未確認重開則改在主廣場附近用餐。午後依體力散步至太陽門廣場與 Las Letras 文學區。",
  "挑喜歡的街區晚餐，回旅宿休息；不再排普拉多或麗池公園。",
  "宿馬德里。今天以王宮＋市中心為主，午後不用走完全部街區；市場 2027 開放須先確認，水晶宮只屬前一天公園的外觀選配。"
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
  "到巴塞隆納，老城與音樂宮",
  "選早班高鐵 Madrid Puerta de Atocha→Barcelona Sants，常見約 2.5–3.5 小時；依車票核對，抵達後放行李、午餐。",
  "先在哥德區與巴塞隆納主教座堂周邊散步；音樂宮安排較晚、確定接得上的參觀時段，約 50 分鐘。主教座堂以外觀為主，避免再多一張定時票。",
  "老城簡單晚餐後休息，不再繞到格拉西亞大道。",
  "音樂宮已由 9/29 移到今天。只在車票與入場緩衝確定後買可接受條款的票；若怕誤點，就將音樂宮保留 9/29 並替換高第住宅入內，絕不買兩次或塞兩個住宅。"
 ],
 [
  "barcelona",
  "上午聖家堂，午後奎爾公園",
  "預約聖家堂上午 09:00–10:30 間可訂的入場／導覽場次，含真人導覽與自行參觀共留 2–3 小時；不是必須 10:30 離場。",
  "午餐與休息後前往奎爾公園，選下午較晚的一般遊客時段避開最熱時段。兩張票的入場時間至少留 4 小時，再依導覽長度與交通增加餘裕。",
  "公園後依體力在 Gràcia 街區喝咖啡、晚餐，累了直接回旅宿。",
  "兩處分開預約，別只為特定採光壓縮參觀；上午光線受季節、天氣與館內位置影響。聖家堂遲到可能拒絕入場，帶護照正本、耳機並遵守服裝規定。"
 ],
 [
  "barcelona",
  "格拉西亞大道與地中海收尾",
  "正式參觀巴特婁之家；米拉之家先看外觀。若更喜歡米拉之家，可一對一替換巴特婁之家，不買兩座入內票。",
  "格拉西亞大道慢逛、午休後，依體力去巴塞隆內塔海灘吹海風；不再排音樂宮。",
  "海邊或住宿附近吃海鮮燉飯／告別晚餐，整理回程行李。",
  "宿巴塞隆納。音樂宮原則已於 9/27 參觀；若因抵達日誤點風險改回今天，就用它取代高第住宅入內，兩者擇一。海灘看好手機、包包，餐廳先看菜單與份量。"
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
  "ribeira",
  "luis",
  "gaia"
 ],
 [
  "lello",
  "clerigos",
  "sao-bento",
  "porto-cathedral",
  "morro"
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
 [],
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
  "sol",
  "plaza-mayor",
  "letras"
 ],
 [
  "toledo-cathedral",
  "toledo-jewish",
  "toledo-view"
 ],
 [
  "gothic",
  "barcelona-cathedral",
  "palau"
 ],
 [
  "sagrada",
  "guell",
  "gracia"
 ],
 [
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
  "1–3",
  "河畔為主，過橋選配；抵達疲累可取消",
  "低"
 ],
 [
  "4–6",
  "老城坡道與階梯，夕陽段可用地鐵縮短",
  "中"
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
  "車站轉乘與短海岸散步，懸崖步道選配會增加體力負擔",
  "低至中"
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
  "2–4",
  "免中停寄物，格拉納達市中心慢逛",
  "低至中"
 ],
 [
  "6–9",
  "園區斜坡、階梯與山城",
  "高"
 ],
 [
  "2–4",
  "移動後美術館久站，公園只短暫散步",
  "中"
 ],
 [
  "4–6",
  "王宮久站、市中心平路；街區可縮短",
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
  "只安排 9/24。優先預約下午購票場次；目前週一至週六 18:00–20:00 免費時段須再核對 2027 規則與候位，若選免費時段就可省略公園，不在 9/25 重複安排。"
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
  "現在就查官方售票日曆；官方旅遊資料有提前三個月與一年等不同說明，不把六月當成保證開賣點。納斯里德宮指定時段優先，姓名須與護照一致。"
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
  "9/28 選上午 09:00–10:30 間可訂入場／導覽場次，共留 2–3 小時。選能理解的真人導覽語言，帶耳機；到奎爾公園下一張票入場至少留 4 小時，依導覽與交通加長緩衝。",
  "必進・必聽導覽"
 ],
 "guell": [
  "奎爾公園",
  "https://parkguell.barcelona/en/buy-tickets/",
  "1.5–2 小時",
  "通常每日開放，部分時段限制一般遊客",
  "9/28 改選較晚的下午一般遊客場次，在聖家堂、午餐與休息後前往。官方目前可提前三個月預約，約 2027/6/28 開始留意，不必等到七月底。"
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
  "預約 9/13 最早可訂場次，作為當天主要付費市區景點；不再同日加證券交易所宮或定時酒窖導覽。票券與購書折抵規則依官網確認。"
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
  "只安排一次，9/19 為主；僅在業者建議且 9/18 早到安頓後才提前改期，不重複訂兩團。確認碼頭、接駁、進洞限制與改退規則；上午不保證海況穩定。"
 ],
 "palau": [
  "加泰隆尼亞音樂宮",
  "https://www.palaumusica.cat/en/buy-tickets_1641072/",
  "參觀約 50 分鐘；含入場預留 1–1.5 小時",
  "依排練、音樂會與官方參觀日曆調整，先查可預訂時段。",
  "改排 9/27 下午較晚時段，須先確認早班火車、放行李與午餐後有充足誤點緩衝。若不想冒移動日風險，可改 9/29 並取代高第住宅入內；參觀票與音樂會票不同，不重複購票。",
  "建議預約"
 ],
 "granada-cathedral": [
  "格拉納達大教堂",
  "https://catedraldegranada.com/precios-horarios-de-la-visita/",
  "約 1 小時",
  "禮拜與宗教活動可能限制參觀，以官方日曆確認。",
  "9/22 抵達並休息後參觀；若晚到或疲累，改看外觀，把體力留給翌日阿爾罕布拉宮。"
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
  "granada-cathedral"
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
 [
  "palau"
 ],
 [
  "sagrada",
  "guell"
 ],
 [
  "batllo"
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
  "塞維亞→格拉納達直達火車",
  "規劃估值，依 2027 車票確認",
  35,
  65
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
 "palau": "現代主義音樂廳，以彩色玻璃天窗、馬賽克與室內裝飾聞名。9/27 午後較晚時段參觀，抵達後留充分緩衝；參觀票與音樂會票分開。"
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
      "lead": "9/13 老城重點散步，中午休息，傍晚到 Jardim do Morro 看夕陽。",
      "parts": [
        {
          "when": "上午 · 預約入場",
          "title": "萊羅書店 → 牧師塔",
          "text": "萊羅書店預約最早可訂場次；之後看牧師塔外觀，登塔依體力選配。卡爾莫花磚牆可短暫繞訪，不再增加定時入內景點。",
          "map": "https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=Livraria%20Lello%20Porto&destination=Torre%20dos%20Clerigos%20Porto"
        },
        {
          "when": "下午 · 老城短線",
          "title": "聖本篤車站 → 波多主教座堂",
          "text": "午餐與充分休息後，看車站花磚，再到主教座堂，入內依體力決定。今天不再下坡去河畔與酒窖，這兩處已挪到抵達日選配。",
          "map": "https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=Sao%20Bento%20Porto&destination=Se%20do%20Porto"
        },
        {
          "when": "傍晚 · 上坡搭車",
          "title": "Jardim do Morro 夕陽",
          "text": "搭地鐵 D 線或叫車減少爬坡；也可從主教座堂一側走大橋上層過河。到花園坐著看夕陽，Serra do Pilar 觀景台僅有餘力才加。累了搭地鐵或叫車回旅宿。",
          "map": "https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=Se%20do%20Porto&destination=Jardim%20do%20Morro"
        },
        {
          "when": "步調",
          "title": "只保留一個主要付費景點",
          "text": "今天主要預約萊羅書店；酒窖品酒移到 9/12 抵達順利且有體力才選配，不預付緊接航班的時段。其他教堂、咖啡館與商店都不是必走清單。"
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
  "madrid": [
    {
      "title": "麗池公園筆記 · 9/24 選配",
      "lead": "普拉多後有餘力才短暫散步。",
      "day": 13,
      "parts": [
        {
          "when": "麗池公園 · 選配",
          "title": "水晶宮 Palacio de Cristal",
          "text": "水晶宮是麗池公園內的玻璃與鐵構建築。2026/12/15 查核：官方仍有整修閉館資訊，工程預計在 2027 年進行，未確認 9 月已重新開放。行程先以公園散步與可見外觀為主；若出發前確認開放，再依現場規則參觀，不預設能進大廳拍照。",
          "map": "https://www.google.com/maps/search/?api=1&query=Palacio+de+Cristal+Madrid",
          "source": "https://www.museoreinasofia.es/en/visit/retiro-park-galleries/"
        }
      ]
    },
    {
      "title": "馬德里市中心 · 9/25",
      "lead": "上午皇宮後，下午彈性走市中心。",
      "parts": [
        {
          "when": "太陽門廣場 · 市中心選配",
          "title": "零公里標誌與舊郵政大樓",
          "text": "太陽門廣場上的零公里標誌，代表西班牙放射狀公路的里程起點，不是西班牙地理中心。標誌在舊郵政大樓 Real Casa de Correos 前的人行道，經過時可短暫拍照，留意人潮與隨身物品。大樓現為馬德里自治區政府所在地；每年跨年夜，大家隨鐘聲吃十二顆葡萄迎接新年，並非每天午夜都有這項活動。",
          "photo": "sol",
          "map": "https://www.google.com/maps/search/?api=1&query=Kilometro+Cero+Puerta+del+Sol+Madrid",
          "source": "https://www.comunidad.madrid/real-casa-correos"
        }
      ],
      "day": 14
    }
  ],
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
        "visit": "9/29 巴特婁之家入內，米拉之家外觀；入內最多一座",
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
