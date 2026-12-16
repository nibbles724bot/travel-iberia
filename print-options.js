// One print chooser for all three languages. Ctrl/Cmd+P defaults to the full journal.
const printEnglish=document.documentElement.lang==='en';
const printSpanish=document.documentElement.lang==='es';
const printLabels=printSpanish?{
 title:'Imprimir el diario',intro:'Elige cuánto detalle quieres llevar contigo.',
 full:'Versión completa',fullNote:'Detalles diarios, fotos, mapas, reservas y presupuesto.',
 simple:'Versión sencilla',simpleNote:'Resumen de los 21 días con ciudades y lugares destacados, sin fotos.',
 close:'Cerrar',summary:'Iberia · Itinerario resumido',date:'Fecha',city:'Ciudad',plan:'Lo más destacado del día',
 note:'Incluye visitas opcionales y sujetas a condiciones. Consulta los horarios de reserva y las restricciones en la versión completa.',budget:'Presupuesto por persona · Configuración actual',people:'Viajeros'
}:printEnglish?{
 title:'Print your journal',intro:'Choose the amount of detail you want to take with you.',
 full:'Full version',fullNote:'Daily details, photos, maps, booking notes and budgets.',
 simple:'Simple version',simpleNote:'A compact 21-day overview with cities and key sights; no photos.',
 close:'Close',summary:'Iberia · Simple itinerary',date:'Date',city:'City',plan:'Daily highlights',
 note:'Includes optional stops and conditional visits. See the full journal for booking times and access restrictions.',budget:'Per-person budget · Current settings',people:'Travellers'
}:{
 title:'列印旅行手帳',intro:'依需要選擇要帶走的內容。',
 full:'完整版',fullNote:'每日細節、照片、地圖、預約提醒與預算。',
 simple:'簡易版',simpleNote:'21 天日期、城市與重點景點；省略照片與長篇說明。',
 close:'關閉',summary:'伊比利旅行 · 簡易行程',date:'日期',city:'城市',plan:'當日重點',
 note:'含選配與有條件中停；預約時段及開放限制請看完整版。',budget:'每人預算 · 依目前試算設定',people:'同行人數'
};
const printChooser=document.createElement('dialog');printChooser.className='print-chooser';printChooser.id='print-chooser';printChooser.setAttribute('aria-labelledby','print-chooser-title');
printChooser.innerHTML=`<button class="print-chooser-close" type="button" aria-label="${printLabels.close}">×</button><h2 id="print-chooser-title">${printLabels.title}</h2><p>${printLabels.intro}</p><div class="print-choices"><button type="button" data-print-version="full"><strong>${printLabels.full}</strong><span>${printLabels.fullNote}</span></button><button type="button" data-print-version="simple"><strong>${printLabels.simple}</strong><span>${printLabels.simpleNote}</span></button></div>`;
const simplePrint=document.createElement('section');simplePrint.id='simple-print';simplePrint.setAttribute('aria-label',printLabels.summary);
document.body.append(printChooser,simplePrint);
document.getElementById('print-options-trigger').addEventListener('click',()=>printChooser.showModal());
printChooser.querySelector('.print-chooser-close').addEventListener('click',()=>printChooser.close());
printChooser.addEventListener('click',event=>{if(event.target===printChooser)printChooser.close();});
printChooser.querySelectorAll('[data-print-version]').forEach(button=>button.addEventListener('click',()=>{
 document.body.dataset.printMode=button.dataset.printVersion;printChooser.close();window.print();
}));
function buildSimplePrint(){
 const international={transit:printSpanish?'Taipéi → Portugal':printEnglish?'Taipei → Portugal':'台北 → 葡萄牙',return:printSpanish?'Taiwán':printEnglish?'Taiwan':'台灣'};
 const rows=plan.map((day,index)=>{
  const date=new Date(Date.UTC(2027,8,11+index)),city=cities.find(c=>c.id===day[0]);
  const sights=(dayPlaces[index]||[]).map(id=>places[id]?.name).filter(Boolean);
  return `<tr><th scope="row"><small>${printSpanish?'DÍA':'DAY'} ${String(index+1).padStart(2,'0')}</small>${printSpanish?date.getUTCDate()+'/'+(date.getUTCMonth()+1):(date.getUTCMonth()+1)+'/'+date.getUTCDate()}</th><td>${escapeHTML(city?.name||international[day[0]]||'')}</td><td><strong>${escapeHTML(day[1])}</strong>${sights.length?`<p>${sights.map(escapeHTML).join(' · ')}</p>`:''}</td></tr>`;
 }).join('');
 return `<h1>${printLabels.summary}</h1><p>${printSpanish?'11/9–1/10/2027':'2027/9/11–10/1'} · ${cities.map(c=>escapeHTML(c.name)).join(' → ')}</p><p>${printLabels.people}: ${escapeHTML(document.getElementById('travelers').value)} · ${printLabels.budget}: ${escapeHTML(document.getElementById('trip-total-twd').textContent)}</p><table><thead><tr><th scope="col">${printLabels.date}</th><th scope="col">${printLabels.city}</th><th scope="col">${printLabels.plan}</th></tr></thead><tbody>${rows}</tbody></table><p class="simple-print-note">${printLabels.note}</p>`;
}
function printDetailKey(detail){
 const day=detail.dataset.day;
 if(day!==undefined)return 'day:'+day;
 return (detail.closest('.city-chapter')?.querySelector('h3')?.textContent||'')+'|'+(detail.querySelector('summary')?.textContent||'').trim();
}
let printSnapshot=null;
window.addEventListener('beforeprint',()=>{
 if(printSnapshot)return;
 printSnapshot={city:document.querySelector('[data-city].active')?.dataset.city||'all',open:new Map([...document.querySelectorAll('details')].map(d=>[printDetailKey(d),d.open]))};
 if(document.body.dataset.printMode==='simple')simplePrint.innerHTML=buildSimplePrint();
 else{document.body.dataset.printMode='full';render('all');document.querySelectorAll('details').forEach(d=>d.open=true);}
});
window.addEventListener('afterprint',()=>{
 if(printSnapshot){render(printSnapshot.city);document.querySelectorAll('details').forEach(d=>{d.open=printSnapshot.open.get(printDetailKey(d))||false;});printSnapshot=null;}
 delete document.body.dataset.printMode;simplePrint.innerHTML='';
});
