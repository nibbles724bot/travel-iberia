const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
function placeMapUrl(place){
 return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(place.title||place.name);
}
function optimizedPhoto(p,size=640){return '../assets/places-optimized/'+p.image.split('/').pop().replace(/\.[^.]+$/, '')+'-'+size+'.webp';}
function photoGallery(index){
 if(['transit','return'].includes(plan[index][0]))return '';
 const ids=dayPlaces[index]||[];
 if(!ids.length)return '';
 return `<div class="place-gallery" aria-label="Fotos de las atracciones del día.">${ids.map(id=>{
  const p=places[id];if(!p)return '';
  return `<figure class="place-photo"><button type="button" class="photo-open" data-photo="${id}" aria-label="Ampliar foto de ${escapeHTML(p.name)}"><img src="${optimizedPhoto(p)}" srcset="${optimizedPhoto(p,320)} 320w, ${optimizedPhoto(p,640)} 640w, ${optimizedPhoto(p,960)} 960w" sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 340px" width="640" height="440" loading="lazy" decoding="async" alt="foto ${escapeHTML(p.name)}"><span aria-hidden="true">Ampliar foto ＋</span></button><figcaption><strong>${escapeHTML(p.name)}</strong><a class="place-map-link map-icon-link" href="${placeMapUrl(p)}" target="_blank" rel="noopener" aria-label="Ver ${escapeHTML(p.name)} en Google Maps" title="Google Maps · Ubicación y navegación"><span class="map-pin-icon" aria-hidden="true"></span></a>${placeNotes[id]?`<span class="place-note">${escapeHTML(placeNotes[id])}</span>`:''}<span class="photo-credit">${escapeHTML(p.author)} · <a href="${escapeHTML(p.source)}" target="_blank" rel="noopener">${escapeHTML(p.license)}／Fuente ↗</a></span></figcaption></figure>`;
 }).join('')}</div>`;
}
function dayPractical(index){
 if(['transit','return'].includes(plan[index][0]))return '';
 const date=new Date(Date.UTC(2027,8,11+index));
 const visitDate=`${date.getUTCDate()}/${date.getUTCMonth()+1}/2027`;
 const effort=dayEffort[index];
 const reservations=bookingDays[index].map(id=>{const [name,url,duration,closed,note,must]=bookingCatalog[id];return `<div class="booking-row">${must?`<span class="must-badge">${escapeHTML(must)}</span>`:''}<a href="${url}" target="_blank" rel="noopener">${escapeHTML(name)} · Enlace oficial ↗</a> <a class="place-map-link map-icon-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name+' '+(cities.find(c=>c.id===plan[index][0])?.en||''))}" target="_blank" rel="noopener" aria-label="en Google Maps Ver ubicación y navegación (abrir en una ventana separada)" title="Google Maps · Ubicación y navegación"><span class="map-pin-icon" aria-hidden="true"></span></a><p>Visita prevista: ${visitDate} · Sin reservar · Duración: ${duration}</p><p>Apertura/cierres: ${escapeHTML(closed)}</p><p>${escapeHTML(note)}</p></div>`;}).join('');
 return `<div class="effort-note"><strong>Caminata: unos ${effort[0]} km · Esfuerzo: ${effort[2]}</strong><span>${effort[1]}. Estimación de planificación; La caminata real depende del alojamiento, los traslados y los lugares visitados.</span></div>${reservations?`<section class="day-bookings" aria-label="Citas y recordatorios de apertura"><h4>Reservas y duración de la visita</h4>${reservations}</section>`:''}`;
}
function lodgingNote(index){
 const city=plan[index][0];
 if(city==='transit')return '';
 if(city==='return')return '';
 const info=cities.find(c=>c.id===city),guide=lodgingGuide[city];if(!info||!guide)return '';
 const night=plan.slice(0,index+1).filter(d=>d[0]===city).length;
 if(night>info.nights)return '<div class="stay-note stay-away"><b>Alojamiento de esta noche</b><p>Hoy dejas el hotel y vas al aeropuerto; no necesitas alojamiento.</p></div>';
 const count=`Noche ${night} de ${info.nights}`;
 if(night>1)return `<div class="stay-note stay-again"><b>donde pasar la noche</b><p><strong>Mismo alojamiento: ${escapeHTML(guide.area)}</strong><span>${count}${night===info.nights?"· Salida mañana y empaca tu equipaje esta noche.":''}</span></p></div>`;
 return `<div class="stay-note"><b>Dónde pasar la noche · Zona de alojamiento recomendada</b><p><strong>${escapeHTML(guide.area)}</strong><span>${count}</span></p><p>${escapeHTML(guide.why)}</p>${guide.hotels?`<ul class="stay-hotels" aria-label="Hoteles candidatos">${guide.hotels.map(h=>`<li><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.query)}" target="_blank" rel="noopener">${escapeHTML(h.name)} ↗</a><span>${escapeHTML(h.note)}</span></li>`).join('')}</ul>`:''}<p class="stay-alt">${escapeHTML(guide.alt)}</p></div>`;
}
function portoTransport(story){
 const route=(line,stops)=>`<ol class="metro-route ${line}" aria-label="${line==='metro-e'?"Ruta del aeropuerto de la línea E":"Línea D recorrido casco antiguo"}">${stops.map(stop=>`<li><span class="metro-dot" aria-hidden="true"></span><strong>${stop[0]}</strong><small>${stop[1]}</small></li>`).join('')}</ol>`;
 return `<details class="city-story porto-transport"><summary><span class="story-title">Moverse por Oporto<small>Línea E desde el aeropuerto, caminando por el casco antiguo, y taxi cuando el equipaje o las cuestas lo facilitan.</small></span><span class="expand" aria-hidden="true">＋</span></summary><div class="transport-visual"><section class="transport-arrival"><div class="transport-label">01 · Llegada, 12 de septiembre</div><h4>Aeropuerto al alojamiento</h4><div class="line-key"><span class="line-badge metro-e">mi</span><strong>Línea del aeropuerto</strong><span>Unos 30-40 minutos hasta Bolhão</span></div>${route('metro-e',[['Aeroporto',"Aeropuerto de Oporto OPO"],['Trindade',"Cambie aquí para la Línea D"],['Bolhão',"Directo desde el aeropuerto"]])}<div class="line-key"><span class="line-badge metro-d">re</span><strong>¿Te alojarás cerca de São Bento? Cambio en Trindade.</strong></div>${route('metro-d',[['Trindade',"intercambio E/D"],["San Bento","casco antiguo"],["Jardín del Morro","Al otro lado del puente en Gaia"]])}<p class="diagram-note">Sólo estaciones clave; Se omiten las paradas intermedias. Esta no es una red completa ni un mapa geográfico.</p><div class="transport-facts"><span><b>Una tarjeta por persona</b>Valida tu Andante antes de abordar.</span><span><b>Dos personas con maletas grandes.</b>Compare un taxi o un servicio de transporte compartido.</span><span><b>Llegada tardía</b>Consultar servicios o concertar un traslado.</span></div></section><div class="transport-pair"><section><div class="transport-label">02 · Paseando por la ciudad</div><h4>Empiece alto y camine hacia el río.</h4><div class="walking-flow"><span>Casco antiguo superior</span><b aria-hidden="true">↓</b><span>Calles históricas y lugares de interés</span><b aria-hidden="true">↓</b><span>Paseo marítimo de Ribeira</span></div><p>Enlace a pie São Bento, la catedral, la Torre de los Clérigos y el paseo marítimo; Utilice el transporte para el regreso cuesta arriba si es necesario.</p><p class="footing-note"><strong>Adoquines, pendientes pronunciadas y escalones.</strong><br>Utilice calzado antideslizante y reduzca la velocidad bajo la lluvia. Con equipaje pesado, tome un vehículo hasta su hotel.</p></section><section><div class="transport-label">03 · Salida, 15 de Septiembre</div><h4>Para Lisboa, dirígete a Campanhã</h4><div class="departure-flow"><span>Alojamiento en la ciudad</span><b aria-hidden="true">↓ Metro/tren local</b><strong>Oporto Campanha</strong><b aria-hidden="true">↓ Tren interurbano AP/IC</b><span>Lisboa</span></div><p>Los trenes de larga distancia salen de Campanhã, no de São Bento.</p><p>El histórico tranvía 1 sigue el río hasta Passeio Alegre y sigue siendo una excursión opcional, si el tiempo lo permite.</p></section></div><details class="transport-reference"><summary>Tarifas, servicios y notas detalladas.<span class="expand" aria-hidden="true">＋</span></summary><p class="diagram-note">Solo referencias de planificación. Vuelva a consultar las tarifas, los servicios y las condiciones operativas de 2027 antes de viajar.</p>${story.parts.map(part=>`<section><h5>${escapeHTML(part.when)} · ${escapeHTML(part.title)}</h5><p>${escapeHTML(part.text)}</p></section>`).join('')}</details></div></details>`;
}
function cityStory(id,dayIndex=null){
 const storyDay=story=>story.day??(id==='madrid'?14:id==='seville'?10:id==='lisbon'?(["noche de fado","Medio día en Belém · Monasterio, tarta de natillas y orilla del río"].includes(story.title)?5:4):id!=='porto'?null:story.title==="Cómo llegar a Oporto"?1:["Ruta de un día a pie","Paseo de azulejos azules y blancos."].includes(story.title)?2:null);
 let stories=[].concat(cityStories[id]||[]).filter(story=>storyDay(story)===dayIndex);
 if(id==='porto'&&dayIndex===2){
  const route=stories.find(story=>story.title==="Ruta de un día a pie"),tiles=stories.find(story=>story.title==="Paseo de azulejos azules y blancos.");
  stories=[{...route,title:"Paseo por el casco antiguo y lo más destacado del azulejo"}];
 }
 return (id==='porto'&&dayIndex===2?document.getElementById('porto-day3-overview').innerHTML:id==='lisbon'&&dayIndex===5?document.getElementById('lisbon-area-overview').innerHTML:id==='seville'&&dayIndex===10?document.getElementById('seville-walking-overview').innerHTML:'')+stories.map(story=>id==='porto'&&story.title==="Cómo llegar a Oporto"?portoTransport(story):`<details class="city-story"><summary><span class="story-title">${escapeHTML(story.title)}<small>${escapeHTML(story.lead)}</small></span><span class="expand" aria-hidden="true">＋</span></summary><ol>${story.parts.map(part=>{
  const p=places[part.photo];
  return `<li>${p?`<button type="button" class="photo-open" data-photo="${part.photo}" aria-label="Ampliar foto de ${escapeHTML(p.name)}"><img src="${optimizedPhoto(p)}" srcset="${optimizedPhoto(p,320)} 320w, ${optimizedPhoto(p,640)} 640w, ${optimizedPhoto(p,960)} 960w" sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 340px" width="640" height="440" loading="lazy" decoding="async" alt="foto ${escapeHTML(p.name)}"></button>`:''}<div><span class="story-when">${escapeHTML(part.when)}</span><h4>${escapeHTML(part.title)}</h4><p>${escapeHTML(part.text)}</p>${part.visit?`<span class="story-visit">${escapeHTML(part.visit)}</span>`:''}${part.source?`<a class="story-source" href="${escapeHTML(part.source)}" target="_blank" rel="noopener">Información oficial ↗</a>`:''}${part.map||p?`<a class="story-map map-icon-link" href="${escapeHTML(part.map||placeMapUrl(p))}" target="_blank" rel="noopener" aria-label="en Google Maps Ver ubicación y navegación (abrir en una ventana separada)" title="Google Maps · Ubicación y navegación"><span class="map-pin-icon" aria-hidden="true"></span></a>`:''}</div></li>`;
 }).join('')}</ol></details>`).join('');
}
const flightChapter={id:'transit',name:"Salida de Taipéi",en:"TAIPÉI · DÍA DE VUELO",nights:0,color:'#e7e0cf',symbol:'✈',intro:"El 11 de septiembre se reserva para volar; la llegada a Oporto está prevista el día 12.",stay:"Aeropuerto Internacional de Taiwán Taoyuan"};
const returnChapter={id:'return',name:"Llegada a Taipéi",en:"TAIPÉI · REGRESO",nights:0,color:'#e7e0cf',symbol:'✈',intro:"Salida de Barcelona el 30 de septiembre y llegada prevista a Taiwán el 1 de octubre.",stay:"Aeropuerto Internacional de Taiwán Taoyuan"};
const routeList=document.querySelector('#route-list');
// September climate averages (°C, high/low), rounded: IPMA 1991–2020 normals (Portugal; Faro for Algarve), AEMET 1981–2010 normals (Spain).
const septemberTemps={porto:[24,15],lisbon:[27,17],algarve:[26,18],seville:[32,18],granada:[29,13],madrid:[26,15],barcelona:[26,17]};
routeList.innerHTML=cities.map(c=>{const [hi,lo]=septemberTemps[c.id]||[];return `<a class="route-stop" href="#itinerary" data-jump="${c.id}"><span class="city-icon" style="background:${c.color}">${c.symbol}${c.car?`<i class="car-badge" title="Aquí conviene alquilar coche"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="3" y="11" width="18" height="6" rx="2" fill="currentColor"/><circle cx="7.5" cy="17.5" r="2" fill="#fff" stroke="currentColor" stroke-width="2"/><circle cx="16.5" cy="17.5" r="2" fill="#fff" stroke="currentColor" stroke-width="2"/></svg><span class="sr-only">Aquí conviene alquilar coche</span></i>`:''}</span><span class="city-en">${c.en}</span><strong>${c.name}</strong><span>${c.dates.replace(/(\d{2})\.(\d{2})/g,'$2/$1')}</span>${hi?`<em class="stop-temp${hi>=30?' hot':''}" title="Temperatura máxima diaria promedio/temperatura mínima diaria en septiembre"><b>${hi}°</b> / ${lo}°</em>`:''}<small>${c.nights} noches · ${c.stay}</small></a>`;}).join('');
function render(city='all'){
 document.querySelectorAll('[data-city]').forEach(b=>{const on=b.dataset.city===city;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
 document.querySelector('#days').innerHTML=[flightChapter,...cities,returnChapter].filter(c=>city==='all'||c.id===city||(city==='transit'&&c.id==='return')).map(c=>`<article class="city-chapter" style="--city:${c.color}"><div class="chapter-heading"><span class="chapter-icon" style="background:${c.color}">${c.symbol}</span><div><h3>${c.name} <span>${c.en}</span></h3><p>${c.intro}</p></div><span class="night-tag">${(c.id==='transit'||c.id==='return')?"DÍA DE VUELO":c.nights+" NOCHES"}</span></div>${c.caution?`<p class="chapter-caution" role="note"><strong>Cuidado con los carteristas</strong>${escapeHTML(c.caution)}</p>`:''}${cityStory(c.id)}${document.getElementById('city-note-'+c.id)?.innerHTML||''}<div class="day-list">${plan.map((d,i)=>{if(d[0]!==c.id)return '';const date=new Date(Date.UTC(2027,8,11+i));if(c.id==='transit'||c.id==='return')return `<div class="return-day" id="day-${String(i+1).padStart(2,'0')}"><span class="day-num">DÍA ${String(i+1).padStart(2,'0')}<small>${date.getUTCDate()}/${String(date.getUTCMonth()+1).padStart(2,'0')}</small></span><span class="day-title">${escapeHTML(d[1])}</span></div>`;return `<details data-day="${i}" id="day-${String(i+1).padStart(2,'0')}"><summary>${dayPlaces[i]?.length && places[dayPlaces[i][0]]?`<img class="day-thumbnail" src="${optimizedPhoto(places[dayPlaces[i][0]],'thumb')}" width="104" height="78" alt="" loading="lazy" decoding="async">`:'<span class="day-thumbnail travel-thumbnail" aria-hidden="true">☀</span>'}<span class="day-num">DÍA ${String(i+1).padStart(2,'0')}<small>${date.getUTCDate()}/${String(date.getUTCMonth()+1).padStart(2,'0')}</small></span><span class="day-title">${d[1]}<small>${d[2]}</small></span><span class="expand" aria-hidden="true">＋</span></summary><div class="day-detail">${lodgingNote(i)}${[1,2,4,5,10,13,14].includes(i)?`<section class="day-city-stories" aria-label="${i===1?"Guía de transporte de Oporto para el 12 de septiembre":i===4?"Lisboa y tarjeta turística · 15 de septiembre":i===13?"Retiro el 24 de septiembre":i===14?"Centro de Madrid el 25 de septiembre":i===10?"21 de septiembre Selección cultural Sevilla":i===5?"Noche de Fado el 16 de septiembre":"Ruta a pie del 13 de septiembre y atracciones de azulejos florales."}"><h4>${i===1?"Llegada a Oporto·Guía de Transporte":i===4?"Primera impresión de Lisboa · Tarjeta de transporte, callejones y restaurantes.":i===13?"Retiro · opcional después del Prado":i===14?"Paseo por el centro de Madrid":i===10?"Cultura sevillana · Flamenco y plaza de toros opcionales":i===5?"Paseo por Lisboa y noche de fado":"Cómo recorrer el día · Rutas y lugares de interés"}</h4>${cityStory(c.id,i)}</section>`:''}${photoGallery(i)}${dayPractical(i)}<div><b>mañana</b><p>${d[2]}</p></div><div><b>tarde</b><p>${d[3]}</p></div><div><b>tarde</b><p>${d[4]}</p></div>${d[5]?`<p class="day-tip">Nota · ${d[5]}</p>`:''}<button type="button" class="day-share" data-share="day-${String(i+1).padStart(2,'0')}">🔗 Copiar enlace de este día</button></div></details>`}).join('')}</div></article>`).join('');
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
 peopleInput.setCustomValidity(peopleValid?'':"Por favor ingrese de 1 a 20 personas");rateInput.setCustomValidity(rateValid?'':"Por favor ingresa un tipo de cambio válido");airfareInput.setCustomValidity(airValid?'':"Por favor ingresa un presupuesto de boleto aéreo válido");
 [regionalInput,douroInput,benagilInput].forEach(el=>el.setCustomValidity(el.value.trim()!==''&&Number.isFinite(Number(el.value))&&Number(el.value)>=0&&Number(el.value)<=10000?'':"Introduzca entre 0 y 10 000 EUR"));
 document.querySelector('#people-error').textContent=peopleValid?'':"Introduzca un número entero de personas entre 1 y 20.";document.querySelector('#exchange-error').textContent=rateValid?'':"Introduzca un tipo de cambio válido entre 0,01 y 1000.";document.querySelector('#airfare-error').textContent=airValid?'':"Ingrese un presupuesto de pasaje aéreo internacional válido por persona.";document.querySelector('#extras-error').textContent=extrasValid?'':"Introduzca entre 0 y 10 000 euros para autobuses transfronterizos, itinerarios del Duero y excursiones en barco por Benagil.";
 if(!peopleValid||!extrasValid){['total','total-twd','trip-total-twd','trip-reserve-twd','room-note'].forEach(id=>document.getElementById(id).textContent='—');['budget-items','lodging-breakdown','transport-breakdown'].forEach(id=>document.getElementById(id).innerHTML='');return;}
 const mode=['simple','comfort','treat'].indexOf(document.querySelector('#budget-style').value),rooms=Math.ceil(n/2);
 const range=(lo,hi)=>Math.round(lo)===Math.round(hi)?`€${money(Math.round(lo))}`:`€${money(Math.round(lo))}–${money(Math.round(hi))}`;
 const twd=(lo,hi)=>!rateValid?"Por favor ingresa un tipo de cambio válido":Math.round(lo*rate)===Math.round(hi*rate)?`Aprox. NT$${money(Math.round(lo*rate))}`:`Aprox. NT$${money(Math.round(lo*rate))}–${money(Math.round(hi*rate))}`;
 let hotelLow=0,hotelHigh=0;
 document.querySelector('#lodging-breakdown').innerHTML=`<table><caption>Estimación de alojamiento ciudad por ciudad por persona, compartiendo habitaciones dobles</caption><thead><tr><th>Ciudad/número de noches</th><th>por habitación por noche</th><th>Alojamiento subtotal por persona</th></tr></thead><tbody>${cities.map(city=>{const [lo,hi]=hotelRates[city.id][mode],low=lo*city.nights*rooms/n,high=hi*city.nights*rooms/n;hotelLow+=low;hotelHigh+=high;return `<tr><td>${city.name} · ${city.nights} noches</td><td>${range(lo,hi)}</td><td>${range(low,high)}</td></tr>`;}).join('')}</tbody></table>`;
 let transportLow=0,transportHigh=0;
 document.querySelector('#transport-breakdown').innerHTML=`<table><caption>Transporte por persona: tren directo Sevilla-Granada, sin parada en Córdoba ni tasa de almacenamiento. El transporte del Duero está incluido en el tour. Reemplace los costos del traslado local y del autocar transfronterizo si elige un traslado privado.</caption><thead><tr><th>Viaje / artículo</th><th>costo por persona</th></tr></thead><tbody>${transportCosts.map(([name,type,lo,hi])=>{transportLow+=lo;transportHigh+=hi;return `<tr><td>${name}<small>${type}</small></td><td>${range(lo,hi)}</td></tr>`;}).join('')}<tr><td>Autobús transfronterizo Faro→Sevilla<small>Valor de planificación, ajustado según la tarifa de autobús real</small></td><td>€${money(regional)}</td></tr></tbody></table>`;
 transportLow+=regional;transportHigh+=regional;
 const meals=[[20,30],[30,40],[40,60]][mode],tickets=[[230,330],[270,380],[340,480]][mode];
 const costs=[[hotelLow,hotelHigh],[meals[0]*19,meals[1]*19],[transportLow,transportHigh],tickets,[douro,douro],[benagil,benagil]];
 const lo=costs.reduce((s,v)=>s+v[0],0),hi=costs.reduce((s,v)=>s+v[1],0);
 document.querySelector('#total').textContent=range(lo,hi);document.querySelector('#total-twd').textContent="Gastos locales por persona "+twd(lo,hi);
 document.querySelector('#room-note').textContent=`${n} ${n===1?"viajero":"viajeros"} · ${rooms} ${rooms===1?"habitación":"habitaciones"} · 18 noches de hotel${n%2?' (el viajero sin acompañante paga una habitación completa)':''}`;
 document.querySelector('#budget-items').innerHTML=costs.map((v,i)=>`<div><span>${["Alojamiento · 18 noches en total","Comidas · 19 días en Europa","Transporte · Interurbano, transfronterizo y local","Entradas a atracciones y experiencia urbana.","Excursión de un día al valle del Duero (transporte de ida y vuelta incluido)","Paseo en barco por Benagil (traslados aparte)"][i]}</span><span class="cost-values"><b>${range(...v)}</b><small>${twd(...v)}</small></span></div>`).join('');
 const low=lo*rate+airfare,high=hi*rate+airfare;
 document.querySelector('#trip-total-twd').textContent=rateValid&&airValid?`Aprox. NT$${money(Math.round(low))}–${money(Math.round(high))}`:"Por favor confirme el tipo de cambio y el presupuesto del boleto aéreo internacional.";
 document.querySelector('#trip-reserve-twd').textContent=rateValid&&airValid?`Incluyendo 15% de contingencia: Aprox. NT$${money(Math.round(low*1.15))}–${money(Math.round(high*1.15))}`:'';
}
['budget-style','travelers','exchange-rate','airfare','regional-flight','douro-tour','benagil-tour'].forEach(id=>document.getElementById(id).addEventListener(id==='budget-style'?'change':'input',budget));budget();
const tasks=["Confirmar vuelos con entrada a Oporto y salida de Barcelona, con llegada el 12 de septiembre y el 1 de octubre respectivamente.","Confirme la validez del pasaporte y las condiciones sin visa Schengen, y consulte las últimas regulaciones ETIAS/EES antes de la salida.","Reserva 18 noches con cancelación gratuita; consultar plazos y zonas horarias","Reserve primero el Palacio de la Alhambra, luego reserve entradas para la Sagrada Familia, el Parque Güell, el Palacio Real y otras entradas","Confirmar los trenes directos, el autobús transfronterizo o traslado privado desde el Algarve, la excursión al Duero y el paseo en barco por Benagil","Preparar seguro de viaje, internet, adaptadores y buen calzado para caminar.","Prepare una bandolera con cremallera o una riñonera oculta (con el pasaporte original pegado al cuerpo), guarde su foto de pasaporte en su teléfono y guarde una fotocopia, y tenga cuidado con los carteristas en Barcelona.","Reserva una entrada para la Sagrada Familia que incluye un guía turístico en directo, descarga la aplicación oficial de audioguía china antes de la salida y utiliza auriculares"];
let checked=[];try{const saved=JSON.parse(localStorage.getItem('iberia-checklist-v8')||'[]');if(Array.isArray(saved))checked=saved.filter(v=>Number.isInteger(v)&&v>=0&&v<tasks.length);}catch{}
document.querySelector('#checklist').innerHTML=tasks.map((t,i)=>`<label class="check"><input type="checkbox" value="${i}" ${checked.includes(i)?'checked':''}><span>${t}</span></label>`).join('');
function progress(){document.querySelector('#check-progress').textContent=`Artículo preparado ${document.querySelectorAll('#checklist input:checked').length} / ${tasks.length}`;}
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
 const source=document.querySelector('#photo-source');source.href=p.source;source.textContent=p.license+"· Fuente de la imagen";
 const license=document.querySelector('#photo-license');license.href=p.licenseUrl||p.source;license.textContent="Términos de licencia ↗";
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
const pageTitles={flights:"Comparar vuelos",home:"Diario de viaje de Conejito",route:"Ruta",itinerary:"Itinerario diario",comparison:"Comparación",budget:"Presupuesto",prepare:"Antes de viajar"};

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
 if(day<0)card.innerHTML=`<p>Aún queda tiempo antes de la salida</p><strong>${-day}<small>dias</small></strong><p>2027/9/11 partió, 10/1 se fue a casa</p>`;
 else if(day<plan.length){card.innerHTML=`<p>Hoy es el día de viaje ${day+1} días</p><strong class="today">${escapeHTML(plan[day][1])}</strong><button type="button">Ver el itinerario de hoy</button>`;card.querySelector('button').addEventListener('click',()=>openOnItinerary('all',`[día-datos="${day}"]`));}
 else card.innerHTML='<p>El viaje ha terminado</p><strong class="today">¡Bienvenido a casa!</strong><p>Las fotos y el itinerario de cada día siguen aquí.</p>';
 const boxes=[...document.querySelectorAll('#checklist input')],done=boxes.filter(b=>b.checked).length,next=boxes.find(b=>!b.checked),pct=Math.round(done/boxes.length*100);
 document.querySelector('#prep-bar').style.width=pct+'%';
 document.querySelector('#next-card').innerHTML=`<span class="next-label">${next?"Lo siguiente a preparar":"Todo listo"}</span><strong>${next?escapeHTML(next.nextElementSibling.textContent):"El equipaje está cerrado y listo para viajar."}</strong><span class="next-bar"><i style="width:${pct}%"></i></span><small>Artículo ${done} / ${boxes.length} completado</small>`;
}
document.querySelector('#checklist').addEventListener('change',homeBoard);homeBoard();

// Budget: one-tap style picker, +/- traveller buttons and a total that stays in view on phones.
const styleSelect=document.querySelector('#budget-style'),peopleField=document.querySelector('#travelers');
const picker=document.createElement('div');picker.className='style-picker';picker.setAttribute('role','group');picker.setAttribute('aria-label',"your travel pace");
picker.innerHTML=[['simple',"Económico"],['comfort',"Confort"],['treat',"Con un capricho"]].map(([v,t])=>`<button type="button" data-style="${v}">${t}</button>`).join('');
styleSelect.after(picker);
const syncBudget=()=>{
 picker.querySelectorAll('button').forEach(b=>{const on=b.dataset.style===styleSelect.value;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
 document.querySelector('#mini-total').textContent=document.querySelector('#trip-total-twd').textContent;
};
picker.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;styleSelect.value=b.dataset.style;styleSelect.dispatchEvent(new Event('change',{bubbles:true}));});
[['before',-1,"una persona menos",'−'],['after',1,"Añadir una persona más",'＋']].forEach(([where,step,label,text])=>{
 const b=document.createElement('button');b.type='button';b.className='step-btn';b.setAttribute('aria-label',label);b.textContent=text;
 b.addEventListener('click',()=>{peopleField.value=Math.min(20,Math.max(1,(Number(peopleField.value)||1)+step));peopleField.dispatchEvent(new Event('input',{bubbles:true}));});
 peopleField[where](b);
});
document.querySelector('#budget').addEventListener('input',syncBudget);document.querySelector('#budget').addEventListener('change',syncBudget);syncBudget();

// Every day has its own address (#day-08): opening a day puts it in the address bar, and a shared link opens that day.
document.querySelector('#days').addEventListener('toggle',e=>{const d=e.target;if(!d.matches?.('details[data-day]'))return;if(d.open)history.replaceState(null,'','#'+d.id);else if(location.hash==='#'+d.id)history.replaceState(null,'','#itinerary');},true);
function openDayFromHash(){const m=location.hash.match(/^#day-(\d+)$/);if(!m)return;const i=+m[1]-1;if(!plan[i])return;const c=plan[i][0],want=c==='return'?'transit':c;if(document.querySelector('.filters .active')?.dataset.city!==want){render(want);showPage();}const el=document.getElementById('day-'+m[1]);if(el?.tagName==='DETAILS')el.open=true;const go=()=>{centreChip();el?.scrollIntoView({behavior:'instant'});};requestAnimationFrame(go);setTimeout(go,350);}
addEventListener('hashchange',openDayFromHash);openDayFromHash();addEventListener('load',()=>{if(/^#day-\d+$/.test(location.hash))setTimeout(openDayFromHash,50);});
document.querySelector('#days').addEventListener('click',async e=>{const b=e.target.closest('[data-share]');if(!b)return;const url=location.origin+location.pathname+'#'+b.dataset.share;const label=b.textContent;try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)await navigator.share({url});else{try{await navigator.clipboard.writeText(url);}catch(_){const t=document.createElement('textarea');t.value=url;t.setAttribute('readonly','');t.style.cssText='position:fixed;opacity:0';document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();if(!ok)throw _;}b.textContent='✓ Enlace copiado';setTimeout(()=>b.textContent=label,1800);}}catch(err){if(err.name!=='AbortError'){b.textContent='Copia la barra de direcciones';setTimeout(()=>b.textContent=label,2500);}}});
