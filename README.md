# 小兔的伊比利假期

線上網站：[繁體中文](https://nibbles724bot.github.io/travel-iberia/) · [English](https://nibbles724bot.github.io/travel-iberia/en/) · [Español](https://nibbles724bot.github.io/travel-iberia/es/)

「伊比利」來自伊比利半島（Iberian Peninsula），西班牙與葡萄牙就位於這個半島上。繁體中文旅行手帳，以簡潔配色與原創小兔插畫呈現。

## 目前路線：葡萄牙進、西班牙出

**2027/9/11–10/1，含來回交通共 21 天，18 晚旅宿＋2 晚交通。**

| 目的地 | 日期 | 晚數 |
|---|---|---:|
| 台北出發／轉機 | 9/11 | 國際交通 |
| 波多 | 9/12–9/14 | 3 |
| 里斯本 | 9/15–9/17 | 3 |
| 阿爾加維（拉古什或波爾蒂芒） | 9/18–9/19 | 2 |
| 塞維亞 | 9/20–9/21 | 2 |
| 格拉納達 | 9/22–9/23 | 2 |
| 馬德里 | 9/24–9/26 | 3 |
| 巴塞隆納 | 9/27–9/29 | 3 |
| 巴塞隆納返程／預計抵台 | 9/30–10/1 | 國際交通 |

- 9/14：杜羅河谷正式一日遊，取代 Foz 海邊散步。預約含往返車、酒莊的團，午餐／遊船依團型；採收及踩葡萄活動不保證舉辦。
- 9/17：辛特拉完整一日，佩納宮為主、雷加萊拉莊園依體力選配。
- 9/18：早班火車經 Tunes 或 Albufeira-Ferreiras，轉車／叫車到 Lagos 或 Portimão；下午海灘或七懸谷步道短段選配，天黑前結束並安排來回接駁。法魯僅轉車。
- 9/19：唯一主要貝納吉爾船遊日，上午船班或合規導覽獨木舟擇一；海象決定是否出航。馬里尼亞海灘另需接駁，不把它當作 Lagos／Portimão 碼頭旁的步行點。9/18 海岸時間為彈性備案，不重複訂船。
- 9/20：上午巴士跨境，Faro→Seville 約 2.5–4 小時，住宿地接駁與候車另計；沒有直達跨境火車。可比較 Lagos／Portimão 起算約 3–4 小時或更久的包車，全包整車報價除以人數，替換原接駁與跨境巴士預算。西班牙快 1 小時，只入住、晚餐與休息。
- 9/22（週三）：取消科爾多瓦中停，塞維亞慢早餐後搭直達 Avant 到格拉納達，估 2.5–3 小時；下午大教堂與 Alcaicería，太晚改看外觀。免換車不代表途中不停站。
- 9/23：阿爾罕布拉宮／納斯里德宮優先訂票，再鎖定旅宿與車票。
- 9/24：午後普拉多為唯一主要入內景點，有餘力才短逛麗池公園；18:00–20:00 免費時段只作替代，須核對規則與排隊，採用時可省公園。9/25 上午皇宮、中午聖米格爾市場（須確認重開，否則馬約爾廣場一帶）、下午文學區與太陽門，不再重排普拉多／公園。
- 9/26：托雷多為週日，上午先逛老城，大教堂依午後開放時段。
- 葡萄牙國家瓷磚博物館目前因整修關閉，暫不列必訪、不預購門票；維持 9/16 原有重點，不額外加塞。

## 執行與部署

- `npm run dev`：Python 3 靜態伺服器，http://localhost:5173。
- `npm run check`：JavaScript 語法檢查。
- `npm run build`：重建 SVG 旅行地圖，輸出 `dist/`。需 Node.js，無執行期外部依賴。
- GitHub Pages：Settings → Pages → Source 選擇 GitHub Actions。

`trip-data.js` 集中管理城市、每日行程、照片對應、步行估計、預約提醒、旅宿房價與交通費用。`app.js` 處理篩選、展開、照片放大、清單及計算。清單儲存在瀏覽器本機，不跨裝置同步。列印會展開所有行程。

## 預算計算

**餐飲一律按當地 19 天，住宿一律按 18 晚。**

- 住宿依每個城市的每房每晚區間 × 該城晚數 × 房間數，再除以人數。提供經濟、中價、精品三種規劃值，不採全程平均房價。房間數為人數／2 向上取整，單數最後一位按整房計。
- 交通分列每段高鐵／火車、里斯本→阿爾加維住宿地、住宿地→法魯轉車、法魯→塞維亞跨境巴士、貝納吉爾當地接駁、市區交通、托雷多與辛特拉近郊交通，9/22 以塞維亞直達格拉納達計。
- 跨境巴士預設 €30／人，可調整；接駁另列。杜羅團預設 €120／人，可調整，往返車資不重複計入交通表。貝納吉爾船遊預設 €40／人，可調整，碼頭與海岸接駁另列。若團費含午餐，餐飲估計保留作彈性額度。
- 國際機票優先阿提哈德：每人含稅來回目標 NT$30,000 以內，試算預設以 NT$33,000 計入；每趟轉機一次，來回含等待合計約 36 小時。尚未確認指定日期票價與航程，須核對行李等必要費用。
- 機票（2026/12/17 查 Google 航班）：9/11–9/30 國泰來回巴塞隆納＋Vueling 飛波多，每人約 NT$31,794，廉航託運另計。網站卡片的總額改用 Skyscanner 三段一起買的 NT$34,721（2026/12/29 查，配 12:10 飛波多）。比較與票價連結見網站「機票比較」頁；票價寫在三個語言的 `index.html`，更新時要一起改。阿提哈德不飛波多，同日期來回巴塞隆納 NT$36,077。
- 每人總額 = 每人當地歐元費用（含跨境巴士、杜羅團與貝納吉爾船遊）× 自訂匯率＋每人國際機票台幣。另顯示加計 15% 預備金。未計購物及旅遊保險。
- 匯率預設 1 EUR = 36.20 TWD，可調整，不即時抓取；未含換匯或刷卡手續費。

## 每日體力及預約

每天附估計步行公里數、坡度／階梯及體力等級；屬規劃估計，依旅宿位置、接駁與參觀範圍調整。重要付費景點附建議入場日期、官方連結、估計停留及休館提醒，均未標示為已預約。2027 班次、開放及票價須預訂時重新確認。

## 行程比較

「和 Oscar 的行程，比一比」已於 2026/12/15 依最新路線重整，中英文同步：分列波多／杜羅、里斯本／辛特拉、阿爾加維／貝納吉爾，更新取消科爾多瓦中停、跨境巴士與包車選項、馬德里與巴塞隆納每日安排，以及七個住宿城市的換城負擔。Oscar 欄沿用先前公開行程整理；晚數推算與來源限制附於表下。

## 參考來源

- [Oscar 之前的西葡行程（Wanderlog）](https://wanderlog.com/view/eyhlkhdnsc/trip-to-spain-and-portugal/shared)。
- [Renfe](https://www.renfe.com/es/en)、[CP](https://www.cp.pt/)、[TAP](https://www.flytap.com/)、[Aena 塞維亞機場](https://www.aena.es/es/sevilla.html)。
- [科爾多瓦清真寺主教座堂](https://tickets.mezquita-catedraldecordoba.es/)、[阿爾罕布拉宮](https://tickets.alhambra-patronato.es/en/)、[馬德里王宮](https://tickets.patrimonionacional.es/en/)。
- [修道院官方開放資訊](https://mosteirojeronimos.torrebelem.gov.pt/en/visitar)、[瓷磚博物館官方狀態](https://mnazulejo.gov.pt/museu)、[杜羅採收旅遊資訊](https://www.visitportugal.com/en/content/portugal-vindima-experience)。
- [歐盟駐台旅行資訊](https://www.eeas.europa.eu/delegations/taiwan/travel-study_en)、[ETIAS](https://travel-europe.europa.eu/etias)、[EES](https://travel-europe.europa.eu/ees)、[申根臨時邊境管制](https://home-affairs.ec.europa.eu/policies/schengen/schengen-area/temporary-reintroduction-border-control_en)。

## 地圖與照片

[旅行地圖 SVG](assets/travel-map.svg) · [PNG](assets/travel-map.png)。路線為旅行順序示意，非實際交通道路；國界採 Natural Earth 公有領域資料。`scripts/render-travel-map.mjs` 由行程資料生成 SVG。

照片儲存在 `assets/places/`，每張照片附原作者、授權與 Wikimedia Commons 來源。[完整圖片授權](PHOTO_CREDITS.md)；`places.js` 為前端資料，`assets/places.json` 為原始資料。

## 貝納吉爾安排與限制

維持 21 天及 18 晚住宿：里斯本與塞維亞各減一晚，阿爾加維增兩晚。使用合規業者船遊，不安排游泳進洞、洞內沙灘登岸或自行划艇。海況與港務管制可能取消／限制進洞，確認業者取消改期規則。圖片為景觀示意，不代表可在洞內沙灘停留。2027 開放與規則於出發前重查。

[官方旅遊資訊](https://www.visitportugal.com/en/content/praia-de-benagil)、[Portimão 港務公告](https://www.amn.pt/DGAM/Capitanias/Portimao/Paginas/Capitania-do-Porto-de-Portimao.aspx)、[ALSA 法魯→塞維亞](https://www.alsa.com/en/coach/faro-seville)。

阿爾加維住宿限定 Lagos 拉古什或 Portimão 波爾蒂芒，依船遊集合碼頭選擇；不住 Faro 法魯。接駁預算暫以波爾蒂芒為參考，改住拉古什後應依實際班次、車資與所需時間調整。

## 節奏與訂票優先級

- 9/14 杜羅團為週二，確認酒莊營業；9/15 選早班 Alfa Pendular／Intercidades 到里斯本，午後輕鬆散步。
- 9/20 全日跨境移動，住宿地到車站與跨境交通一併估算；只入住晚餐。9/21 王宮與大教堂上午、中午休息、西班牙廣場傍晚。
- 9/22 取消科爾多瓦中停，直達格拉納達，預算同步移除兩段火車與寄物費，改列直達火車；火車不合適時比較直達巴士。
- 巴塞隆納 9/27 早班高鐵、哥德區、大教堂外觀與午後較晚的音樂宮，保留火車誤點緩衝；9/28 上午聖家堂（09:00–10:30 間入場）、午後較晚奎爾公園，入場時間至少隔 4 小時；9/29 巴特婁之家入內、米拉之家外觀與海灘。音樂宮若改 9/29，即取代住宅入內。
- 南部九月仍可能超過 30°C；戶外排早晚，中午室內或午休，實際依氣溫。
- 訂票順序：阿爾罕布拉 → 聖家堂／奎爾公園 → 塞維亞王宮 → 辛特拉佩納宮 → 火車。旅宿選免費取消並核對取消期限與時區。

[清真寺主教座堂官方開放日曆](https://mezquita-catedraldecordoba.es/en/organiza-la-visita/entradas-y-horarios/) · [ALSA 塞維亞→格拉納達直達備案](https://www.alsa.com/en/coach/seville-granada)。

## 語言版本

- [繁體中文](https://nibbles724bot.github.io/travel-iberia/)
- [English](https://nibbles724bot.github.io/travel-iberia/en/)
- [Español](https://nibbles724bot.github.io/travel-iberia/es/)

頁首語言選單提供繁中、英文、西文，保留目前章節及預算輸入。英文版位於 `en/`，西文版位於 `es/`，共用根目錄樣式與最佳化照片；各版本的行程修改須同步更新。`npm run check` 檢查三版日期、住宿晚數、訂票連結、地圖檔案與預算金額是否一致。

## 列印版本

點選頁首「列印手帳」可選完整版（含照片、地圖與細節）或簡易版（21 天行程摘要、不含照片）。英文版與西文版提供相同功能。使用瀏覽器列印視窗可列印或另存 PDF；取消或完成後，會還原原本城市篩選與展開狀態。

## 最新散步與查票安排（2026/12/15）

- 波多：9/12 河畔後有體力才過橋到加亞品酒；不預付緊貼航班抵達的時段。9/13 最早場萊羅書店、老城與花磚重點，午餐休息，傍晚 Jardim do Morro；上坡搭車，估步行 4–6 公里。
- 阿爾罕布拉 9/23：現在就查[官方售票日曆](https://tickets.alhambra-patronato.es/en/)，優先鎖定含納斯里德宮的票與指定時段。[格拉納達官方旅遊頁](https://turismo.granada.org/es/como-comprar-entradas-alhambra)說可提前一年，其他官方旅遊說明不同；六月中僅作再次確認點，不當作已確定的開賣日。
- 奎爾公園 9/28：目前[官方 FAQ](https://parkguell.barcelona/en/planning-your-visit/faqs)允許提前三個月，約 2027/6/28 開始留意。
- 聖家堂 9/28：目前[官方 FAQ](https://sagradafamilia.org/en/faqs)約提前兩個月，約 2027/7/28 前後查看；優先上午 09:00–10:30 間可訂場次。
- Renfe 9/22、9/24、9/27：提前約 60–90 天（六月下旬至七月）開始監看，不保證同一天放票。Básico／Elige 的價格與退改條件依車種，Avant 另查，不保證固定早鳥價差。

## 西班牙文版

新增完整 [Español 西班牙文版](https://nibbles724bot.github.io/travel-iberia/es/)，涵蓋每日行程、景點與預約、住宿、預算、Oscar 比較、行前清單、地圖及完整版／簡易版列印。頁首語言選單提供繁中、英文、西文；切換時保留目前章節與預算設定，清單沿用同一份本機儲存。

`es/` 與 `en/` 使用相同照片與計算規則；西文地圖位於 `es/assets/`。`npm run check` 驗證三語路線／預算一致、九種語言切換路徑及三語列印還原狀態。西文每日行程與列印日期使用日／月格式。
