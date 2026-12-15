const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
function photoGallery(index){
 const ids=dayPlaces[index]||[];
 if(!ids.length)return '<p class="travel-day-note">這天留給移動與休息，輕輕鬆鬆就好。</p>';
 return `<div class="place-gallery" aria-label="當日景點照片">${ids.map(id=>{
  const p=places[id];if(!p)return '';
  return `<figure class="place-photo"><button type="button" class="photo-open" data-photo="${id}" aria-label="放大${escapeHTML(p.name)}照片"><img src="${p.image}" width="640" height="440" loading="lazy" decoding="async" alt="${escapeHTML(p.name)}實景照片"><span aria-hidden="true">放大照片 ＋</span></button><figcaption><strong>${escapeHTML(p.name)}</strong><span class="photo-credit">${escapeHTML(p.author)} · <a href="${escapeHTML(p.source)}" target="_blank" rel="noopener">${escapeHTML(p.license)}／來源 ↗</a></span></figcaption></figure>`;
 }).join('')}</div>`;
}
function dayPractical(index){
 const date=new Date(Date.UTC(2027,8,11+index));
 const visitDate=`2027/${date.getUTCMonth()+1}/${date.getUTCDate()}`;
 const effort=dayEffort[index];
 const reservations=bookingDays[index].map(id=>{const [name,url,duration,closed,note,must]=bookingCatalog[id];return `<div class="booking-row">${must?`<span class="must-badge">${escapeHTML(must)}</span>`:''}<a href="${url}" target="_blank" rel="noopener">${escapeHTML(name)} · 官方連結 ↗</a><p>建議預約入場：${visitDate} · 尚未預約 · 停留 ${duration}</p><p>休館／開放：${escapeHTML(closed)}</p><p>${escapeHTML(note)}</p></div>`;}).join('');
 return `<div class="effort-note"><strong>步行約 ${effort[0]} 公里 · 體力 ${effort[2]}</strong><span>${effort[1]}。為規劃估計，依住宿位置、接駁與參觀範圍調整。</span></div>${reservations?`<section class="day-bookings" aria-label="預約與開放提醒"><h4>預約與停留時間</h4>${reservations}</section>`:''}`;
}
function lodgingNote(index){
 const city=plan[index][0];
 if(city==='transit')return '<div class="stay-note stay-away"><b>今晚住哪</b><p>在機上或轉機途中，不訂歐洲旅宿。</p></div>';
 if(city==='return')return '<div class="stay-note stay-away"><b>今晚住哪</b><p>回到家，好好睡一覺。</p></div>';
 const info=cities.find(c=>c.id===city),guide=lodgingGuide[city];if(!info||!guide)return '';
 const night=plan.slice(0,index+1).filter(d=>d[0]===city).length;
 if(night>info.nights)return '<div class="stay-note stay-away"><b>今晚住哪</b><p>今天退房前往機場，不需住宿。</p></div>';
 const count=`第 ${night} 晚／共 ${info.nights} 晚`;
 if(night>1)return `<div class="stay-note stay-again"><b>今晚住哪</b><p><strong>續住 ${escapeHTML(guide.area)}</strong><span>${count}${night===info.nights?' · 明天退房，今晚先整理行李':''}</span></p></div>`;
 return `<div class="stay-note"><b>今晚住哪 · 推薦住宿區</b><p><strong>${escapeHTML(guide.area)}</strong><span>${count}</span></p><p>${escapeHTML(guide.why)}</p><p class="stay-alt">${escapeHTML(guide.alt)}</p></div>`;
}
function cityStory(id){
 const story=cityStories[id];if(!story)return '';
 return `<details class="city-story"><summary><span class="story-title">${escapeHTML(story.title)}<small>${escapeHTML(story.lead)}</small></span><span class="expand" aria-hidden="true">＋</span></summary><ol>${story.parts.map(part=>{
  const p=places[part.photo];
  return `<li>${p?`<button type="button" class="photo-open" data-photo="${part.photo}" aria-label="放大${escapeHTML(p.name)}照片"><img src="${p.image}" width="640" height="440" loading="lazy" decoding="async" alt="${escapeHTML(p.name)}實景照片"></button>`:''}<div><span class="story-when">${escapeHTML(part.when)}</span><h4>${escapeHTML(part.title)}</h4><p>${escapeHTML(part.text)}</p>${part.visit?`<span class="story-visit">${escapeHTML(part.visit)}</span>`:''}</div></li>`;
 }).join('')}</ol></details>`;
}
const flightChapter={id:'transit',name:'台北出發',en:'TAIPEI · FLIGHT DAY',nights:0,color:'#e7e0cf',symbol:'✈',intro:'9/11 留給國際飛行，9/12 抵達波多。',stay:'臺灣桃園國際機場'};
const returnChapter={id:'return',name:'返抵台北',en:'TAIPEI · RETURN DAY',nights:0,color:'#e7e0cf',symbol:'✈',intro:'9/30 巴塞隆納出發，10/1 預留回程交通與抵台。',stay:'臺灣桃園國際機場'};
const routeList=document.querySelector('#route-list');
// September climate averages (°C, high/low), rounded: IPMA 1991–2020 normals (Portugal; Faro for Algarve), AEMET 1981–2010 normals (Spain).
const septemberTemps={porto:[24,15],lisbon:[27,17],algarve:[26,18],seville:[32,18],granada:[29,13],madrid:[26,15],barcelona:[26,17]};
routeList.innerHTML=cities.map(c=>{const [hi,lo]=septemberTemps[c.id]||[];return `<a class="route-stop" href="#itinerary" data-jump="${c.id}"><span class="city-icon" style="background:${c.color}">${c.symbol}</span><span class="city-en">${c.en}</span><strong>${c.name}</strong><span>${c.dates}</span>${hi?`<em class="stop-temp${hi>=30?' hot':''}" title="九月平均日高溫／日低溫"><b>${hi}°</b> / ${lo}°</em>`:''}<small>${c.nights} 晚 · ${c.stay}</small></a>`;}).join('');
function render(city='all'){
 document.querySelectorAll('[data-city]').forEach(b=>{const on=b.dataset.city===city;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
 document.querySelector('#days').innerHTML=[flightChapter,...cities,returnChapter].filter(c=>city==='all'||c.id===city||(city==='transit'&&c.id==='return')).map(c=>`<article class="city-chapter"><div class="chapter-heading"><span class="chapter-icon" style="background:${c.color}">${c.symbol}</span><div><h3>${c.name} <span>${c.en}</span></h3><p>${c.intro}</p></div><span class="night-tag">${(c.id==='transit'||c.id==='return')?'FLIGHT DAY':c.nights+' NIGHTS'}</span></div>${c.caution?`<p class="chapter-caution" role="note"><strong>小心扒手</strong>${escapeHTML(c.caution)}</p>`:''}${cityStory(c.id)}<div class="day-list">${plan.map((d,i)=>{if(d[0]!==c.id)return '';const date=new Date(Date.UTC(2027,8,11+i));return `<details><summary>${dayPlaces[i]?.length && places[dayPlaces[i][0]]?`<img class="day-thumbnail" src="${places[dayPlaces[i][0]].image}" width="104" height="78" alt="" loading="lazy" decoding="async">`:'<span class="day-thumbnail travel-thumbnail" aria-hidden="true">☀</span>'}<span class="day-num">DAY ${String(i+1).padStart(2,'0')}<small>${date.getUTCMonth()+1}/${String(date.getUTCDate()).padStart(2,'0')}</small></span><span class="day-title">${d[1]}<small>${d[2]}</small></span><span class="expand" aria-hidden="true">＋</span></summary><div class="day-detail">${lodgingNote(i)}${photoGallery(i)}${dayPractical(i)}<div><b>上午</b><p>${d[2]}</p></div><div><b>午後</b><p>${d[3]}</p></div><div><b>晚上</b><p>${d[4]}</p></div><p class="day-tip">小提醒 · ${d[5]}</p><a class="map-link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((c.id==='transit'||c.id==='return')?c.stay:c.en+' '+c.stay.split('／')[0])}">${(c.id==='transit'||c.id==='return')?'查看機場地圖':'查看城市與住宿區地圖'} ↗</a></div></details>`}).join('')}</div></article>`).join('');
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
 document.querySelector('#transport-breakdown').innerHTML=`<table><caption>每人交通估算；科爾多瓦以中停成功估，改直達時替換兩段火車及寄放費。杜羅往返車資不重複計入</caption><thead><tr><th>路段／項目</th><th>每人費用</th></tr></thead><tbody>${transportCosts.map(([name,type,lo,hi])=>{transportLow+=lo;transportHigh+=hi;return `<tr><td>${name}<small>${type}</small></td><td>${range(lo,hi)}</td></tr>`;}).join('')}<tr><td>法魯→塞維亞跨境巴士<small>規劃值，依實際巴士票價調整</small></td><td>€${money(regional)}</td></tr></tbody></table>`;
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
const tasks=['確認波多進、巴塞隆納出的機票及 9/12／10/1 抵達日','確認護照效期與申根免簽條件，出發前查 ETIAS／EES 最新規定','預訂 18 晚可免費取消旅宿，核對取消期限與時區','先訂阿爾罕布拉宮，再約聖家堂、奎爾公園、皇宮與其他門票','確認各段火車、科爾多瓦寄放行李、法魯跨境巴士、杜羅一日遊及貝納吉爾船班','準備旅遊保險、網路、轉接頭與好走的鞋','準備可拉鍊的斜背包或隱藏腰包（護照正本貼身帶），手機存護照照片並留影本，巴塞隆納留意扒手','訂聖家堂含真人導覽的票，行前下載官方 App 的中文語音導覽並帶耳機'];
let checked=[];try{const saved=JSON.parse(localStorage.getItem('iberia-checklist-v8')||'[]');if(Array.isArray(saved))checked=saved.filter(v=>Number.isInteger(v)&&v>=0&&v<tasks.length);}catch{}
document.querySelector('#checklist').innerHTML=tasks.map((t,i)=>`<label class="check"><input type="checkbox" value="${i}" ${checked.includes(i)?'checked':''}><span>${t}</span></label>`).join('');
function progress(){document.querySelector('#check-progress').textContent=`已準備 ${document.querySelectorAll('#checklist input:checked').length} / ${tasks.length} 項`;}
document.querySelector('#checklist').addEventListener('change',()=>{try{localStorage.setItem('iberia-checklist-v8',JSON.stringify([...document.querySelectorAll('#checklist input:checked')].map(i=>Number(i.value))));}catch{}progress();});progress();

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
 navLinks.forEach(a=>{const on=a.getAttribute('href')==='#'+page;a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');});
 if(target)requestAnimationFrame(()=>target.scrollIntoView({behavior:'instant'}));else scrollTo({top:0,behavior:'instant'});
}
addEventListener('hashchange',showPage);showPage();
