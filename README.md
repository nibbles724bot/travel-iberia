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
- 9/20：拉古什／波爾蒂芒→法魯轉車→塞維亞，先確認兩段巴士／火車接續，法魯→塞維亞保守抓 3.5–4 小時，前段接駁與候車另計，可能傍晚抵達；當天只入住、晚餐、休息。加入阿爾加維後取消原 LIS→SVQ 航班，避免折返。
- 9/22（週三）：科爾多瓦僅在行李與兩段車班都確認後中停，市區抓約 3 小時、教堂約 1.5–2 小時；銜接不順改塞維亞→格拉納達直達巴士。
- 9/23：阿爾罕布拉宮／納斯里德宮優先訂票，再鎖定旅宿與車票。
- 9/24：移動日預設不入皇宮，普拉多依抵達時間與體力選配；未參觀則改 9/25 下午並刪減公園。9/25 上午安排皇宮，9/26 保留托雷多。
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
- 交通分列每段高鐵／火車、里斯本→阿爾加維住宿地、住宿地→法魯轉車、法魯→塞維亞跨境巴士、貝納吉爾當地接駁、市區交通、托雷多與辛特拉近郊交通及科爾多瓦寄放行李。
- 跨境巴士預設 €30／人，可調整；接駁另列。杜羅團預設 €120／人，可調整，往返車資不重複計入交通表。貝納吉爾船遊預設 €40／人，可調整，碼頭與海岸接駁另列。若團費含午餐，餐飲估計保留作彈性額度。
- 國際機票優先阿提哈德：每人含稅來回目標 NT$30,000 以內，試算以 NT$30,000 上限計入；每趟轉機一次，來回含等待合計約 36 小時。尚未確認指定日期票價與航程，須核對行李等必要費用。
- 航點衝突待確認：阿提哈德官方葡萄牙航點列里斯本，不能假設波多進也可只轉機一次。若改飛里斯本再地面赴波多，接駁時間、費用與抵達日需另行調整；目前行程先保留波多起點。官方查票：https://www.etihad.com/en-tw/flights/flights-from-taipei-to-lisbon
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

## 節奏與訂票優先級

- 9/14 杜羅團為週二，確認酒莊營業；9/15 選早班 Alfa Pendular／Intercidades 到里斯本，午後輕鬆散步。
- 9/20 全日跨境移動，法魯→塞維亞估 3.5–4 小時，加上前段接駁與候車，抵達只安排入住晚餐。9/21 上午優先王宮與大教堂，中午休息，傍晚西班牙廣場。
- 2027/9/22 是週三，非週日。科爾多瓦中停先核對行李寄放與兩段車班；市區保守抓 3 小時。銜接不順即取消，搭塞維亞→格拉納達巴士約 3–4 小時（依班次），不趕末班車。預算表仍以中停成功的兩段火車及寄放費估，取消中停後應替換、不可疊加。
- 巴塞隆納 9/29 正式排入加泰隆尼亞音樂宮（參觀約 50 分鐘），取代原本高第住宅入內；住宅改看外觀。9/28 保留奎爾公園與聖家堂，不加聖保羅醫院。
- 南部九月仍可能超過 30°C；戶外排早晚，中午室內或午休，實際依氣溫。
- 訂票順序：阿爾罕布拉 → 聖家堂／奎爾公園 → 塞維亞王宮 → 辛特拉佩納宮 → 火車。旅宿選免費取消並核對取消期限與時區。

[清真寺主教座堂官方開放日曆](https://mezquita-catedraldecordoba.es/en/organiza-la-visita/entradas-y-horarios/) · [ALSA 塞維亞→格拉納達直達備案](https://www.alsa.com/en/coach/seville-granada)。

## 語言版本

- [繁體中文](https://nibbles724bot.github.io/travel-iberia/)
- [English](https://nibbles724bot.github.io/travel-iberia/en/)

頁首 EN／繁中可切換語言，保留目前頁面及預算輸入。英文版位於 `en/`，共用根目錄樣式與最佳化照片；各版本的行程內容修改時須同步更新。`npm run check` 會檢查兩版日期、住宿晚數、訂票連結、地圖檔案與預算金額是否一致。

## 列印版本

點選頁首「列印手帳」可選完整版（含照片、地圖與細節）或簡易版（21 天行程摘要、不含照片）。英文版提供相同功能。使用瀏覽器列印視窗可列印或另存 PDF；取消或完成後，會還原原本城市篩選與展開狀態。
