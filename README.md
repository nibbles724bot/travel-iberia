# 小兔的伊比利假期

線上網站：[小兔的伊比利假期](https://nibbles724bot.github.io/travel-iberia)

繁體中文的西班牙、葡萄牙 21 天旅行手帳網站，建議日期 **2027/9/11–10/1**（含來回飛行，18 晚旅宿＋2 晚國際交通）。巴塞隆納 3 晚 → 馬德里 3 晚 → 塞維亞 3 晚 → 里斯本 5 晚 → 波多 4 晚。9/11 台北出發、9/12 抵達巴塞隆納；9/30 從波多返程，預計 10/1 抵台，訂票時確認抵達日期。

簡潔配色，搭配本專案原創 SVG 小兔與建築插畫。無外部字型、追蹤碼或執行期依賴。

## 使用

- `npm run dev`：在 http://localhost:5173 預覽（需 Python 3）。
- `npm run check`：檢查 JavaScript 語法（需 Node.js）。
- `npm run build`：輸出 `dist/`，可部署至任意靜態網站服務。

城市篩選、每日景點照片與放大檢視、每日展開行程、依人數計算的三種預算試算與瀏覽器本機儲存的行前清單。清單不會跨裝置同步。列印時自動展開全部 21 天行程，完成後恢復原城市篩選。

## 部署

已提供 GitHub Pages Actions workflow。儲存庫 Settings → Pages → Source 選擇 **GitHub Actions**，推送 main 後即可部署。不需要 npm install。相對資源路徑支援 `/travel-iberia/` 子目錄。

## 規劃依據

資訊查核日期：2026/11/26。交通時數與預算是自主規劃估計，並非 2027 保證班次或即時報價。

- [Renfe](https://www.renfe.com/es/en)：西班牙城際鐵路。
- [CP](https://www.cp.pt/)：里斯本–波多鐵路，實際起訖站依訂票確認。
- [ALSA](https://www.alsa.com/en/coach/seville-lisbon)：塞維亞–里斯本沒有直達火車；巴士約 6–7 小時，部分班次更久，另計兩端接駁。可選日間／夜間巴士或比較航班。本行程採日間移動，9/21 抵達後只入住、用餐與休息，不排景點。若改夜車需同步調整前晚住宿與清晨休息；葡萄牙慢 1 小時，須換算實際耗時。2027 班次待開賣核對。
- [阿爾罕布拉官方參觀提醒](https://tickets.alhambra-patronato.es/en/helpful-tips/)：提早預約、具名票券、證件與納斯里德宮時段。
- [塞維亞王宮](https://www.alcazarsevilla.org/)、[辛特拉宮殿](https://www.parquesdesintra.pt/en/)：門票與開放情形以官方公布為準。

預算支援 1–20 人，顯示每人歐元與約當台幣預算。住宿以雙人房計，每房基礎費用為原本每人分攤費用的兩倍；房間數為人數除以二向上取整，單數的最後一位按整房費用估算。涵蓋 18 晚住宿與 當地 19 天餐飲，國際機票另以可調整台幣欄位計入每人總額，不含保險、購物，另備 15% 彈性金。入境規定依旅客國籍至官方查核。


## 景點照片

景點照片儲存在 `assets/places/`，避免依賴外部圖片即時載入。每張照片保留原作者、授權與 Wikimedia Commons 來源，可在照片下方或放大視窗查看；完整清單見 [圖片授權](PHOTO_CREDITS.md)。`places.js` 為前端資料，`assets/places.json` 為可讀原始資料。

新增巴塞隆納：聖家堂、奎爾公園與高第建築。官方預約：[聖家堂](https://sagradafamilia.org/en/tickets)、[奎爾公園](https://parkguell.barcelona/en/buy-tickets/)。

台幣試算：每人總額與費用明細皆顯示約當 NT$。預設以 1 EUR = 36.20 TWD 作規劃參考，可在頁面調整匯率；不即時抓取匯率，未含換匯／刷卡手續費。[匯率參考](https://api.exchangerate.guru/eur/twd/)。

## 五城慢旅行與行前確認

刪除格拉納達，保留 21 天 18 晚：巴塞隆納 3 晚、馬德里 3 晚、塞維亞 3 晚、里斯本 5 晚、波多 4 晚。9/21 為跨境移動及休息日。將原馬德里緩衝日移為去程飛行日、里斯本自由日移為回程抵台日，9/29 保留海邊散步。格拉納達門票說明僅保留為恢復該城時的選讀。

國際機票暫抓每人 NT$35,000，假設台北出發、巴塞隆納進／波多出，僅為可編輯規劃值，不是即時票價。每人總額 = 每人當地歐元費用 × 自訂匯率 + 每人機票台幣。另顯示加計 15% 預備金的總額；不顯示整團總額。

定時門票優先：聖家堂、奎爾公園，接著塞維亞王宮、普拉多與辛特拉。高鐵約提前兩個月開始查售票，非保證固定釋票日。

入境說明以[歐盟駐台資訊](https://www.eeas.europa.eu/delegations/taiwan/travel-study_en)、[ETIAS](https://travel-europe.europa.eu/etias)、[EES](https://travel-europe.europa.eu/ees)與[臨時邊境管制](https://home-affairs.ec.europa.eu/policies/schengen/schengen-area/temporary-reintroduction-border-control_en)為參考。台灣免簽條件包含護照身分證字號，出發前再次確認 2027 要求；申根內通常無例行查驗，仍須攜帶護照。

## 旅行地圖

[五城旅行地圖](assets/travel-map.svg)：標示五城、日期、住宿晚數、火車及跨境巴士路段。線段為順序示意，不是實際道路或鐵路。國界採 [Natural Earth](https://www.naturalearthdata.com/) 公有領域資料。

住宿分配：巴塞隆納 9/12–9/14（3 晚）、馬德里 9/15–9/17（3 晚）、塞維亞 9/18–9/20（3 晚）、里斯本 9/21–9/25（5 晚）、波多 9/26–9/29（4 晚），9/30 退房返程、預計 10/1 抵台。18 晚住宿與當地 19 天餐飲依原方案比例估算。
