import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
for(const [prefix,lang]of [['','zh-Hant'],['en/','en'],['es/','es']]){
 const listeners={},elements={},c={};vm.createContext(c);
 for(const f of ['places.js','trip-data.js'])vm.runInContext(fs.readFileSync(prefix+f,'utf8'),c);
 const button=()=>({addEventListener(){}});
 const make=()=>({innerHTML:'',id:'',setAttribute(){},querySelector:()=>button(),querySelectorAll:()=>[],addEventListener(){},showModal(){},close(){}});
 const detail=(day,open)=>({dataset:{day:String(day)},open});let details=[detail(1,true),detail(2,false)],city='porto';
 elements.travelers={value:'2'};elements['trip-total-twd']={textContent:'NT$123,016–169,732'};elements['print-options-trigger']=button();
 c.document={documentElement:{lang},body:{dataset:{},append(...nodes){for(const n of nodes)elements[n.id]=n;}},createElement:make,getElementById:id=>elements[id],querySelector:()=>({dataset:{city}}),querySelectorAll:()=>details};
 c.window={addEventListener:(name,fn)=>listeners[name]=fn,print(){}};
 c.escapeHTML=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
 c.render=next=>{city=next;details=[detail(1,false),detail(2,false)];};
 vm.runInContext(fs.readFileSync('print-options.js','utf8'),c);
 const summary=vm.runInContext('buildSimplePrint()',c);assert.equal((summary.match(/<tr>/g)||[]).length,22);assert(!summary.includes('<img'));assert(summary.includes(lang==='es'?'11/9':'9/11'));assert(summary.includes(lang==='es'?'1/10':'10/1'));assert(summary.includes(lang==='zh-Hant'?'音樂宮':'Palau'));
 c.document.body.dataset.printMode='simple';listeners.beforeprint();assert(elements['simple-print'].innerHTML.includes('<table>'));assert.equal(city,'porto');listeners.afterprint();assert.equal(elements['simple-print'].innerHTML,'');assert.equal(details[0].open,true);assert.equal(details[1].open,false);
 listeners.beforeprint();assert.equal(city,'all');assert(details.every(d=>d.open));listeners.afterprint();assert.equal(city,'porto');assert.equal(details[0].open,true);assert.equal(details[1].open,false);assert.equal(c.document.body.dataset.printMode,undefined);
}
console.log('Passed all three print languages, all 21 summary days, photo-free compact output and post-print state restoration.');
