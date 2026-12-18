const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
function placeMapUrl(place){
 return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(place.title||place.name);
}
function optimizedPhoto(p,size=640){return '../assets/places-optimized/'+p.image.split('/').pop().replace(/\.[^.]+$/, '')+'-'+size+'.webp';}
function photoGallery(index){
 if(['transit','return'].includes(plan[index][0]))return '';
 const ids=dayPlaces[index]||[];
 if(!ids.length)return '';
 return `<div class="place-gallery" aria-label="Photos of the day’s attractions">${ids.map(id=>{
  const p=places[id];if(!p)return '';
  return `<figure class="place-photo"><button type="button" class="photo-open" data-photo="${id}" aria-label="Enlarge photo of ${escapeHTML(p.name)}"><img src="${optimizedPhoto(p)}" srcset="${optimizedPhoto(p,320)} 320w, ${optimizedPhoto(p,640)} 640w, ${optimizedPhoto(p,960)} 960w" sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 340px" width="640" height="440" loading="lazy" decoding="async" alt="${escapeHTML(p.name)} photo"><span aria-hidden="true">Enlarge photo ＋</span></button><figcaption><strong>${escapeHTML(p.name)}</strong><a class="place-map-link map-icon-link" href="${placeMapUrl(p)}" target="_blank" rel="noopener" aria-label="View ${escapeHTML(p.name)} on Google Maps" title="Google Maps · Location and navigation"><span class="map-pin-icon" aria-hidden="true"></span></a>${placeNotes[id]?`<span class="place-note">${escapeHTML(placeNotes[id])}</span>`:''}<span class="photo-credit">${escapeHTML(p.author)} · <a href="${escapeHTML(p.source)}" target="_blank" rel="noopener">${escapeHTML(p.license)}／Source ↗</a></span></figcaption></figure>`;
 }).join('')}</div>`;
}
function dayPractical(index){
 if(['transit','return'].includes(plan[index][0]))return '';
 const date=new Date(Date.UTC(2027,8,11+index));
 const visitDate=`2027/${date.getUTCMonth()+1}/${date.getUTCDate()}`;
 const effort=dayEffort[index];
 const reservations=bookingDays[index].map(id=>{const [name,url,duration,closed,note,must]=bookingCatalog[id];return `<div class="booking-row">${must?`<span class="must-badge">${escapeHTML(must)}</span>`:''}<a href="${url}" target="_blank" rel="noopener">${escapeHTML(name)} · Official link ↗</a> <a class="place-map-link map-icon-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name+' '+(cities.find(c=>c.id===plan[index][0])?.en||''))}" target="_blank" rel="noopener" aria-label="in Google Maps View location and navigation (open in a separate window)" title="Google Maps · Location and navigation"><span class="map-pin-icon" aria-hidden="true"></span></a><p>Planned visit: ${visitDate} · Not booked · Allow ${duration}</p><p>Opening / closures: ${escapeHTML(closed)}</p><p>${escapeHTML(note)}</p></div>`;}).join('');
 return `<div class="effort-note"><strong>Walk approx. ${effort[0]} km · Effort: ${effort[2]}</strong><span>${effort[1]}. Planning estimate; actual walking depends on accommodation, transfers and sights visited.</span></div>${reservations?`<section class="day-bookings" aria-label="Appointments and opening reminders"><h4>Reservations and visit duration</h4>${reservations}</section>`:''}`;
}
function lodgingNote(index){
 const city=plan[index][0];
 if(city==='transit')return '';
 if(city==='return')return '';
 const info=cities.find(c=>c.id===city),guide=lodgingGuide[city];if(!info||!guide)return '';
 const night=plan.slice(0,index+1).filter(d=>d[0]===city).length;
 if(night>info.nights)return '<div class="stay-note stay-away"><b>Where to stay tonight</b><p>Check out and head to the airport today, no accommodation required.</p></div>';
 const count=`Night ${night} of ${info.nights}`;
 if(night>1)return `<div class="stay-note stay-again"><b>Where to stay tonight</b><p><strong>Same accommodation: ${escapeHTML(guide.area)}</strong><span>${count}${night===info.nights?"· Check out tomorrow and pack your luggage tonight":''}</span></p></div>`;
 return `<div class="stay-note"><b>Where to stay tonight · Recommended accommodation area</b><p><strong>${escapeHTML(guide.area)}</strong><span>${count}</span></p><p>${escapeHTML(guide.why)}</p>${guide.hotels?`<ul class="stay-hotels" aria-label="Candidate hotels">${guide.hotels.map(h=>`<li><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.query)}" target="_blank" rel="noopener">${escapeHTML(h.name)} ↗</a><span>${escapeHTML(h.note)}</span></li>`).join('')}</ul>`:''}<p class="stay-alt">${escapeHTML(guide.alt)}</p></div>`;
}
function portoTransport(story){
 const route=(line,stops)=>`<ol class="metro-route ${line}" aria-label="${line==='metro-e'?'Line E airport route':'Line D old-town route'}">${stops.map(stop=>`<li><span class="metro-dot" aria-hidden="true"></span><strong>${stop[0]}</strong><small>${stop[1]}</small></li>`).join('')}</ol>`;
 return `<details class="city-story porto-transport"><summary><span class="story-title">Getting around Porto<small>Line E from the airport, walking in the old town, and a taxi when luggage or hills make it easier.</small></span><span class="expand" aria-hidden="true">＋</span></summary><div class="transport-visual"><section class="transport-arrival"><div class="transport-label">01 · Arrival, 12 September</div><h4>Airport to accommodation</h4><div class="line-key"><span class="line-badge metro-e">E</span><strong>Airport line</strong><span>About 30–40 minutes to Bolhão</span></div>${route('metro-e',[['Aeroporto','Porto Airport OPO'],['Trindade','Change here for Line D'],['Bolhão','Direct from the airport']])}<div class="line-key"><span class="line-badge metro-d">D</span><strong>Staying near São Bento? Change at Trindade.</strong></div>${route('metro-d',[['Trindade','E / D interchange'],['São Bento','Old town'],['Jardim do Morro','Across the bridge in Gaia']])}<p class="diagram-note">Key stations only; intermediate stops are omitted. This is neither a complete network nor a geographic map.</p><div class="transport-facts"><span><b>One card per person</b>Validate your Andante before boarding.</span><span><b>Two people with large bags</b>Compare a taxi or ride-hailing service.</span><span><b>Late arrival</b>Check services or arrange a transfer.</span></div></section><div class="transport-pair"><section><div class="transport-label">02 · Walking around town</div><h4>Start high and walk down toward the river</h4><div class="walking-flow"><span>Upper old town</span><b aria-hidden="true">↓</b><span>Historic lanes and sights</span><b aria-hidden="true">↓</b><span>Ribeira waterfront</span></div><p>Link São Bento, the cathedral, Clérigos Tower and the waterfront on foot; use transport for the uphill return if needed.</p><p class="footing-note"><strong>Cobbles, steep slopes and steps</strong><br>Wear non-slip shoes and slow down in the rain. With heavy luggage, take a vehicle to your hotel.</p></section><section><div class="transport-label">03 · Departure, 15 September</div><h4>For Lisbon, head to Campanhã</h4><div class="departure-flow"><span>City accommodation</span><b aria-hidden="true">↓ Metro / local train</b><strong>Porto Campanhã</strong><b aria-hidden="true">↓ AP / IC intercity train</b><span>Lisbon</span></div><p>Long-distance trains leave from Campanhã, not São Bento.</p><p>Historic Tram 1 follows the river to Passeio Alegre and remains an optional outing, time permitting.</p></section></div><details class="transport-reference"><summary>Fares, services and detailed notes<span class="expand" aria-hidden="true">＋</span></summary><p class="diagram-note">Planning references only. Recheck 2027 fares, services and operating conditions before travelling.</p>${story.parts.map(part=>`<section><h5>${escapeHTML(part.when)} · ${escapeHTML(part.title)}</h5><p>${escapeHTML(part.text)}</p></section>`).join('')}</details></div></details>`;
}
function cityStory(id,dayIndex=null){
 const storyDay=story=>story.day??(id==='madrid'?14:id==='seville'?10:id==='lisbon'?(["Fado night","Half-day in Belém · Monastery, custard tart and river bank"].includes(story.title)?5:4):id!=='porto'?null:story.title==="How to get to Porto"?1:["One day walking route","Blue and white tiles walk"].includes(story.title)?2:null);
 let stories=[].concat(cityStories[id]||[]).filter(story=>storyDay(story)===dayIndex);
 if(id==='porto'&&dayIndex===2){
  const route=stories.find(story=>story.title==="One day walking route"),tiles=stories.find(story=>story.title==="Blue and white tiles walk");
  stories=[{...route,title:"Old-town walk and azulejo highlights"}];
 }
 return (id==='porto'&&dayIndex===2?document.getElementById('porto-day3-overview').innerHTML:id==='lisbon'&&dayIndex===5?document.getElementById('lisbon-area-overview').innerHTML:id==='seville'&&dayIndex===10?document.getElementById('seville-walking-overview').innerHTML:'')+stories.map(story=>id==='porto'&&story.title==="How to get to Porto"?portoTransport(story):`<details class="city-story"><summary><span class="story-title">${escapeHTML(story.title)}<small>${escapeHTML(story.lead)}</small></span><span class="expand" aria-hidden="true">＋</span></summary><ol>${story.parts.map(part=>{
  const p=places[part.photo];
  return `<li>${p?`<button type="button" class="photo-open" data-photo="${part.photo}" aria-label="Enlarge photo of ${escapeHTML(p.name)}"><img src="${optimizedPhoto(p)}" srcset="${optimizedPhoto(p,320)} 320w, ${optimizedPhoto(p,640)} 640w, ${optimizedPhoto(p,960)} 960w" sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 340px" width="640" height="440" loading="lazy" decoding="async" alt="${escapeHTML(p.name)} photo"></button>`:''}<div><span class="story-when">${escapeHTML(part.when)}</span><h4>${escapeHTML(part.title)}</h4><p>${escapeHTML(part.text)}</p>${part.visit?`<span class="story-visit">${escapeHTML(part.visit)}</span>`:''}${part.source?`<a class="story-source" href="${escapeHTML(part.source)}" target="_blank" rel="noopener">Official information ↗</a>`:''}${part.map||p?`<a class="story-map map-icon-link" href="${escapeHTML(part.map||placeMapUrl(p))}" target="_blank" rel="noopener" aria-label="in Google Maps View location and navigation (open in a separate window)" title="Google Maps · Location and navigation"><span class="map-pin-icon" aria-hidden="true"></span></a>`:''}</div></li>`;
 }).join('')}</ol></details>`).join('');
}
const flightChapter={id:'transit',name:"Depart Taipei",en:'TAIPEI · FLIGHT DAY',nights:0,color:'#e7e0cf',symbol:'✈',intro:"11 September is for the flight; plan to arrive in Porto on 12 September.",stay:"Taiwan Taoyuan International Airport"};
const returnChapter={id:'return',name:"Arrive in Taipei",en:'TAIPEI · RETURN DAY',nights:0,color:'#e7e0cf',symbol:'✈',intro:"Depart Barcelona on 30 September and allow until 1 October to arrive in Taiwan.",stay:"Taiwan Taoyuan International Airport"};
const routeList=document.querySelector('#route-list');
// September climate averages (°C, high/low), rounded: IPMA 1991–2020 normals (Portugal; Faro for Algarve), AEMET 1981–2010 normals (Spain).
const septemberTemps={porto:[24,15],lisbon:[27,17],algarve:[26,18],seville:[32,18],granada:[29,13],madrid:[26,15],barcelona:[26,17]};
routeList.innerHTML=cities.map(c=>{const [hi,lo]=septemberTemps[c.id]||[];return `<a class="route-stop" href="#itinerary" data-jump="${c.id}"><span class="city-icon" style="background:${c.color}">${c.symbol}${c.car?`<i class="car-badge" title="Car rental suggested here"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="3" y="11" width="18" height="6" rx="2" fill="currentColor"/><circle cx="7.5" cy="17.5" r="2" fill="#fff" stroke="currentColor" stroke-width="2"/><circle cx="16.5" cy="17.5" r="2" fill="#fff" stroke="currentColor" stroke-width="2"/></svg><span class="sr-only">Car rental suggested here</span></i>`:''}</span><span class="city-en">${c.en}</span><strong>${c.name}</strong><span>${c.dates}</span>${hi?`<em class="stop-temp${hi>=30?' hot':''}" title="Average daily high temperature/daily low temperature in September"><b>${hi}°</b> / ${lo}°</em>`:''}<small>${c.nights} nights · ${c.stay}</small></a>`;}).join('');
function render(city='all'){
 document.querySelectorAll('[data-city]').forEach(b=>{const on=b.dataset.city===city;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
 document.querySelector('#days').innerHTML=[flightChapter,...cities,returnChapter].filter(c=>city==='all'||c.id===city||(city==='transit'&&c.id==='return')).map(c=>`<article class="city-chapter" style="--city:${c.color}"><div class="chapter-heading"><span class="chapter-icon" style="background:${c.color}">${c.symbol}</span><div><h3>${c.name} <span>${c.en}</span></h3><p>${c.intro}</p></div><span class="night-tag">${(c.id==='transit'||c.id==='return')?'FLIGHT DAY':c.nights+' NIGHTS'}</span></div>${c.caution?`<p class="chapter-caution" role="note"><strong>Beware of pickpockets</strong>${escapeHTML(c.caution)}</p>`:''}${cityStory(c.id)}${document.getElementById('city-note-'+c.id)?.innerHTML||''}<div class="day-list">${plan.map((d,i)=>{if(d[0]!==c.id)return '';const date=new Date(Date.UTC(2027,8,11+i));if(c.id==='transit'||c.id==='return')return `<div class="return-day" id="day-${String(i+1).padStart(2,'0')}"><span class="day-num">DAY ${String(i+1).padStart(2,'0')}<small>${date.getUTCMonth()+1}/${String(date.getUTCDate()).padStart(2,'0')}</small></span><span class="day-title">${escapeHTML(d[1])}</span></div>`;return `<details data-day="${i}" id="day-${String(i+1).padStart(2,'0')}"><summary>${dayPlaces[i]?.length && places[dayPlaces[i][0]]?`<img class="day-thumbnail" src="${optimizedPhoto(places[dayPlaces[i][0]],'thumb')}" width="104" height="78" alt="" loading="lazy" decoding="async">`:'<span class="day-thumbnail travel-thumbnail" aria-hidden="true">☀</span>'}<span class="day-num">DAY ${String(i+1).padStart(2,'0')}<small>${date.getUTCMonth()+1}/${String(date.getUTCDate()).padStart(2,'0')}</small></span><span class="day-title">${d[1]}<small>${d[2]}</small></span><span class="expand" aria-hidden="true">＋</span></summary><div class="day-detail">${lodgingNote(i)}${[1,2,4,5,10,13,14].includes(i)?`<section class="day-city-stories" aria-label="${i===1?"Porto Transportation Guide for September 12th":i===4?"Lisbon City and City Card on September 15th":i===13?"Retiro on September 24th":i===14?"Central Madrid on September 25th":i===10?"September 21st Seville cultural selection":i===5?"Fado Night on September 16th":"September 13th walking route and flower tile attractions"}"><h4>${i===1?"Arrival in Porto·Transportation Guide":i===4?"First impression of Lisbon · Transportation card, alleys and restaurants":i===13?"Retiro · optional after the Prado":i===14?"Central Madrid walk":i===10?"Sebian Culture · Flamenco and Bullring Options":i===5?"Lisbon Walk and Fado Night":"How to go shopping today · Notes on routes and attractions"}</h4>${cityStory(c.id,i)}</section>`:''}${photoGallery(i)}${dayPractical(i)}<div><b>Morning</b><p>${d[2]}</p></div><div><b>Afternoon</b><p>${d[3]}</p></div><div><b>Evening</b><p>${d[4]}</p></div>${d[5]?`<p class="day-tip">Note · ${d[5]}</p>`:''}<button type="button" class="day-share" data-share="day-${String(i+1).padStart(2,'0')}">🔗 Copy link to this day</button></div></details>`}).join('')}</div></article>`).join('');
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
 peopleInput.setCustomValidity(peopleValid?'':"Please enter 1–20 people");rateInput.setCustomValidity(rateValid?'':"Please enter a valid exchange rate");airfareInput.setCustomValidity(airValid?'':"Please enter a valid air ticket budget");
 [regionalInput,douroInput,benagilInput].forEach(el=>el.setCustomValidity(el.value.trim()!==''&&Number.isFinite(Number(el.value))&&Number(el.value)>=0&&Number(el.value)<=10000?'':"Please enter 0–10,000 EUR"));
 document.querySelector('#people-error').textContent=peopleValid?'':"Please enter a whole number of people between 1–20.";document.querySelector('#exchange-error').textContent=rateValid?'':"Please enter a valid exchange rate from 0.01–1,000.";document.querySelector('#airfare-error').textContent=airValid?'':"Please enter a valid international airfare budget per person.";document.querySelector('#extras-error').textContent=extrasValid?'':"Please enter 0–10,000 euros for cross-border buses, Douro itineraries and Benagil boat tours.";
 if(!peopleValid||!extrasValid){['total','total-twd','trip-total-twd','trip-reserve-twd','room-note'].forEach(id=>document.getElementById(id).textContent='—');['budget-items','lodging-breakdown','transport-breakdown'].forEach(id=>document.getElementById(id).innerHTML='');return;}
 const mode=['simple','comfort','treat'].indexOf(document.querySelector('#budget-style').value),rooms=Math.ceil(n/2);
 const range=(lo,hi)=>Math.round(lo)===Math.round(hi)?`€${money(Math.round(lo))}`:`€${money(Math.round(lo))}–${money(Math.round(hi))}`;
 const twd=(lo,hi)=>!rateValid?"Please enter a valid exchange rate":Math.round(lo*rate)===Math.round(hi*rate)?`Approx. NT$${money(Math.round(lo*rate))}`:`Approx. NT$${money(Math.round(lo*rate))}–${money(Math.round(hi*rate))}`;
 let hotelLow=0,hotelHigh=0;
 document.querySelector('#lodging-breakdown').innerHTML=`<table><caption>City-by-city accommodation estimate per person, sharing double rooms</caption><thead><tr><th>City/number of nights</th><th>per room per night</th><th>Subtotal accommodation per person</th></tr></thead><tbody>${cities.map(city=>{const [lo,hi]=hotelRates[city.id][mode],low=lo*city.nights*rooms/n,high=hi*city.nights*rooms/n;hotelLow+=low;hotelHigh+=high;return `<tr><td>${city.name} · ${city.nights} nights</td><td>${range(lo,hi)}</td><td>${range(low,high)}</td></tr>`;}).join('')}</tbody></table>`;
 let transportLow=0,transportHigh=0;
 document.querySelector('#transport-breakdown').innerHTML=`<table><caption>Per-person transport: direct Seville–Granada train, no Córdoba stop or storage fee. Douro transport is included in the tour. Replace the local transfer and cross-border coach costs if choosing a private transfer.</caption><thead><tr><th>Journey / item</th><th>cost per person</th></tr></thead><tbody>${transportCosts.map(([name,type,lo,hi])=>{transportLow+=lo;transportHigh+=hi;return `<tr><td>${name}<small>${type}</small></td><td>${range(lo,hi)}</td></tr>`;}).join('')}<tr><td>Faro→Seville cross-border bus<small>Planning value, adjusted based on actual bus fare</small></td><td>€${money(regional)}</td></tr></tbody></table>`;
 transportLow+=regional;transportHigh+=regional;
 const meals=[[20,30],[30,40],[40,60]][mode],tickets=[[230,330],[270,380],[340,480]][mode];
 const costs=[[hotelLow,hotelHigh],[meals[0]*19,meals[1]*19],[transportLow,transportHigh],tickets,[douro,douro],[benagil,benagil]];
 const lo=costs.reduce((s,v)=>s+v[0],0),hi=costs.reduce((s,v)=>s+v[1],0);
 document.querySelector('#total').textContent=range(lo,hi);document.querySelector('#total-twd').textContent="Local costs per person "+twd(lo,hi);
 document.querySelector('#room-note').textContent=`${n} ${n===1?'traveller':'travellers'} · ${rooms} ${rooms===1?'room':'rooms'} · 18 hotel nights${n%2?' (one traveller pays for a whole room)':''}`;
 document.querySelector('#budget-items').innerHTML=costs.map((v,i)=>`<div><span>${["Accommodation · 18 nights total","Meals · 19 days in Europe","Transport · Intercity, cross-border and local","Attraction tickets and urban experience","Douro Valley day tour (return transport included)","Benagil boat tour (transfers separate)"][i]}</span><span class="cost-values"><b>${range(...v)}</b><small>${twd(...v)}</small></span></div>`).join('');
 const low=lo*rate+airfare,high=hi*rate+airfare;
 document.querySelector('#trip-total-twd').textContent=rateValid&&airValid?`Approx. NT$${money(Math.round(low))}–${money(Math.round(high))}`:"Please confirm the exchange rate and international air ticket budget";
 document.querySelector('#trip-reserve-twd').textContent=rateValid&&airValid?`Including 15% contingency: Approx. NT$${money(Math.round(low*1.15))}–${money(Math.round(high*1.15))}`:'';
}
['budget-style','travelers','exchange-rate','airfare','regional-flight','douro-tour','benagil-tour'].forEach(id=>document.getElementById(id).addEventListener(id==='budget-style'?'change':'input',budget));budget();
const tasks=["Confirm flights into Porto and out of Barcelona, arriving on 12 September and 1 October respectively","Confirm passport validity and Schengen visa-free conditions, and check the latest ETIAS/EES regulations before departure","Book 18 nights with free cancellation; check deadlines and time zones","Book Alhambra Palace first, then book tickets for Sagrada Familia, Park Guell, Royal Palace and other tickets","Confirm direct trains, Algarve cross-border coach or private transfer, Douro day tour and Benagil boat trip","Prepare travel insurance, internet, adapters and good walking shoes","Prepare a zippered cross-body bag or a concealed waist bag (with the original passport strapped close to your body), save your passport photo on your phone and keep a photocopy, and beware of pickpockets in Barcelona.","Book a ticket for the Sagrada Familia that includes a live tour guide, download the official Chinese audio guide app before departure and wear headphones"];
let checked=[];try{const saved=JSON.parse(localStorage.getItem('iberia-checklist-v8')||'[]');if(Array.isArray(saved))checked=saved.filter(v=>Number.isInteger(v)&&v>=0&&v<tasks.length);}catch{}
document.querySelector('#checklist').innerHTML=tasks.map((t,i)=>`<label class="check"><input type="checkbox" value="${i}" ${checked.includes(i)?'checked':''}><span>${t}</span></label>`).join('');
function progress(){document.querySelector('#check-progress').textContent=`Prepared ${document.querySelectorAll('#checklist input:checked').length} / ${tasks.length} item`;}
document.querySelector('#checklist').addEventListener('change',()=>{try{localStorage.setItem('iberia-checklist-v8',JSON.stringify([...document.querySelectorAll('#checklist input:checked')].map(i=>Number(i.value))));}catch{}progress();});progress();


const photoDialog=document.querySelector('#photo-dialog');
document.querySelector('#days').addEventListener('click',event=>{
 const trigger=event.target.closest('[data-photo]');if(!trigger)return;
 const p=places[trigger.dataset.photo];if(!p)return;
 document.querySelector('#photo-large').src=optimizedPhoto(p,960);
 document.querySelector('#photo-large').alt=p.name+" photo";
 document.querySelector('#photo-name').textContent=p.name;
 document.querySelector('#photo-note').textContent=placeNotes[trigger.dataset.photo]||'';
 document.querySelector('#photo-author').textContent=p.author;
 const source=document.querySelector('#photo-source');source.href=p.source;source.textContent=p.license+"· Image source";
 const license=document.querySelector('#photo-license');license.href=p.licenseUrl||p.source;license.textContent="License terms ↗";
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
const pageTitles={flights:"Flight comparison",home:"Bunny’s travel journal",route:"Route",itinerary:"Daily itinerary",comparison:"Comparison",budget:"Budget",prepare:"Before you go"};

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
 if(day<0)card.innerHTML=`<p>There’s still time left before departure</p><strong>${-day}<small>days</small></strong><p>2027/9/11 set off,10/1 go home</p>`;
 else if(day<plan.length){card.innerHTML=`<p>Today is the trip day ${day+1} days</p><strong class="today">${escapeHTML(plan[day][1])}</strong><button type="button">See today’s itinerary</button>`;card.querySelector('button').addEventListener('click',()=>openOnItinerary('all',`[data-day="${day}"]`));}
 else card.innerHTML='<p>The trip is over</p><strong class="today">welcome home</strong><p>Every day’s photos and itinerary are still here.</p>';
 const boxes=[...document.querySelectorAll('#checklist input')],done=boxes.filter(b=>b.checked).length,next=boxes.find(b=>!b.checked),pct=Math.round(done/boxes.length*100);
 document.querySelector('#prep-bar').style.width=pct+'%';
 document.querySelector('#next-card').innerHTML=`<span class="next-label">${next?"The next thing to prepare":"All ready"}</span><strong>${next?escapeHTML(next.nextElementSibling.textContent):"The luggage is zipped and ready to go."}</strong><span class="next-bar"><i style="width:${pct}%"></i></span><small>Completed ${done} / ${boxes.length} item</small>`;
}
document.querySelector('#checklist').addEventListener('change',homeBoard);homeBoard();

// Budget: one-tap style picker, +/- traveller buttons and a total that stays in view on phones.
const styleSelect=document.querySelector('#budget-style'),peopleField=document.querySelector('#travelers');
const picker=document.createElement('div');picker.className='style-picker';picker.setAttribute('role','group');picker.setAttribute('aria-label',"your travel pace");
picker.innerHTML=[['simple',"Simple"],['comfort',"Comfort"],['treat',"Treat"]].map(([v,t])=>`<button type="button" data-style="${v}">${t}</button>`).join('');
styleSelect.after(picker);
const syncBudget=()=>{
 picker.querySelectorAll('button').forEach(b=>{const on=b.dataset.style===styleSelect.value;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
 document.querySelector('#mini-total').textContent=document.querySelector('#trip-total-twd').textContent;
};
picker.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;styleSelect.value=b.dataset.style;styleSelect.dispatchEvent(new Event('change',{bubbles:true}));});
[['before',-1,"One less person",'−'],['after',1,"Add one more person",'＋']].forEach(([where,step,label,text])=>{
 const b=document.createElement('button');b.type='button';b.className='step-btn';b.setAttribute('aria-label',label);b.textContent=text;
 b.addEventListener('click',()=>{peopleField.value=Math.min(20,Math.max(1,(Number(peopleField.value)||1)+step));peopleField.dispatchEvent(new Event('input',{bubbles:true}));});
 peopleField[where](b);
});
document.querySelector('#budget').addEventListener('input',syncBudget);document.querySelector('#budget').addEventListener('change',syncBudget);syncBudget();

// Every day has its own address (#day-08): opening a day puts it in the address bar, and a shared link opens that day.
document.querySelector('#days').addEventListener('toggle',e=>{const d=e.target;if(!d.matches?.('details[data-day]'))return;if(d.open)history.replaceState(null,'','#'+d.id);else if(location.hash==='#'+d.id)history.replaceState(null,'','#itinerary');},true);
function openDayFromHash(){const m=location.hash.match(/^#day-(\d+)$/);if(!m)return;const i=+m[1]-1;if(!plan[i])return;const c=plan[i][0],want=c==='return'?'transit':c;if(document.querySelector('.filters .active')?.dataset.city!==want){render(want);showPage();}const el=document.getElementById('day-'+m[1]);if(el?.tagName==='DETAILS')el.open=true;const go=()=>{centreChip();el?.scrollIntoView({behavior:'instant'});};requestAnimationFrame(go);setTimeout(go,350);}
addEventListener('hashchange',openDayFromHash);openDayFromHash();addEventListener('load',()=>{if(/^#day-\d+$/.test(location.hash))setTimeout(openDayFromHash,50);});
document.querySelector('#days').addEventListener('click',async e=>{const b=e.target.closest('[data-share]');if(!b)return;const url=location.origin+location.pathname+'#'+b.dataset.share;const label=b.textContent;try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)await navigator.share({url});else{try{await navigator.clipboard.writeText(url);}catch(_){const t=document.createElement('textarea');t.value=url;t.setAttribute('readonly','');t.style.cssText='position:fixed;opacity:0';document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();if(!ok)throw _;}b.textContent='✓ Link copied';setTimeout(()=>b.textContent=label,1800);}}catch(err){if(err.name!=='AbortError'){b.textContent='Copy the address bar instead';setTimeout(()=>b.textContent=label,2500);}}});
