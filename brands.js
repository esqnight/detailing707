'use strict';
const vehicleBrands = {
  Toyota: '<ellipse cx="32" cy="18" rx="22" ry="14"/><ellipse cx="32" cy="18" rx="6" ry="13.5"/><ellipse cx="32" cy="12" rx="17.5" ry="7.5"/>',
  BMW: '<circle cx="32" cy="18" r="16" stroke-width="1.5"/><circle cx="32" cy="18" r="10" stroke-width="1"/><path fill="currentColor" stroke="none" d="M32 18H22a10 10 0 0 1 10-10v10h10a10 10 0 0 1-10 10Z"/><g fill="currentColor" stroke="none" font-family="Arial,sans-serif" font-weight="bold" font-size="5" text-anchor="middle"><text x="32" y="7" transform="rotate(-42 32 18)">B</text><text x="32" y="7">M</text><text x="32" y="7" transform="rotate(42 32 18)">W</text></g>',
  'Mercedes-Benz':'<circle cx="32" cy="18" r="15.8" stroke-width="1.8"/><path fill="currentColor" stroke="none" d="M32 2L34 17L46 26L32 20L18 26L30 17Z"/>',
  Audi: [14,26,38,50].map(x=>'<circle cx="'+x+'" cy="18" r="9.4"/>').join(''),
  Lexus:'<path d="M51 15C49 8 41 5 32 5C20 5 12 11 12 18S20 31 32 31Q46 31 51 23H29Q25 23 27 19L36 6" stroke-width="2.7"/><path fill="currentColor" stroke="none" d="M34 5Q17 23 27 24H50L49 21H31Q28 21 30 18L37 6Z"/>',
  Volkswagen:'<circle cx="32" cy="18" r="15.6"/><path d="M26 4L32 16L38 4M17 13L26 30L31.5 19H32.5L38 30L47 13" stroke-width="3"/>',
  Kia:'<path stroke="none" fill="currentColor" d="M4 23L14 17V10H19V14L26 10H34V20L48 10H58V14L50 20L58 26H50L43 20L51 14H49L33 26H29V14H27L19 19V26H14V22L4 28Z"/>',
  Nissan:'<path d="M18 12A15 15 0 0 1 46 12M18 24A15 15 0 0 0 46 24M11 12H18M46 12H53M11 24H18M46 24H53"/><text x="32" y="21" fill="currentColor" stroke="none" font-family="Arial,sans-serif" font-size="8.5" text-anchor="middle" font-weight="bold" letter-spacing="1">NISSAN</text>',
  '':'<path d="M22 18H42M32 8V28" stroke-linecap="round"/>'
};
function identifyBrand(value){
  const text=value.trim().toLowerCase();
  return Object.keys(vehicleBrands).find(name=>name && (text===name.toLowerCase()||text.startsWith(name.toLowerCase()+' ')))||'';
}
function chooseBrand(value,brand){
  const current=identifyBrand(value);
  if(current===brand)return value;
  return brand?brand+' ':'';
}
if(typeof module!=='undefined')module.exports={identifyBrand,chooseBrand};
else {
  const make=document.querySelector('#make');
  const panel=document.querySelector('#brands');
  const drafts=new Map();
  function sync(){
    const current=identifyBrand(make.value);
    for(const button of panel.children){
      const selected=button.dataset.brand===current && !!make.value.trim();
      button.setAttribute('aria-pressed',String(selected));
    }
  }
  for(const [name,logo] of Object.entries(vehicleBrands)){
    const button=document.createElement('button');
    button.type='button';
    button.dataset.brand=name;
    button.setAttribute('aria-label',name||'Другая марка');
    button.innerHTML='<svg aria-hidden="true" viewBox="0 0 64 36">'+logo+'</svg><span>'+(name==='Mercedes-Benz'?'Mercedes':name||'Другая')+'</span>';
    button.onclick=()=>{
      const old=identifyBrand(make.value);
      drafts.set(old,make.value);
      make.value=drafts.get(name)??chooseBrand(make.value,name);
      make.dispatchEvent(new Event('input',{bubbles:true}));
      if(!name)button.setAttribute('aria-pressed','true');
      make.focus();
      make.setSelectionRange(make.value.length,make.value.length);
    };
    panel.append(button);
  }
  make.addEventListener('input',sync);
  window.addEventListener('pageshow',sync);
  sync();
}
