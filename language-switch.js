// Keep the current section and budget settings across all three languages.
const languagePicker=document.getElementById('language-switch');
const budgetFieldIds=['budget-style','travelers','airfare','regional-flight','douro-tour','benagil-tour','exchange-rate'];
try{const saved=JSON.parse(sessionStorage.getItem('iberia-budget-language')||'null');if(saved&&typeof saved==='object')for(const id of budgetFieldIds){const field=document.getElementById(id);if(field&&typeof saved[id]==='string')field.value=saved[id];}}catch{}
languagePicker?.addEventListener('change',()=>{
 const routes={'zh-Hant':'',en:'en/',es:'es/'};
 if(!Object.hasOwn(routes,languagePicker.value))return;
 try{const values={};for(const id of budgetFieldIds)values[id]=document.getElementById(id)?.value||'';sessionStorage.setItem('iberia-budget-language',JSON.stringify(values));}catch{}
 const base=document.documentElement.lang==='zh-Hant'?'./':'../';
 location.assign(base+routes[languagePicker.value]+location.hash);
});
