# 小兔的伊比利假期

線上網站：[小兔的伊比利假期](https://nibbles724bot.github.io/travel-iberia)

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
- 9/18：里斯本南下拉古什或波爾蒂芒，先配合船遊碼頭選住宿。波爾蒂芒估留 4–5 小時，拉古什依班次另留餘裕。法魯只作轉車點、不住宿。
- 9/19：貝納吉爾海蝕洞船遊，下午海岸景觀或休息，海況取消不強行出海。
- 9/20：拉古什／波爾蒂芒→法魯轉車→塞維亞，先確認兩段巴士／火車接續，抵達日休息。加入阿爾加維後取消原 LIS→SVQ 航班，避免折返。
- 9/22：塞維亞→科爾多瓦→格拉納達，清真寺主教座堂中停。先核對兩段車班、行李寄放及入場時間，不適合中停時直接前往格拉納達。
- 9/23：阿爾罕布拉宮／納斯里德宮優先訂票，再鎖定旅宿與車票。
- 9/24：格拉納達早班車到馬德里；只有抵達、寄放行李後仍有充足時間才預約午後皇宮，否則改外觀。
- 9/26：托雷多為週日，上午先逛老城，大教堂依午後開放時段。
- 葡萄牙國家瓷磚博物館僅列候選；官方目前有整修資訊，2027 重開時間待確認。可在 9/16 替代貝倫或部分阿爾法瑪行程，不額外加塞。

## 執行與部署

- `npm run dev`：Python 3 靜態伺服器，http://localhost:5173。
- `npm run check`：JavaScript 語法檢查。
- `npm run build`：重建 SVG 旅行地圖，輸出 `dist/`。需 Node.js，無執行期外部依賴。
- GitHub Pages：Settings → Pages → Source 選擇 GitHub Actions。

`trip-data.js` 集中管理城市、每日行程、照片對應、步行估計、預約提醒、旅宿房價與交通費用。`app.js` 處理篩選、展開、照片放大、清單及計算。清單儲存在瀏覽器本機，不跨裝置同步。列印會展開所有行程。

## 預算計算

**餐飲一律按當地 19 天，住宿一律按 18 晚。**

- 住宿依每個城市的每房每晚區間 × 該城晚數 × 房間數，再除以人數。提供經濟、中價、精品三種規劃值，不採全程平均房價。房間數為人數／2 向上取整，單數最後一位按整房計。
- 交通分列每段高鐵／火車、里斯本→阿爾加維住宿地、住宿地→法魯轉車、法魯→塞維亞跨境巴士、貝納吉爾當地接駁、市區交通、托雷多與辛特拉近郊交通及科爾多瓦寄放行李。
- 跨境巴士預設 €30／人，可調整；接駁另列。杜羅團預設 €120／人，可調整，往返車資不重複計入交通表。貝納吉爾船遊預設 €40／人，可調整，碼頭與海岸接駁另列。若團費含午餐，餐飲估計保留作彈性額度。
- 台北→波多、巴塞隆納→台北的多點進出國際機票暫抓 NT$35,000／人，為可編輯規劃值，非即時報價。
- 每人總額 = 每人當地歐元費用（含跨境巴士、杜羅團與貝納吉爾船遊）× 自訂匯率＋每人國際機票台幣。另顯示加計 15% 預備金。未計購物及旅遊保險。
- 匯率預設 1 EUR = 36.20 TWD，可調整，不即時抓取；未含換匯或刷卡手續費。

## 每日體力及預約

每天附估計步行公里數、坡度／階梯及體力等級；屬規劃估計，依旅宿位置、接駁與參觀範圍調整。重要付費景點附建議入場日期、官方連結、估計停留及休館提醒，均未標示為已預約。2027 班次、開放及票價須預訂時重新確認。

## 行程比較

網站新增「和 Oscar 的行程，比一比」比較表，涵蓋方向、城市晚數、近郊、跨國交通與節奏；晚數推算與來源限制另附說明。借鏡景點僅為比較建議，未改動主行程。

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
