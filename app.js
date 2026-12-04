const cities = [
{id:'barcelona',name:'巴塞隆納',en:'BARCELONA',dates:'09.12 — 09.14',nights:3,color:'#d9ad83',symbol:'✺',stay:'Eixample／近地鐵',intro:'高第的曲線、彩色馬賽克，和地中海的第一陣風。'},
{id:'madrid',name:'馬德里',en:'MADRID',dates:'09.15 — 09.17',nights:3,color:'#f4bd4b',symbol:'☀',stay:'Las Letras／Retiro 周邊',intro:'從美術館到小酒館，慢慢進入西班牙的節奏。'},
{id:'seville',name:'塞維亞',en:'SEVILLE',dates:'09.18 — 09.20',nights:3,color:'#c7d1af',symbol:'❋',stay:'Santa Cruz／Centro',intro:'在橘樹與磁磚之間，遇見安達魯西亞。'},
{id:'lisbon',name:'里斯本',en:'LISBON',dates:'09.21 — 09.25',nights:5,color:'#bacfd7',symbol:'≈',stay:'Baixa／Chiado，優先近地鐵',intro:'電車、蛋塔和海風，給城市留多一點時間。'},
{id:'porto',name:'波多',en:'PORTO',dates:'09.26 — 09.30',nights:4,color:'#e7cb83',symbol:'♡',stay:'Bolhão／Aliados',intro:'在杜羅河畔，替這趟假期寫下最後一頁。'}];
// One entry per calendar day. Arrival and departure days are included.
const plan = [
 [
  "transit",
  "台北出發，把一天留給飛行",
  "依機票時間前往桃園機場，辦理報到與行李託運。",
  "台北飛往巴塞隆納；是否轉機與轉機等待依實際機票安排。",
  "機上或轉機途中休息，預計隔日抵達西班牙。",
  "9/11 為國際交通日，不安排西班牙景點或旅宿；假設 9/12 抵達巴塞隆納，訂票時確認當地抵達日期。"
 ],
 [
  "barcelona",
  "抵達，和地中海打個招呼",
  "抵達巴塞隆納，機場接駁至旅宿，先寄放行李。",
  "哥德區、巴塞隆納主教座堂外觀，依體力散步。",
  "早點吃晚餐，留時間休息與調整時差。",
  "宿巴塞隆納；第一天不排限時門票，保留延誤彈性。"
 ],
 [
  "barcelona",
  "聖家堂的光，奎爾公園的色彩",
  "依預約時段參觀聖家堂，留 2–3 小時欣賞彩繪玻璃。",
  "午餐與休息後前往奎爾公園，留足上山交通時間。",
  "Gràcia 街區晚餐，慢慢走回城市日常。",
  "宿巴塞隆納；兩處分別預約，建議至少間隔 3 小時；上塔為選配。"
 ],
 [
  "barcelona",
  "高第的房子，海邊的午後",
  "巴特婁之家與米拉之家，選一處入內，另一處看外觀。",
  "Passeig de Gràcia 散步與午休。",
  "巴塞隆內塔海灘走走，吃一頓海邊晚餐。",
  "宿巴塞隆納；兩座建築不必都買票，依喜好擇一。"
 ],
 [
  "madrid",
  "搭高鐵，去馬德里曬太陽",
  "Barcelona Sants 搭高鐵至 Madrid Puerta de Atocha，估約 3–3.5 小時。",
  "入住後走太陽門廣場與主廣場。",
  "Las Letras 文學區吃 tapas。",
  "宿馬德里；兩端車站與車程依班次確認，預留行李安檢時間。"
 ],
 [
  "madrid",
  "把一天交給藝術與公園",
  "普拉多美術館，挑喜歡的展區慢慢看。",
  "麗池公園散步、找一間咖啡館午休。",
  "Las Letras 文學區吃 tapas。",
  "普拉多建議預約；住宿馬德里。"
 ],
 [
  "madrid",
  "托雷多，一頁中世紀",
  "火車往返托雷多；先走老城與大教堂。",
  "午餐後慢逛猶太區，體力允許再去觀景台。",
  "回馬德里吃晚餐，整理隔天前往塞維亞的行李。",
  "托雷多當日來回；預留車站至老城接駁。"
 ],
 [
  "seville",
  "前往塞維亞，今晚聽佛朗明哥",
  "馬德里搭高鐵前往塞維亞，車程估約 2.5–3 小時，另留車站接駁與安檢時間。",
  "入住後逛聖十字區，留時間午休。",
  "預約正式劇場的佛朗明哥表演。",
  "宿塞維亞；預訂 Madrid Puerta de Atocha 至 Sevilla Santa Justa 的班次。"
 ],
 [
  "seville",
  "王宮庭院與大教堂",
  "塞維亞王宮，花園一起慢慢逛。",
  "午休後參觀大教堂與吉拉達塔。",
  "老城晚餐，點份 salmorejo 冷湯。",
  "王宮與大教堂分開預約；兩景點間保留午餐緩衝。"
 ],
 [
  "seville",
  "一整天，都是安達魯西亞",
  "早晨西班牙廣場與瑪麗亞路易莎公園。",
  "特里亞納區看陶瓷、沿河吃午餐。",
  "河畔散步，買好隔天車上點心。",
  "宿塞維亞；午後可刪減景點，避開高溫。"
 ],
 [
  "lisbon",
  "跨境移動日，抵達後好好休息",
  "塞維亞到里斯本沒有直達火車。優先選 ALSA 日間巴士，車程約 6–7 小時，部分班次更久；也可比較航班。",
  "整天保留給交通與轉乘。抵達後入住或寄放行李，安排半休息日，不排景點與限時門票。",
  "只在旅宿附近用餐，早點休息；城市觀光從隔天開始。",
  "這是全程最累的移動段。ALSA 有日間與夜間班次；本行程建議日間車，維持原住宿安排。若選夜車，需連同前晚住宿及清晨抵達後的休息安排一起調整；搭飛機也要預留機場接駁與報到。葡萄牙時間比西班牙慢 1 小時，實際車程需算入時差。2027 班次於預訂時確認。"
 ],
 [
  "lisbon",
  "從老城，走進藍色瓷磚",
  "阿爾法瑪街區散步，參觀主教座堂周邊。",
  "聖露西亞觀景台、咖啡與午休。",
  "預約小型 Fado 表演，確認餐點與最低消費。",
  "宿里斯本；電車可作體驗，擁擠時改步行或地鐵。"
 ],
 [
  "lisbon",
  "貝倫的蛋塔與海風",
  "前往貝倫，參觀熱羅尼莫斯修道院。",
  "吃蛋塔、沿河走到發現者紀念碑與貝倫塔外觀。",
  "回 Chiado 晚餐。",
  "修道院需確認開放及訂票；不預設貝倫塔可入內。"
 ],
 [
  "lisbon",
  "辛特拉，走進山上的童話",
  "火車前往辛特拉，預訂佩納宮入場與上山交通。",
  "午餐後視體力選雷加萊拉莊園或老城。",
  "回里斯本；不要再塞海角行程。",
  "辛特拉當日來回；宮殿間接駁耗時，一天最多兩處。"
 ],
 [
  "lisbon",
  "海邊或城市，選喜歡的步調",
  "天氣好搭車前往卡斯凱什，海邊散步。",
  "午餐後慢慢回里斯本，留時間逛 Baixa 與 Chiado。",
  "回里斯本吃晚餐，整理明天前往波多的行李。",
  "宿里斯本；雨天可改古本基安博物館，疲累可整天留在市區。"
 ],
 [
  "porto",
  "搭火車，往杜羅河去",
  "搭 CP Alfa Pendular／Intercidades 前往波多。",
  "估約 3–3.5 小時到 Campanhã，另留市區接駁。",
  "入住後沿 Ribeira 河畔散步。",
  "宿波多；起訖車站依車票確認。"
 ],
 [
  "porto",
  "藍瓷磚與一座城市的故事",
  "聖本篤車站看瓷磚，接著波多主教座堂。",
  "牧師塔周邊；想去萊羅書店須另約。",
  "路易一世大橋、Jardim do Morro 看夕陽。",
  "宿波多；橋上風大，日落後加件薄外套。"
 ],
 [
  "porto",
  "隔著河，乾杯一下",
  "跨河到加亞新城，預約酒窖導覽。",
  "河畔午餐、回市區逛 Bolhão 市場並買伴手禮。",
  "回市中心試試 francesinha 三明治。",
  "宿波多；不飲酒可改河畔散步。若想去杜羅河谷，可整天改一日團，需另訂。"
 ],
 [
  "porto",
  "最後一天，也要慢慢過",
  "河畔吃早餐，慢慢整理旅途的回憶。",
  "搭車至 Foz 河海交會處散步。",
  "回市區吃告別晚餐、確認明日航班。",
  "宿波多；以海邊散步為主，依天候調整，出門帶件防風外套。"
 ],
 [
  "porto",
  "帶一口袋陽光回家",
  "退房，依航班時間前往波多機場。",
  "建議國際線起飛前至少 3 小時抵達，依航空公司要求。",
  "搭機返台或轉機，在交通途中休息。",
  "9/30 從波多出發，優先選擇 10/1 抵達台灣的班次；確認轉機等待、行李是否直掛與抵達日期。"
 ],
 [
  "return",
  "回到台灣，替假期畫下句點",
  "搭機或轉機途中休息，依航班安排用餐。",
  "預計抵達桃園機場，辦理入境、領取行李。",
  "返家休息，調整時差。",
  "10/1 預留作回程交通與抵台日；實際時間依所訂航班，訂票時確認可在當日抵台。"
 ]
];
// Photos follow each day's named landmarks, including optional alternatives.
const dayPlaces = [[], ["gothic", "barcelona-cathedral"], ["sagrada", "guell", "gracia"], ["batllo", "mila", "passeig", "barceloneta"], ["sol", "plaza-mayor", "letras"], ["prado", "retiro", "letras"], ["toledo-cathedral", "toledo-jewish", "toledo-view"], ["santa-cruz"], ["alcazar", "seville-cathedral", "giralda"], ["plaza-espana", "maria-luisa", "triana"], [], ["alfama", "lisbon-cathedral", "santa-luzia"], ["jeronimos", "discoveries", "belem", "chiado"], ["pena", "regaleira"], ["cascais", "baixa", "chiado", "gulbenkian"], ["ribeira"], ["sao-bento", "porto-cathedral", "clerigos", "lello", "luis", "morro"], ["gaia", "bolhao", "douro"], ["foz"], [], []];
const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
function photoGallery(index){
 const ids=dayPlaces[index]||[];
 if(!ids.length)return '<p class="travel-day-note">這天留給移動與休息，輕輕鬆鬆就好。</p>';
 return `<div class="place-gallery" aria-label="當日景點照片">${ids.map(id=>{
  const p=places[id];if(!p)return '';
  return `<figure class="place-photo"><button type="button" class="photo-open" data-photo="${id}" aria-label="放大${escapeHTML(p.name)}照片"><img src="${p.image}" width="640" height="440" loading="lazy" decoding="async" alt="${escapeHTML(p.name)}實景照片"><span aria-hidden="true">放大照片 ＋</span></button><figcaption><strong>${escapeHTML(p.name)}</strong><span class="photo-credit">${escapeHTML(p.author)} · <a href="${escapeHTML(p.source)}" target="_blank" rel="noopener">${escapeHTML(p.license)}／來源 ↗</a></span></figcaption></figure>`;
 }).join('')}</div>`;
}
const flightChapter={id:'transit',name:'台北出發',en:'TAIPEI · FLIGHT DAY',nights:0,color:'#e7e0cf',symbol:'✈',intro:'9/11 留給國際飛行，9/12 抵達巴塞隆納。',stay:'臺灣桃園國際機場'};
const returnChapter={id:'return',name:'返抵台北',en:'TAIPEI · RETURN DAY',nights:0,color:'#e7e0cf',symbol:'✈',intro:'9/30 波多出發，10/1 預留回程交通與抵台。',stay:'臺灣桃園國際機場'};
const routeList=document.querySelector('#route-list');
routeList.innerHTML=cities.map(c=>`<a class="route-stop" href="#itinerary" data-jump="${c.id}"><span class="city-icon" style="background:${c.color}">${c.symbol}</span><span class="city-en">${c.en}</span><strong>${c.name}</strong><span>${c.dates}</span><small>${c.nights} 晚 · ${c.stay}</small></a>`).join('');
function render(city='all'){
 document.querySelectorAll('[data-city]').forEach(b=>{const on=b.dataset.city===city;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
 document.querySelector('#days').innerHTML=[flightChapter,...cities,returnChapter].filter(c=>city==='all'||c.id===city||(city==='transit'&&c.id==='return')).map(c=>`<article class="city-chapter"><div class="chapter-heading"><span class="chapter-icon" style="background:${c.color}">${c.symbol}</span><div><h3>${c.name} <span>${c.en}</span></h3><p>${c.intro}</p></div><span class="night-tag">${(c.id==='transit'||c.id==='return')?'FLIGHT DAY':c.nights+' NIGHTS'}</span></div><div class="day-list">${plan.map((d,i)=>{if(d[0]!==c.id)return '';const date=new Date(Date.UTC(2027,8,11+i));return `<details><summary>${dayPlaces[i]?.length && places[dayPlaces[i][0]]?`<img class="day-thumbnail" src="${places[dayPlaces[i][0]].image}" width="104" height="78" alt="" loading="lazy" decoding="async">`:'<span class="day-thumbnail travel-thumbnail" aria-hidden="true">☀</span>'}<span class="day-num">DAY ${String(i+1).padStart(2,'0')}<small>${date.getUTCMonth()+1}/${String(date.getUTCDate()).padStart(2,'0')}</small></span><span class="day-title">${d[1]}<small>${d[2]}</small></span><span class="expand" aria-hidden="true">＋</span></summary><div class="day-detail">${photoGallery(i)}<div><b>上午</b><p>${d[2]}</p></div><div><b>午後</b><p>${d[3]}</p></div><div><b>晚上</b><p>${d[4]}</p></div><p class="day-tip">小提醒 · ${d[5]}</p><a class="map-link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.en+' '+c.stay.split('／')[0])}">${(c.id==='transit'||c.id==='return')?'查看出發機場地圖':'查看城市與住宿區地圖'} ↗</a></div></details>`}).join('')}</div></article>`).join('');
}
document.querySelectorAll('[data-city]').forEach(b=>b.addEventListener('click',()=>render(b.dataset.city)));
document.querySelectorAll('[data-jump]').forEach(a=>a.addEventListener('click',()=>render(a.dataset.jump)));
render();
const budgets={simple:[[750,1100],[420,630],[260,440],[210,330]],comfort:[[1300,2000],[630,840],[310,540],[270,420]],treat:[[2400,3500],[840,1260],[410,710],[350,570]]};
function money(n){return n.toLocaleString('en-US');}
function budget(){
 const input=document.querySelector('#travelers');
 const airfareInput=document.querySelector('#airfare');
 const airfare=Number(airfareInput.value);
 const airfareValid=airfareInput.value.trim()!==''&&Number.isFinite(airfare)&&airfare>=0&&airfare<=1000000;
 airfareInput.setCustomValidity(airfareValid?'':'請輸入 0 至 1,000,000 的每人機票預算');
 document.querySelector('#airfare-error').textContent=airfareValid?'':'請輸入有效的每人機票預算（可填 0）。';
 const n=Number(input.value);
 const rateInput=document.querySelector('#exchange-rate');
 const rate=Number(rateInput.value);
 const rateValid=Number.isFinite(rate)&&rate>=0.01&&rate<=1000;
 rateInput.setCustomValidity(rateValid?'':'請輸入 0.01 至 1,000 的匯率');
 document.querySelector('#exchange-error').textContent=rateValid?'':'請輸入 0.01 至 1,000 的有效匯率。';
 const twd=(lo,hi)=>rateValid?`約 NT$${money(Math.round(lo*rate))}–${money(Math.round(hi*rate))}`:'台幣換算需有效匯率';
 const valid=Number.isInteger(n)&&n>=1&&n<=20;
 input.setCustomValidity(valid?'':'請輸入 1 至 20 位旅客');
 document.querySelector('#people-error').textContent=valid?'':'請輸入 1 至 20 的整數人數。';
 if(!valid){['total-twd','trip-total-twd','trip-reserve-twd'].forEach(id=>document.getElementById(id).textContent='');document.querySelector('#total').textContent='—';document.querySelector('#budget-items').innerHTML='';document.querySelector('#room-note').textContent='';return;}
 const amounts=budgets[document.querySelector('#budget-style').value].map((v,i)=>v.map(x=>x*(i===0?18/20:i===1?19/21:1))); // 18 hotel nights, 19 local calendar days
 const rooms=Math.ceil(n/2);
 const group=amounts.map((v,i)=>v.map(x=>i===0?x*2*rooms:x*n));
 const lower=group.reduce((sum,v)=>sum+v[0],0),upper=group.reduce((sum,v)=>sum+v[1],0);
 const range=(lo,hi)=>`€${money(Math.round(lo))}–${money(Math.round(hi))}`;
 document.querySelector('#total').textContent=range(lower/n,upper/n);
 document.querySelector('#total-twd').textContent='每人當地費用 '+twd(lower/n,upper/n);
 const tripLow=lower/n*rate+airfare,tripHigh=upper/n*rate+airfare;
 document.querySelector('#trip-total-twd').textContent=rateValid&&airfareValid?`約 NT$${money(Math.round(tripLow))}–${money(Math.round(tripHigh))}`:'請確認匯率與機票預算';
 document.querySelector('#trip-reserve-twd').textContent=rateValid&&airfareValid?`另留 15% 預備金後：約 NT$${money(Math.round(tripLow*1.15))}–${money(Math.round(tripHigh*1.15))}`:'';
 document.querySelector('#room-note').textContent=`${n} 人 · ${rooms} 間雙人房 × 18 晚${n%2?'（含 1 間單人入住，按整房估算）':''}`;
 document.querySelector('#budget-items').innerHTML=group.map((v,i)=>`<div><span>${['住宿 · 每人分攤 18 晚','餐飲 · 每人當地 19 天','交通 · 每人','門票與體驗 · 每人'][i]}</span><span class="cost-values"><b>${range(v[0]/n,v[1]/n)}</b><small>${twd(v[0]/n,v[1]/n)}</small></span></div>`).join('');
}
document.querySelector('#budget-style').addEventListener('change',budget);document.querySelector('#travelers').addEventListener('input',budget);document.querySelector('#exchange-rate').addEventListener('input',budget);document.querySelector('#airfare').addEventListener('input',budget);budget();
const tasks=['確認巴塞隆納進、波多出的多點進出機票','確認護照效期與申根免簽條件，出發前查 ETIAS／EES 最新規定','預訂 18 晚旅宿，優先可取消方案','預約聖家堂、奎爾公園、塞維亞王宮、普拉多與辛特拉門票','確認跨城火車與塞維亞－里斯本巴士班次','準備旅遊保險、網路、轉接頭與好走的鞋'];
let checked=[];try{const saved=JSON.parse(localStorage.getItem('iberia-checklist-v5')||'[]');if(Array.isArray(saved))checked=saved.filter(v=>Number.isInteger(v)&&v>=0&&v<tasks.length);}catch{}
document.querySelector('#checklist').innerHTML=tasks.map((t,i)=>`<label class="check"><input type="checkbox" value="${i}" ${checked.includes(i)?'checked':''}><span>${t}</span></label>`).join('');
function progress(){document.querySelector('#check-progress').textContent=`已準備 ${document.querySelectorAll('#checklist input:checked').length} / ${tasks.length} 項`;}
document.querySelector('#checklist').addEventListener('change',()=>{try{localStorage.setItem('iberia-checklist-v5',JSON.stringify([...document.querySelectorAll('#checklist input:checked')].map(i=>Number(i.value))));}catch{}progress();});progress();

let beforePrintCity='all';
window.addEventListener('beforeprint',()=>{beforePrintCity=document.querySelector('[data-city].active')?.dataset.city||'all';render('all');document.querySelectorAll('details').forEach(d=>d.open=true);});
window.addEventListener('afterprint',()=>render(beforePrintCity));

const photoDialog=document.querySelector('#photo-dialog');
document.querySelector('#days').addEventListener('click',event=>{
 const trigger=event.target.closest('[data-photo]');if(!trigger)return;
 const p=places[trigger.dataset.photo];if(!p)return;
 document.querySelector('#photo-large').src=p.image;
 document.querySelector('#photo-large').alt=p.name+'實景照片';
 document.querySelector('#photo-name').textContent=p.name;
 document.querySelector('#photo-author').textContent=p.author;
 const source=document.querySelector('#photo-source');source.href=p.source;source.textContent=p.license+' · 圖片來源';
 const license=document.querySelector('#photo-license');license.href=p.licenseUrl||p.source;license.textContent='授權條款 ↗';
 document.querySelector('#photo-map').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.title);
 photoDialog.showModal();
});
document.querySelector('#photo-close').addEventListener('click',()=>photoDialog.close());
photoDialog.addEventListener('click',e=>{if(e.target===photoDialog)photoDialog.close();});
