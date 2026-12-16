import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const script=await readFile('language-switch.js','utf8');
const routes={'zh-Hant':'',en:'en/',es:'es/'};
for(const current of Object.keys(routes))for(const target of Object.keys(routes)){
 let change,navigated,saved={travelers:'3',airfare:'28000'};
 const storage={getItem:()=>JSON.stringify(saved),setItem:(key,value)=>{assert.equal(key,'iberia-budget-language');saved=JSON.parse(value);}};
 const fields={travelers:{value:'2'},airfare:{value:'30000'}};
 const picker={value:target,addEventListener:(event,handler)=>{assert.equal(event,'change');change=handler;}};
 vm.runInNewContext(script,{document:{documentElement:{lang:current},getElementById:id=>id==='language-switch'?picker:fields[id]},sessionStorage:storage,location:{hash:'#budget',assign:url=>navigated=url}});
 assert.equal(fields.travelers.value,'3');assert.equal(fields.airfare.value,'28000');
 fields.travelers.value='4';change();
 assert.equal(saved.travelers,'4');assert.equal(navigated,(current==='zh-Hant'?'./':'../')+routes[target]+'#budget');
}
for(const[lang,prefix]of Object.entries(routes)){
 const html=await readFile(prefix+'index.html','utf8');
 assert(html.includes(`lang="${lang}"`));assert(html.includes(`<option value="${lang}" selected>`));
 for(const other of Object.keys(routes))assert(html.includes(`hreflang="${other}"`));
}
console.log('Passed all nine language routes, section preservation, budget restore/save and selected language metadata.');
