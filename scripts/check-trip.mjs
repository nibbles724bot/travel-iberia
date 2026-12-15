import {readFile,access} from 'node:fs/promises';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const context={};vm.createContext(context);
await Promise.all(['places.js','trip-data.js'].map(async file=>{vm.runInContext(await readFile(file,'utf8'),context);}));
vm.runInContext('this.data={cities,plan,dayPlaces,dayEffort,bookingCatalog,bookingDays,hotelRates,transportCosts,places};',context);
const {cities,plan,dayPlaces,dayEffort,bookingCatalog,bookingDays,places}=context.data;
assert.deepEqual(Array.from(cities,c=>c.id),['porto','lisbon','algarve','seville','granada','madrid','barcelona']);
assert.equal(cities.reduce((sum,c)=>sum+c.nights,0),18);
for(const list of [plan,dayPlaces,dayEffort,bookingDays])assert.equal(list.length,21);
assert.equal(plan[0][0],'transit');assert.equal(plan[20][0],'return');
for(const [i,city]of cities.entries())assert.equal(plan.filter(d=>d[0]===city.id).length,city.nights+(i===cities.length-1?1:0));
for(const city of cities){const indices=plan.map((day,index)=>day[0]===city.id?index:-1).filter(index=>index>=0);const date=index=>{const d=new Date(Date.UTC(2027,8,11+index));return `${String(d.getUTCMonth()+1).padStart(2,'0')}.${String(d.getUTCDate()).padStart(2,'0')}`;};assert.equal(city.dates,`${date(indices[0])} — ${date(indices.at(-1))}`);}
assert(plan[3][1].includes('杜羅河谷'));assert(plan[6][1].includes('辛特拉'));assert(plan[8][1].includes('貝納吉爾'));assert(plan[9][4].includes('完全不排景點'));assert(plan[9][3].includes('2.5–4'));assert(plan[11][1].includes('直達格拉納達'));assert(plan[12][1].includes('阿爾罕布拉'));assert(plan[13][5].includes('預設不進皇宮'));assert(plan[14][2].includes('馬德里王宮'));assert.equal(new Date(Date.UTC(2027,8,22)).getUTCDay(),3);assert(plan[11][5].includes('ALSA 塞維亞→格拉納達巴士'));assert(plan[17][2].includes('09:00–10:30'));assert(plan[4][2].includes('早上班次'));assert(plan[3][5].includes('週二'));
for(const ids of dayPlaces)for(const id of ids){assert(places[id],id);assert(places[id].license,id);await access(places[id].image);}
for(const ids of bookingDays)for(const id of ids){assert(bookingCatalog[id],id);assert(bookingCatalog[id][1].startsWith('https://'));}
const html=await readFile('index.html','utf8'),source=await readFile('app.js','utf8');
assert(html.includes('當地餐飲按 19 天'));assert(!html.includes('餐飲按 20 天'));assert(!html.includes('id="group-total"'));
const nodes={};const get=selector=>{assert(selector.startsWith('#'));assert(html.includes(`id="${selector.slice(1)}"`),`Missing DOM: ${selector}`);return nodes[selector]??={value:'',textContent:'',innerHTML:'',setCustomValidity(value){this.validityMessage=value;}};};
for(const[id,value]of Object.entries({travelers:'2','exchange-rate':'36.2',airfare:'30000','regional-flight':'30','douro-tour':'120','benagil-tour':'40','budget-style':'comfort'}))get('#'+id).value=value;
context.document={querySelector:get,getElementById:id=>get('#'+id)};
vm.runInContext(source.slice(source.indexOf('function money('),source.indexOf("['budget-style'"))+';this.calculate=budget;',context);
context.calculate();
assert.equal(get('#total').textContent,'€2,560–3,823');assert.equal(get('#trip-total-twd').textContent,'約 NT$122,654–168,393');
assert.equal((get('#lodging-breakdown').innerHTML.match(/<tr>/g)||[]).length,8);assert.equal((get('#transport-breakdown').innerHTML.match(/<tr>/g)||[]).length,19);
get('#regional-flight').value='80';context.calculate();assert.equal(get('#total').textContent,'€2,610–3,873');
get('#regional-flight').value='30';get('#douro-tour').value='150';context.calculate();assert.equal(get('#total').textContent,'€2,590–3,853');
get('#douro-tour').value='120';get('#benagil-tour').value='60';context.calculate();assert.equal(get('#total').textContent,'€2,580–3,843');get('#benagil-tour').value='40';get('#travelers').value='3';context.calculate();assert.equal(get('#total').textContent,'€2,967–4,446');assert(get('#room-note').textContent.includes('2 間房'));
for(const mode of ['simple','comfort','treat']){get('#budget-style').value=mode;context.calculate();assert(!get('#total').textContent.includes('NaN'));}
get('#regional-flight').value='';context.calculate();assert(get('#extras-error').textContent);assert.equal(get('#total').textContent,'—');
get('#regional-flight').value='30';get('#exchange-rate').value='';context.calculate();assert.equal(get('#trip-total-twd').textContent,'請確認匯率與國際機票預算');
get('#travelers').value='0';context.calculate();assert(get('#people-error').textContent);assert.equal(get('#total').textContent,'—');
console.log('Passed route dates/counts, photo/license coverage, booking links, city lodging, transport rows, airfare/tour changes, odd traveler counts, and invalid inputs.');

assert(!dayPlaces[7].includes('benagil'));assert(dayPlaces[8].includes('benagil'));assert(!bookingDays.flat().includes('cordoba'));assert.deepEqual(Array.from(bookingDays[13]),['prado']);assert.deepEqual(Array.from(bookingDays[14]),['royal-madrid']);assert(bookingDays[16].includes('palau'));assert(!bookingDays[18].includes('palau'));assert(bookingDays[18].includes('batllo'));assert(html.includes('約 60–90 天'));assert(html.includes('約 2027/6/28'));assert(html.includes('09:00–10:30'));
