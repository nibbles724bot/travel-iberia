const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
function placeMapUrl(place){
 return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(place.title||place.name);
}
function optimizedPhoto(p,size=640){return 'assets/places-optimized/'+p.image.split('/').pop().replace(/\.[^.]+$/, '')+'-'+size+'.webp';}
function photoGallery(index){
 if(['transit','return'].includes(plan[index][0]))return '';
 const ids=dayPlaces[index]||[];
 if(!ids.length)return '';
 return `<div class="place-gallery" aria-label="當日景點照片">${ids.map(id=>{
  const p=places[id];if(!p)return '';
  return `<figure class="place-photo"><button type="button" class="photo-open" data-photo="${id}" aria-label="放大${escapeHTML(p.name)}照片"><img src="${optimizedPhoto(p)}" srcset="${optimizedPhoto(p,320)} 320w, ${optimizedPhoto(p,640)} 640w, ${optimizedPhoto(p,960)} 960w" sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 340px" width="640" height="440" loading="lazy" decoding="async" alt="${escapeHTML(p.name)}實景照片"><span aria-hidden="true">放大照片 ＋</span></button><figcaption><strong>${escapeHTML(p.name)}</strong><a class="place-map-link map-icon-link" href="${placeMapUrl(p)}" target="_blank" rel="noopener" aria-label="在 Google Maps 查看${escapeHTML(p.name)}" title="Google Maps · 位置與導航"><span class="map-pin-icon" aria-hidden="true"></span></a>${placeNotes[id]?`<span class="place-note">${escapeHTML(placeNotes[id])}</span>`:''}<span class="photo-credit">${escapeHTML(p.author)} · <a href="${escapeHTML(p.source)}" target="_blank" rel="noopener">${escapeHTML(p.license)}／來源 ↗</a></span></figcaption></figure>`;
 }).join('')}</div>`;
}
function dayPractical(index){
 if(['transit','return'].includes(plan[index][0]))return '';
 const date=new Date(Date.UTC(2027,8,11+index));
 const visitDate=`2027/${date.getUTCMonth()+1}/${date.getUTCDate()}`;
 const effort=dayEffort[index];
 const reservations=bookingDays[index].map(id=>{const [name,url,duration,closed,note,must]=bookingCatalog[id];return `<div class="booking-row">${must?`<span class="must-badge">${escapeHTML(must)}</span>`:''}<a href="${url}" target="_blank" rel="noopener">${escapeHTML(name)} · 官方連結 ↗</a> <a class="place-map-link map-icon-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name+' '+(cities.find(c=>c.id===plan[index][0])?.en||''))}" target="_blank" rel="noopener" aria-label="在 Google Maps 查看位置與導航（另開視窗）" title="Google Maps · 位置與導航"><span class="map-pin-icon" aria-hidden="true"></span></a><p>建議預約入場：${visitDate} · 尚未預約 · 停留 ${duration}</p><p>休館／開放：${escapeHTML(closed)}</p><p>${escapeHTML(note)}</p></div>`;}).join('');
 return `<div class="effort-note"><strong>步行約 ${effort[0]} 公里 · 體力 ${effort[2]}</strong><span>${effort[1]}。為規劃估計，依住宿位置、接駁與參觀範圍調整。</span></div>${reservations?`<section class="day-bookings" aria-label="預約與開放提醒"><h4>預約與停留時間</h4>${reservations}</section>`:''}`;
}
function lodgingNote(index){
 const city=plan[index][0];
 if(city==='transit')return '';
 if(city==='return')return '';
 const info=cities.find(c=>c.id===city),guide=lodgingGuide[city];if(!info||!guide)return '';
 const night=plan.slice(0,index+1).filter(d=>d[0]===city).length;
 if(night>info.nights)return '<div class="stay-note stay-away"><b>今晚住哪</b><p>今天退房前往機場，不需住宿。</p></div>';
 const count=`第 ${night} 晚／共 ${info.nights} 晚`;
 if(night>1)return `<div class="stay-note stay-again"><b>今晚住哪</b><p><strong>續住 ${escapeHTML(guide.area)}</strong><span>${count}${night===info.nights?' · 明天退房，今晚先整理行李':''}</span></p></div>`;
 return `<div class="stay-note"><b>今晚住哪 · 推薦住宿區</b><p><strong>${escapeHTML(guide.area)}</strong><span>${count}</span></p><p>${escapeHTML(guide.why)}</p>${guide.hotels?`<ul class="stay-hotels" aria-label="候選飯店">${guide.hotels.map(h=>`<li><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.query)}" target="_blank" rel="noopener">${escapeHTML(h.name)} ↗</a><span>${escapeHTML(h.note)}</span></li>`).join('')}</ul>`:''}<p class="stay-alt">${escapeHTML(guide.alt)}</p></div>`;
}
function portoTransport(story){
 const route=(line,stops)=>`<ol class="metro-route ${line}" aria-label="${line==='metro-e'?'E 線機場路線':'D 線老城路線'}">${stops.map(stop=>`<li><span class="metro-dot" aria-hidden="true"></span><strong>${stop[0]}</strong><small>${stop[1]}</small></li>`).join('')}</ol>`;
 return `<details class="city-story porto-transport"><summary><span class="story-title">波多怎麼走<small>機場搭 E 線，老城靠步行；帶行李與上坡時保留叫車彈性。</small></span><span class="expand" aria-hidden="true">＋</span></summary><div class="transport-visual"><section class="transport-arrival"><div class="transport-label">01 · 9/12 抵達</div><h4>機場 → 旅宿，先選目的地</h4><div class="line-key"><span class="line-badge metro-e">E</span><strong>機場線</strong><span>到 Bolhão 約 30–40 分鐘</span></div>${route('metro-e',[['Aeroporto','波多機場 OPO'],['Trindade','可轉 D 線'],['Bolhão','住這區免換車']])}<div class="line-key"><span class="line-badge metro-d">D</span><strong>住 São Bento？在 Trindade 轉車</strong></div>${route('metro-d',[['Trindade','E／D 線轉乘'],['São Bento','聖本篤 · 老城'],['Jardim do Morro','跨橋到加亞']])}<p class="diagram-note">僅標示本行程重點站，省略中間車站；非完整路網或地理比例圖。</p><div class="transport-facts"><span><b>一人一卡</b>Andante 搭車前感應</span><span><b>兩人＋大行李</b>可比較 Uber／Bolt</span><span><b>深夜抵達</b>先確認班次或接送</span></div></section><div class="transport-pair"><section><div class="transport-label">02 · 市區步行</div><h4>高處出發，往河邊走</h4><div class="walking-flow"><span>老城高處</span><b aria-hidden="true">↓</b><span>街巷與景點</span><b aria-hidden="true">↓</b><span>Ribeira 河畔</span></div><p>聖本篤、主教座堂、牧師塔與河畔以步行串接；回程上坡可搭車。</p><p class="footing-note"><strong>石板路＋陡坡＋階梯</strong><br>穿防滑鞋；雨天放慢，拖大行李直接叫車到旅宿。</p></section><section><div class="transport-label">03 · 9/15 離開</div><h4>往里斯本，認準 Campanhã</h4><div class="departure-flow"><span>市區旅宿</span><b aria-hidden="true">↓ 地鐵／區間車</b><strong>Porto Campanhã</strong><b aria-hidden="true">↓ AP／IC 長途火車</b><span>里斯本</span></div><p>長途車從 Campanhã 出發，別把 São Bento 當成上車站。</p><p>復古 1 號電車沿河到 Passeio Alegre，屬有空再搭的選配。</p></section></div><details class="transport-reference"><summary>票價、班次與完整交通備註<span class="expand" aria-hidden="true">＋</span></summary><p class="diagram-note">以下為既有規劃參考，2027 票價、營運與班次須於搭乘前確認。</p>${story.parts.map(part=>`<section><h5>${escapeHTML(part.when)} · ${escapeHTML(part.title)}</h5><p>${escapeHTML(part.text)}</p></section>`).join('')}</details></div></details>`;
}
function cityStory(id,dayIndex=null){
 const storyDay=story=>story.day??(id==='madrid'?14:id==='seville'?10:id==='lisbon'?(['Fado 法朵之夜','貝倫半日 · 修道院、蛋塔與河岸'].includes(story.title)?5:4):id!=='porto'?null:story.title==='波多怎麼走'?1:['一日散步路線','藍白花磚散步'].includes(story.title)?2:null);
 let stories=[].concat(cityStories[id]||[]).filter(story=>storyDay(story)===dayIndex);
 if(id==='porto'&&dayIndex===2){
  const route=stories.find(story=>story.title==='一日散步路線'),tiles=stories.find(story=>story.title==='藍白花磚散步');
  stories=[{...route,title:"老城散步與花磚重點"}];
 }
 return (id==='porto'&&dayIndex===2?document.getElementById('porto-day3-overview').innerHTML:id==='lisbon'&&dayIndex===5?document.getElementById('lisbon-area-overview').innerHTML:id==='seville'&&dayIndex===10?document.getElementById('seville-walking-overview').innerHTML:'')+stories.map(story=>id==='porto'&&story.title==='波多怎麼走'?portoTransport(story):`<details class="city-story"><summary><span class="story-title">${escapeHTML(story.title)}<small>${escapeHTML(story.lead)}</small></span><span class="expand" aria-hidden="true">＋</span></summary><ol>${story.parts.map(part=>{
  const p=places[part.photo];
  return `<li>${p?`<button type="button" class="photo-open" data-photo="${part.photo}" aria-label="放大${escapeHTML(p.name)}照片"><img src="${optimizedPhoto(p)}" srcset="${optimizedPhoto(p,320)} 320w, ${optimizedPhoto(p,640)} 640w, ${optimizedPhoto(p,960)} 960w" sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 340px" width="640" height="440" loading="lazy" decoding="async" alt="${escapeHTML(p.name)}實景照片"></button>`:''}<div><span class="story-when">${escapeHTML(part.when)}</span><h4>${escapeHTML(part.title)}</h4><p>${escapeHTML(part.text)}</p>${part.visit?`<span class="story-visit">${escapeHTML(part.visit)}</span>`:''}${part.source?`<a class="story-source" href="${escapeHTML(part.source)}" target="_blank" rel="noopener">官方資訊 ↗</a>`:''}${part.map||p?`<a class="story-map map-icon-link" href="${escapeHTML(part.map||placeMapUrl(p))}" target="_blank" rel="noopener" aria-label="在 Google Maps 查看位置與導航（另開視窗）" title="Google Maps · 位置與導航"><span class="map-pin-icon" aria-hidden="true"></span></a>`:''}</div></li>`;
 }).join('')}</ol></details>`).join('');
}
const flightChapter={id:'transit',name:'台北出發',en:'TAIPEI · FLIGHT DAY',nights:0,color:'#e7e0cf',symbol:'✈',intro:'9/11 留給國際飛行，9/12 抵達波多。',stay:'臺灣桃園國際機場'};
const returnChapter={id:'return',name:'返抵台北',en:'TAIPEI · RETURN DAY',nights:0,color:'#e7e0cf',symbol:'✈',intro:'9/30 巴塞隆納出發，10/1 預留回程交通與抵台。',stay:'臺灣桃園國際機場'};
const routeList=document.querySelector('#route-list');
// September climate averages (°C, high/low), rounded: IPMA 1991–2020 normals (Portugal; Faro for Algarve), AEMET 1981–2010 normals (Spain).
const septemberTemps={porto:[24,15],lisbon:[27,17],algarve:[26,18],seville:[32,18],granada:[29,13],madrid:[26,15],barcelona:[26,17]};
routeList.innerHTML=cities.map(c=>{const [hi,lo]=septemberTemps[c.id]||[];return `<a class="route-stop" href="#itinerary" data-jump="${c.id}"><span class="city-icon" style="background:${c.color}">${c.symbol}${c.car?`<i class="car-badge" title="這站可以租車自駕"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="3" y="11" width="18" height="6" rx="2" fill="currentColor"/><circle cx="7.5" cy="17.5" r="2" fill="#fff" stroke="currentColor" stroke-width="2"/><circle cx="16.5" cy="17.5" r="2" fill="#fff" stroke="currentColor" stroke-width="2"/></svg><span class="sr-only">這站可以租車自駕</span></i>`:''}</span><span class="city-en">${c.en}</span><strong>${c.name}</strong><span>${c.dates}</span>${hi?`<em class="stop-temp${hi>=30?' hot':''}" title="九月平均日高溫／日低溫"><b>${hi}°</b> / ${lo}°</em>`:''}<small>${c.nights} 晚 · ${c.stay}</small></a>`;}).join('');
function render(city='all'){
 document.querySelectorAll('[data-city]').forEach(b=>{const on=b.dataset.city===city;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
 document.querySelector('#days').innerHTML=[flightChapter,...cities,returnChapter].filter(c=>city==='all'||c.id===city||(city==='transit'&&c.id==='return')).map(c=>`<article class="city-chapter" style="--city:${c.color}"><div class="chapter-heading"><span class="chapter-icon" style="background:${c.color}">${c.symbol}</span><div><h3>${c.name} <span>${c.en}</span></h3><p>${c.intro}</p></div><span class="night-tag">${(c.id==='transit'||c.id==='return')?'FLIGHT DAY':c.nights+' NIGHTS'}</span></div>${c.caution?`<p class="chapter-caution" role="note"><strong>小心扒手</strong>${escapeHTML(c.caution)}</p>`:''}${cityStory(c.id)}${document.getElementById('city-note-'+c.id)?.innerHTML||''}<div class="day-list">${plan.map((d,i)=>{if(d[0]!==c.id)return '';const date=new Date(Date.UTC(2027,8,11+i));if(c.id==='transit'||c.id==='return')return `<div class="return-day" id="day-${String(i+1).padStart(2,'0')}"><span class="day-num">DAY ${String(i+1).padStart(2,'0')}<small>${date.getUTCMonth()+1}/${String(date.getUTCDate()).padStart(2,'0')}</small></span><span class="day-title">${escapeHTML(d[1])}</span></div>`;return `<details data-day="${i}" id="day-${String(i+1).padStart(2,'0')}"><summary>${dayPlaces[i]?.length && places[dayPlaces[i][0]]?`<img class="day-thumbnail" src="${optimizedPhoto(places[dayPlaces[i][0]],'thumb')}" width="104" height="78" alt="" loading="lazy" decoding="async">`:'<span class="day-thumbnail travel-thumbnail" aria-hidden="true">☀</span>'}<span class="day-num">DAY ${String(i+1).padStart(2,'0')}<small>${date.getUTCMonth()+1}/${String(date.getUTCDate()).padStart(2,'0')}</small></span><span class="day-title">${d[1]}<small>${d[2]}</small></span><span class="expand" aria-hidden="true">＋</span></summary><div class="day-detail">${lodgingNote(i)}${[1,2,4,5,10,13,14].includes(i)?`<section class="day-city-stories" aria-label="${i===1?'9月12日波多交通指南':i===4?'9月15日里斯本市區與城市卡':i===13?'9月24日麗池公園選配':i===14?'9月25日馬德里市中心':i===10?'9月21日塞維亞文化選配':i===5?'9月16日法朵之夜':'9月13日散步路線與花磚景點'}"><h4>${i===1?'抵達波多 · 交通指南':i===4?'里斯本初印象 · 交通卡、巷弄與餐飲':i===13?'普拉多後 · 麗池公園選配':i===14?'馬德里市中心散步':i===10?'塞維亞文化 · 佛朗明哥與鬥牛場選配':i===5?'里斯本散步與法朵之夜':'今天怎麼逛 · 路線與景點筆記'}</h4>${cityStory(c.id,i)}</section>`:''}${photoGallery(i)}${dayPractical(i)}<div><b>上午</b><p>${d[2]}</p></div><div><b>午後</b><p>${d[3]}</p></div><div><b>晚上</b><p>${d[4]}</p></div>${d[5]?`<p class="day-tip">小提醒 · ${d[5]}</p>`:''}<button type="button" class="day-share" data-share="day-${String(i+1).padStart(2,'0')}">🔗 複製這天的連結</button></div></details>`}).join('')}</div></article>`).join('');
}
document.querySelectorAll('[data-city]').forEach(b=>b.addEventListener('click',()=>render(b.dataset.city)));
document.querySelectorAll('[data-jump]').forEach(a=>a.addEventListener('click',()=>render(a.dataset.jump)));
render();
function money(n){return n.toLocaleString('en-US');}
function budget(){
 const peopleInput=document.querySelector('#travelers'),rateInput=document.querySelector('#exchange-rate'),airfareInput=document.querySelector('#airfare'),regionalInput=document.querySelector('#regional-flight'),douroInput=document.querySelector('#douro-tour'),benagilInput=document.querySelector('#benagil-tour');
 const n=Number(peopleInput.value),rate=Number(rateInput.value),airfare=Number(airfareInput.value),regional=Number(regionalInput.value),douro=Number(douroInput.value),benagil=Number(benagilInput.value);
 const peopleValid=Number.isInteger(n)&&n>=1&&n<=20;
 const rateValid=rateInput.value.trim()!==''&&Number.isFinite(rate)&&rate>=.01&&rate<=1000;
 const airValid=airfareInput.value.trim()!==''&&Number.isFinite(airfare)&&airfare>=0&&airfare<=1000000;
 const extrasValid=[regionalInput,douroInput,benagilInput].every(el=>el.value.trim()!==''&&Number.isFinite(Number(el.value))&&Number(el.value)>=0&&Number(el.value)<=10000);
 peopleInput.setCustomValidity(peopleValid?'':'請輸入 1–20 人');rateInput.setCustomValidity(rateValid?'':'請輸入有效匯率');airfareInput.setCustomValidity(airValid?'':'請輸入有效機票預算');
 [regionalInput,douroInput,benagilInput].forEach(el=>el.setCustomValidity(el.value.trim()!==''&&Number.isFinite(Number(el.value))&&Number(el.value)>=0&&Number(el.value)<=10000?'':'請輸入 0–10,000 歐元'));
 document.querySelector('#people-error').textContent=peopleValid?'':'請輸入 1–20 的整數人數。';document.querySelector('#exchange-error').textContent=rateValid?'':'請輸入 0.01–1,000 的有效匯率。';document.querySelector('#airfare-error').textContent=airValid?'':'請輸入有效的每人國際機票預算。';document.querySelector('#extras-error').textContent=extrasValid?'':'跨境巴士、杜羅行程與貝納吉爾船遊請輸入 0–10,000 歐元。';
 if(!peopleValid||!extrasValid){['total','total-twd','trip-total-twd','trip-reserve-twd','room-note'].forEach(id=>document.getElementById(id).textContent='—');['budget-items','lodging-breakdown','transport-breakdown'].forEach(id=>document.getElementById(id).innerHTML='');return;}
 const mode=['simple','comfort','treat'].indexOf(document.querySelector('#budget-style').value),rooms=Math.ceil(n/2);
 const range=(lo,hi)=>Math.round(lo)===Math.round(hi)?`€${money(Math.round(lo))}`:`€${money(Math.round(lo))}–${money(Math.round(hi))}`;
 const twd=(lo,hi)=>!rateValid?'請輸入有效匯率':Math.round(lo*rate)===Math.round(hi*rate)?`約 NT$${money(Math.round(lo*rate))}`:`約 NT$${money(Math.round(lo*rate))}–${money(Math.round(hi*rate))}`;
 let hotelLow=0,hotelHigh=0;
 document.querySelector('#lodging-breakdown').innerHTML=`<table><caption>每城房價 × 晚數 × 房間數，再除以人數</caption><thead><tr><th>城市／晚數</th><th>每房每晚</th><th>每人住宿小計</th></tr></thead><tbody>${cities.map(city=>{const [lo,hi]=hotelRates[city.id][mode],low=lo*city.nights*rooms/n,high=hi*city.nights*rooms/n;hotelLow+=low;hotelHigh+=high;return `<tr><td>${city.name} · ${city.nights} 晚</td><td>${range(lo,hi)}</td><td>${range(low,high)}</td></tr>`;}).join('')}</tbody></table>`;
 let transportLow=0,transportHigh=0;
 document.querySelector('#transport-breakdown').innerHTML=`<table><caption>每人交通估算；塞維亞直達格拉納達，不計科爾多瓦寄物。杜羅往返車資不重複計入。包車若替代巴士，先扣除原接駁與跨境巴士費。</caption><thead><tr><th>路段／項目</th><th>每人費用</th></tr></thead><tbody>${transportCosts.map(([name,type,lo,hi])=>{transportLow+=lo;transportHigh+=hi;return `<tr><td>${name}<small>${type}</small></td><td>${range(lo,hi)}</td></tr>`;}).join('')}<tr><td>法魯→塞維亞跨境巴士<small>規劃值，依實際巴士票價調整</small></td><td>€${money(regional)}</td></tr></tbody></table>`;
 transportLow+=regional;transportHigh+=regional;
 const meals=[[20,30],[30,40],[40,60]][mode],tickets=[[230,330],[270,380],[340,480]][mode];
 const costs=[[hotelLow,hotelHigh],[meals[0]*19,meals[1]*19],[transportLow,transportHigh],tickets,[douro,douro],[benagil,benagil]];
 const lo=costs.reduce((s,v)=>s+v[0],0),hi=costs.reduce((s,v)=>s+v[1],0);
 document.querySelector('#total').textContent=range(lo,hi);document.querySelector('#total-twd').textContent='每人當地費用 '+twd(lo,hi);
 document.querySelector('#room-note').textContent=`${n} 人 · ${rooms} 間房 · 合計 18 晚旅宿${n%2?'（最後一位按整房計）':''}`;
 document.querySelector('#budget-items').innerHTML=costs.map((v,i)=>`<div><span>${['住宿 · 各城合計 18 晚','餐飲 · 當地 19 天','交通 · 含跨境巴士與各段接駁','景點門票與市區體驗','杜羅河谷正式一日遊（含往返車）','貝納吉爾船遊（接駁另列）'][i]}</span><span class="cost-values"><b>${range(...v)}</b><small>${twd(...v)}</small></span></div>`).join('');
 const low=lo*rate+airfare,high=hi*rate+airfare;
 document.querySelector('#trip-total-twd').textContent=rateValid&&airValid?`約 NT$${money(Math.round(low))}–${money(Math.round(high))}`:'請確認匯率與國際機票預算';
 document.querySelector('#trip-reserve-twd').textContent=rateValid&&airValid?`加計 15% 預備金：約 NT$${money(Math.round(low*1.15))}–${money(Math.round(high*1.15))}`:'';
}
['budget-style','travelers','exchange-rate','airfare','regional-flight','douro-tour','benagil-tour'].forEach(id=>document.getElementById(id).addEventListener(id==='budget-style'?'change':'input',budget));budget();
const tasks=['確認波多進、巴塞隆納出的機票及 9/12／10/1 抵達日','確認護照效期與申根免簽條件，出發前查 ETIAS／EES 最新規定','預訂 18 晚可免費取消旅宿，核對取消期限與時區','先訂阿爾罕布拉宮，再約聖家堂、奎爾公園、皇宮與其他門票','確認各段直達火車、阿爾加維跨境巴士或包車、杜羅一日遊及貝納吉爾船班','準備旅遊保險、網路、轉接頭與好走的鞋','準備可拉鍊的斜背包或隱藏腰包（護照正本貼身帶），手機存護照照片並留影本，巴塞隆納留意扒手','訂聖家堂含真人導覽的票，行前下載官方 App 的中文語音導覽並帶耳機'];
let checked=[];try{const saved=JSON.parse(localStorage.getItem('iberia-checklist-v8')||'[]');if(Array.isArray(saved))checked=saved.filter(v=>Number.isInteger(v)&&v>=0&&v<tasks.length);}catch{}
document.querySelector('#checklist').innerHTML=tasks.map((t,i)=>`<label class="check"><input type="checkbox" value="${i}" ${checked.includes(i)?'checked':''}><span>${t}</span></label>`).join('');
function progress(){document.querySelector('#check-progress').textContent=`已準備 ${document.querySelectorAll('#checklist input:checked').length} / ${tasks.length} 項`;}
document.querySelector('#checklist').addEventListener('change',()=>{try{localStorage.setItem('iberia-checklist-v8',JSON.stringify([...document.querySelectorAll('#checklist input:checked')].map(i=>Number(i.value))));}catch{}progress();});progress();


const photoDialog=document.querySelector('#photo-dialog');
document.querySelector('#days').addEventListener('click',event=>{
 const trigger=event.target.closest('[data-photo]');if(!trigger)return;
 const p=places[trigger.dataset.photo];if(!p)return;
 document.querySelector('#photo-large').src=optimizedPhoto(p,960);
 document.querySelector('#photo-large').alt=p.name+'實景照片';
 document.querySelector('#photo-name').textContent=p.name;
 document.querySelector('#photo-note').textContent=placeNotes[trigger.dataset.photo]||'';
 document.querySelector('#photo-author').textContent=p.author;
 const source=document.querySelector('#photo-source');source.href=p.source;source.textContent=p.license+' · 圖片來源';
 const license=document.querySelector('#photo-license');license.href=p.licenseUrl||p.source;license.textContent='授權條款 ↗';
 document.querySelector('#photo-map').href=placeMapUrl(p);
 photoDialog.showModal();
});
document.querySelector('#photo-close').addEventListener('click',()=>photoDialog.close());
photoDialog.addEventListener('click',e=>{if(e.target===photoDialog)photoDialog.close();});

// Phone sub-tabs on the prepare page (desktop shows every part).
function setPrep(name){
 document.body.dataset.prep=name;
 document.querySelectorAll('[data-prep]').forEach(b=>{if(b.tagName!=='BUTTON')return;const on=b.dataset.prep===name;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
}
document.querySelectorAll('.prep-tabs button').forEach(b=>b.addEventListener('click',()=>setPrep(b.dataset.prep)));
document.querySelectorAll('a[href="#booking-guide"]').forEach(a=>a.addEventListener('click',()=>{if(location.hash==='#booking-guide')setPrep('booking');}));
const pageTitles={flights:'機票比較',home:'小兔的旅行手帳',route:'旅行路線',itinerary:'每日行程',comparison:'行程比較',budget:'旅行預算',prepare:'行前準備'};

// App-style pages: each nav button shows only its own page.
const pages=[...document.querySelectorAll('[data-page]')];
const pageNames=new Set(pages.map(p=>p.dataset.page));
const navLinks=[...document.querySelectorAll('.mainnav a,.tabbar a')];
function showPage(){
 const id=decodeURIComponent(location.hash.slice(1));
 let page='home',target=null;
 if(pageNames.has(id))page=id;
 else if(id){target=document.getElementById(id);const host=target?.closest('[data-page]');if(host)page=host.dataset.page;else target=null;}
 pages.forEach(p=>p.classList.toggle('page-off',p.dataset.page!==page));
 document.body.dataset.view=page;
 document.querySelector('#page-title').textContent=pageTitles[page]||'';
 if(page==='prepare')setPrep(target?.closest('#booking-guide')?'booking':target?.closest('.entry-section')?'entry':target?.closest('.sources')?'links':'list');
 navLinks.forEach(a=>{const on=a.getAttribute('href')==='#'+(a.dataset.tab&&{comparison:'home',flights:'budget'}[page]||page);a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');});
 if(target)requestAnimationFrame(()=>target.scrollIntoView({behavior:'instant'}));else scrollTo({top:0,behavior:'instant'});
}
addEventListener('hashchange',showPage);showPage();
// The browser's own jump to #section lands under the app bar; undo it once loaded.
addEventListener('load',()=>{if(pageNames.has(location.hash.slice(1)))requestAnimationFrame(()=>scrollTo({top:0,behavior:'instant'}));});

// Tapping the tab you are already on scrolls back to the top, like a native app.
document.querySelectorAll('.tabbar a').forEach(a=>a.addEventListener('click',e=>{if(a.classList.contains('on')&&a.hash===location.hash){e.preventDefault();scrollTo({top:0,behavior:'smooth'});}}));
document.querySelectorAll('[data-city]').forEach(b=>b.addEventListener('click',()=>{
 const list=document.querySelector('#days');if(list.getBoundingClientRect().top<0)list.scrollIntoView({behavior:'instant'});
}));

// Home: countdown before the trip, today's plan during it, and the next unfinished task.
function centreChip(){
 const b=document.querySelector('.filters .active'),bar=b?.parentElement;if(!bar||!bar.clientWidth)return;
 bar.scrollLeft+=b.getBoundingClientRect().left-bar.getBoundingClientRect().left-(bar.clientWidth-b.offsetWidth)/2;
}
document.querySelectorAll('[data-city]').forEach(b=>b.addEventListener('click',centreChip));
addEventListener('hashchange',()=>requestAnimationFrame(centreChip));
function openOnItinerary(city,selector){
 if(location.hash!=='#itinerary')location.hash='#itinerary';
 render(city);
 setTimeout(()=>{centreChip();const el=document.querySelector(selector);if(el){el.open=true;el.scrollIntoView({behavior:'instant'});}},60);
}
document.querySelectorAll('[data-open-story]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openOnItinerary(a.dataset.openStory,'.city-story');}));
function homeBoard(){
 const now=new Date(),day=Math.round((Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())-Date.UTC(2027,8,11))/864e5);
 const card=document.querySelector('#count-card');
 if(day<0)card.innerHTML=`<p>距離出發還有</p><strong>${-day}<small>天</small></strong><p>2027/9/11 出發，10/1 回家</p>`;
 else if(day<plan.length){card.innerHTML=`<p>今天是旅行第 ${day+1} 天</p><strong class="today">${escapeHTML(plan[day][1])}</strong><button type="button">看今天的行程</button>`;card.querySelector('button').addEventListener('click',()=>openOnItinerary('all',`[data-day="${day}"]`));}
 else card.innerHTML='<p>旅行結束了</p><strong class="today">歡迎回家</strong><p>每一天的照片和行程都還在這裡。</p>';
 const boxes=[...document.querySelectorAll('#checklist input')],done=boxes.filter(b=>b.checked).length,next=boxes.find(b=>!b.checked),pct=Math.round(done/boxes.length*100);
 document.querySelector('#prep-bar').style.width=pct+'%';
 document.querySelector('#next-card').innerHTML=`<span class="next-label">${next?'下一件要準備的事':'都準備好了'}</span><strong>${next?escapeHTML(next.nextElementSibling.textContent):'行李拉鍊拉好，等著出發。'}</strong><span class="next-bar"><i style="width:${pct}%"></i></span><small>已完成 ${done} / ${boxes.length} 項</small>`;
}
document.querySelector('#checklist').addEventListener('change',homeBoard);homeBoard();

// Budget: one-tap style picker, +/- traveller buttons and a total that stays in view on phones.
const styleSelect=document.querySelector('#budget-style'),peopleField=document.querySelector('#travelers');
const picker=document.createElement('div');picker.className='style-picker';picker.setAttribute('role','group');picker.setAttribute('aria-label','你的旅行步調');
picker.innerHTML=[['simple','輕巧'],['comfort','舒服'],['treat','寵愛']].map(([v,t])=>`<button type="button" data-style="${v}">${t}</button>`).join('');
styleSelect.after(picker);
const syncBudget=()=>{
 picker.querySelectorAll('button').forEach(b=>{const on=b.dataset.style===styleSelect.value;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
 document.querySelector('#mini-total').textContent=document.querySelector('#trip-total-twd').textContent;
};
picker.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;styleSelect.value=b.dataset.style;styleSelect.dispatchEvent(new Event('change',{bubbles:true}));});
[['before',-1,'減少一人','−'],['after',1,'增加一人','＋']].forEach(([where,step,label,text])=>{
 const b=document.createElement('button');b.type='button';b.className='step-btn';b.setAttribute('aria-label',label);b.textContent=text;
 b.addEventListener('click',()=>{peopleField.value=Math.min(20,Math.max(1,(Number(peopleField.value)||1)+step));peopleField.dispatchEvent(new Event('input',{bubbles:true}));});
 peopleField[where](b);
});
document.querySelector('#budget').addEventListener('input',syncBudget);document.querySelector('#budget').addEventListener('change',syncBudget);syncBudget();

// Every day has its own address (#day-08): opening a day puts it in the address bar, and a shared link opens that day.
document.querySelector('#days').addEventListener('toggle',e=>{const d=e.target;if(!d.matches?.('details[data-day]'))return;if(d.open)history.replaceState(null,'','#'+d.id);else if(location.hash==='#'+d.id)history.replaceState(null,'','#itinerary');},true);
function openDayFromHash(){const m=location.hash.match(/^#day-(\d+)$/);if(!m)return;const i=+m[1]-1;if(!plan[i])return;const c=plan[i][0],want=c==='return'?'transit':c;if(document.querySelector('.filters .active')?.dataset.city!==want){render(want);showPage();}const el=document.getElementById('day-'+m[1]);if(el?.tagName==='DETAILS')el.open=true;const go=()=>{centreChip();el?.scrollIntoView({behavior:'instant'});};requestAnimationFrame(go);setTimeout(go,350);}
addEventListener('hashchange',openDayFromHash);openDayFromHash();addEventListener('load',()=>{if(/^#day-\d+$/.test(location.hash))setTimeout(openDayFromHash,50);});
document.querySelector('#days').addEventListener('click',async e=>{const b=e.target.closest('[data-share]');if(!b)return;const url=location.origin+location.pathname+'#'+b.dataset.share;const label=b.textContent;try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)await navigator.share({url});else{try{await navigator.clipboard.writeText(url);}catch(_){const t=document.createElement('textarea');t.value=url;t.setAttribute('readonly','');t.style.cssText='position:fixed;opacity:0';document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();if(!ok)throw _;}b.textContent='✓ 已複製連結';setTimeout(()=>b.textContent=label,1800);}}catch(err){if(err.name!=='AbortError'){b.textContent='請長按網址列複製';setTimeout(()=>b.textContent=label,2500);}}});
