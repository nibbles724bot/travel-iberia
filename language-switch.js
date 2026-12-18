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

// A friendlier language menu: a rounded button that opens a small card, built over the plain select (kept for no-JS use).
if(languagePicker&&typeof languagePicker.insertAdjacentElement==='function'){
 const pageLang=document.documentElement.lang,notes={'zh-Hant':['繁體中文','英文','西班牙文'],en:['Traditional Chinese','English','Spanish'],es:['Chino tradicional','Inglés','Español']}[pageLang]||[];
 const langs=[{value:'zh-Hant',short:'中文',name:'繁體中文'},{value:'en',short:'EN',name:'English'},{value:'es',short:'ES',name:'Español'}].map((l,i)=>({...l,note:notes[i]===l.name?'':notes[i]||''}));
 const current=langs.find(l=>l.value===languagePicker.value)||langs[0];
 const globe='<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
 const wrap=document.createElement('div');wrap.className='lang-menu';
 wrap.innerHTML=`<button type="button" class="lang-button" aria-haspopup="true" aria-expanded="false" aria-label="${languagePicker.getAttribute('aria-label')}: ${current.name}">${globe}<span>${current.short}</span><svg class="lang-caret" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="m2 4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><ul class="lang-list" role="menu" hidden>${langs.map(l=>`<li role="none"><button type="button" role="menuitemradio" aria-checked="${l===current}" data-lang="${l.value}" lang="${l.value}"><span><b>${l.name}</b>${l.note?`<small>${l.note}</small>`:''}</span>${l===current?'<i aria-hidden="true">✓</i>':''}</button></li>`).join('')}</ul>`;
 languagePicker.insertAdjacentElement('afterend',wrap);languagePicker.hidden=true;
 const btn=wrap.querySelector('.lang-button'),list=wrap.querySelector('.lang-list'),items=[...list.querySelectorAll('[data-lang]')];
 const setOpen=open=>{list.hidden=!open;btn.setAttribute('aria-expanded',String(open));wrap.classList.toggle('open',open);if(open)(items.find(i=>i.getAttribute('aria-checked')==='true')||items[0]).focus();};
 btn.addEventListener('click',()=>setOpen(list.hidden));
 items.forEach(i=>i.addEventListener('click',()=>{setOpen(false);if(i.dataset.lang===current.value)return btn.focus();languagePicker.value=i.dataset.lang;languagePicker.dispatchEvent(new Event('change'));}));
 list.addEventListener('keydown',e=>{const k=items.indexOf(document.activeElement);if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();items[(k+(e.key==='ArrowDown'?1:items.length-1))%items.length].focus();}});
 document.addEventListener('click',e=>{if(!wrap.contains(e.target))setOpen(false);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!list.hidden){setOpen(false);btn.focus();}});
}
