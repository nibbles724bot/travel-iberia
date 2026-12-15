import {readFile,access} from 'node:fs/promises';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import path from 'node:path';
async function load(prefix){
 const c={};vm.createContext(c);for(const f of ['places.js','trip-data.js'])vm.runInContext(await readFile(prefix+f,'utf8'),c);
 vm.runInContext('this.data={cities,plan,dayPlaces,dayEffort,bookingCatalog,bookingDays,hotelRates,transportCosts,cityStories};',c);return c;
}
const zh=await load(''),en=await load('en/');
const plain=v=>JSON.parse(JSON.stringify(v));
for(const key of ['hotelRates','bookingDays','dayPlaces'])assert.deepEqual(plain(en.data[key]),plain(zh.data[key]),key);
assert.equal(en.data.plan.length,21);
assert.deepEqual(Array.from(en.data.plan,d=>d[0]),Array.from(zh.data.plan,d=>d[0]));
assert.deepEqual(Array.from(en.data.cities,c=>[c.id,c.nights,c.dates]),Array.from(zh.data.cities,c=>[c.id,c.nights,c.dates]));
assert.deepEqual(plain(en.data.transportCosts.map(r=>r.slice(2))),plain(zh.data.transportCosts.map(r=>r.slice(2))));
for(const[id,row]of Object.entries(zh.data.bookingCatalog))assert.equal(en.data.bookingCatalog[id][1],row[1],id);
const html=await readFile('en/index.html','utf8');assert(html.includes('lang="en"'));assert(html.includes('hreflang="zh-Hant"'));
for(const m of html.matchAll(/(?:src|href)="([^"#]+)"/g)){
 const url=m[1].split('?')[0].split('#')[0];if(/^(https?:|data:|mailto:|tel:)/.test(url))continue;await access(path.resolve('en',decodeURIComponent(url)));
}
async function initBudget(c,prefix){
 const nodes={};const get=s=>nodes[s]??={value:'',textContent:'',innerHTML:'',setCustomValidity(v){this.validityMessage=v;}};
 c.document={querySelector:get,getElementById:id=>get('#'+id)};
 const source=await readFile(prefix+'app.js','utf8');
 vm.runInContext(source.slice(source.indexOf('function money('),source.indexOf("['budget-style'"))+';this.calculate=budget;',c);
 return get;
}
const zg=await initBudget(zh,''),eg=await initBudget(en,'en/');
for(const mode of ['simple','comfort','treat'])for(const travelers of ['1','2','3']){
 for(const get of [zg,eg])for(const[k,v]of Object.entries({travelers,'budget-style':mode,'exchange-rate':'36.2',airfare:'30000','regional-flight':'30','douro-tour':'120','benagil-tour':'40'}))get('#'+k).value=v;
 zh.calculate();en.calculate();
 for(const id of ['total','total-twd','trip-total-twd','trip-reserve-twd'])assert.deepEqual(eg('#'+id).textContent.match(/[\d,]+(?:\.\d+)?/g),zg('#'+id).textContent.match(/[\d,]+(?:\.\d+)?/g),`${mode}/${travelers}/${id}`);
}
for(const c of [zh,en]){
 c.escapeHTML=v=>String(v??'');c.optimizedPhoto=p=>p.image;c.placeMapUrl=p=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.title);c.portoTransport=()=>'<transport-guide />';c.document.getElementById=()=>({innerHTML:'<map />'});
 const source=await readFile(c===en?'en/app.js':'app.js','utf8');vm.runInContext(source.slice(source.indexOf('function cityStory('),source.indexOf('const flightChapter='))+';this.story=cityStory;',c);
 assert.equal(c.story('porto',null),'');assert(c.story('porto',1).includes('<transport-guide />'));
 assert(c.story('porto',2).includes('<map />'));assert(c.story('lisbon',5).includes('<map />'));assert(c.story('seville',10).includes('<map />'));assert(c.story('madrid',13).includes('Palacio de Cristal'));assert(!c.story('madrid',14).includes('Palacio de Cristal'));
}
console.log('Passed English route, booking links, local assets, day-specific stories and bilingual budget parity.');
