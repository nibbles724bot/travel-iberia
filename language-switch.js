// Preserve the current section and budget inputs when changing language.
const languageLink=document.getElementById('language-switch');
const budgetFieldIds=['budget-style','travelers','airfare','regional-flight','douro-tour','benagil-tour','exchange-rate'];
try{const saved=JSON.parse(sessionStorage.getItem('iberia-budget-language')||'null');if(saved&&typeof saved==='object')for(const id of budgetFieldIds){const field=document.getElementById(id);if(field&&typeof saved[id]==='string')field.value=saved[id];}}catch{}
function updateLanguageLink(){if(languageLink)languageLink.href=(document.documentElement.lang==='en'?'../':'en/')+location.hash;}
updateLanguageLink();addEventListener('hashchange',updateLanguageLink);
languageLink?.addEventListener('click',()=>{try{const values={};for(const id of budgetFieldIds)values[id]=document.getElementById(id)?.value||'';sessionStorage.setItem('iberia-budget-language',JSON.stringify(values));}catch{}});
