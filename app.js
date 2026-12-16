'use strict';
const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s);
const address=studio.city+', ул. '+studio.street;
$('#address').textContent=address;
$('#location').textContent=studio.city+' · '+studio.street;
$('#map').href=studio.map;
all('[data-vk]').forEach(a=>a.href=studio.vk);
all('[data-phone]').forEach(a=>{
  a.href='tel:'+studio.phone.replace(/[^+0-9]/g,'');
  if(a.querySelector('span')) a.querySelector('span').textContent=studio.phone;
});
all('a[href^="https"]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'});
const menu=$('#menu');
function toggleMenu(open){
  menu.setAttribute('aria-expanded',open);
  $('#nav').classList.toggle('open',open);
}
menu.onclick=()=>{
  const open=menu.getAttribute('aria-expanded')!=='true';
  toggleMenu(open);
  if(open) $('#nav a').focus();
};
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('#nav').classList.contains('open')){toggleMenu(false);menu.focus()}
});

let chosen=[],service='film';
drawCar($('#car'));
const positions={hood:[225,-12],bumper:[12,0],wings:[236,159],lights:[90,134],mirrors:[367,-192]};
const notes = new Map();
function switchService(next){
  notes.set(service,$('#note').value);
  service=next;
  $('#note').value=notes.get(next)||'';
  $('#note').placeholder=service==='film'?'Например, часто езжу по трассе':'Опишите задачу';
}
function select(action){
  if(action==='custom' && picker.preset(chosen)==='custom') action=null;
  chosen=picker.change(chosen,action);
  switchService('film');
  render();
}
for(const [id,title] of Object.entries(zones)){
  const [x,y]=positions[id];
  const mark=document.createElement('button');
  mark.className='mark';
  mark.title=title;
  mark.setAttribute('aria-label',title);
  mark.style.left=(50+((x-450)*Math.sqrt(3)/2+y/2)/9.4)+'%';
  mark.style.top=(50+((450-x)/2+y*Math.sqrt(3)/2)/7.7)+'%';
  $('#model').append(mark);
  const item=document.createElement('button');
  item.textContent=title;
  $('#parts').append(item);
  for(const button of [mark,item]){
    button.dataset.part=id;
    button.onclick=()=>select(id);
    for(const event of ['pointerenter','pointerleave','focus','blur']){
      button.addEventListener(event,()=>all('.panel.'+id).forEach(p=>p.classList.toggle('lit',event==='pointerenter'||event==='focus')));
    }
  }
  all('.panel.'+id).forEach(p=>p.onclick=()=>select(id));
}
all('[data-set]').forEach(b=>b.onclick=()=>select(b.dataset.set));
$('#reset').onclick=()=>select('reset');
function invalidate(){
  $('#result').hidden=true;
  $('#status').textContent='';
}
function render(){
  invalidate();
  $('#count').textContent=chosen.length;
  all('[data-part]').forEach(b=>b.setAttribute('aria-pressed',chosen.includes(b.dataset.part)));
  all('.panel').forEach(p=>p.classList.toggle('active',chosen.some(id=>p.classList.contains(id))));
  all('[data-set]').forEach(b=>b.setAttribute('aria-pressed',picker.preset(chosen)===b.dataset.set));
  $('#selected').textContent=chosen.length?'Выбрано — '+picker.list(chosen):'Нужен совет мастера';
  $('#topic').textContent=services[service][1]+(service==='film'?' · '+(picker.list(chosen)||'Нужен совет мастера'):'');
}
for(const task of new Set(Object.values(services).map(s=>s[0]))){
  const details=document.createElement('details');
  details.open=task===services.film[0];
  details.innerHTML='<summary>'+task+'</summary>';
  for(const [id,[category,title,info]] of Object.entries(services)){
    if(task!==category) continue;
    const entry=document.createElement('div');
    entry.innerHTML='<h3>'+title+'</h3><p>'+info.replace(/(^|\s)(и|в|от|за|на|для) /gi,'$1$2 ')+'</p><a class="link" href="'+(id==='film'?'#pick':'#request')+'">'+(id==='film'?'Выбрать зоны':'Спросить мастера')+'</a>';
    entry.querySelector('a').onclick=()=>{switchService(id);render()};
    details.append(entry);
  }
  $('#catalog').append(details);
}
render();
$('#request').oninput=e=>{
  if(e.target.id!=='message')invalidate();
  else $('#status').textContent='';
};
$('#request').onsubmit=e=>{
  e.preventDefault();
  $('#message').value=picker.message(service,chosen,$('#make').value,$('#year').value,$('#note').value);
  $('#result').hidden=false;
  $('#result').focus({preventScroll:true});
  $('#result').scrollIntoView({block:'nearest'});
};
async function copyText(field,status){
  try{
    await navigator.clipboard.writeText(field.value??field.textContent);
    status.textContent='Скопировано';
  }catch{
    field.focus();
    if(field.select) field.select();
    else{
      const range=document.createRange();
      range.selectNodeContents(field);
      const selection=window.getSelection();
      selection.removeAllRanges();selection.addRange(range);
    }
    status.textContent='Текст выделен. Выберите «Копировать» в меню устройства.';
  }
}
$('#copy').onclick=()=>copyText($('#message'),$('#status'));
$('#copyAddress').onclick=()=>copyText($('#address'),$('#addressStatus'));

const hero=$('.plan'), canvas=$('canvas'), ctx=canvas.getContext('2d');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function platform(x=0,y=0){
  const rect=$('#model').getBoundingClientRect(),box=hero.getBoundingClientRect();
  const r=rect.width;
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.save();
  ctx.translate(rect.left-box.left+r/2+x,rect.top-box.top+rect.height/2+y);
  ctx.rotate(-Math.PI/6);
  ctx.scale(1,.61);
  const halo=ctx.createRadialGradient(0,0,0,0,0,r*.68);
  halo.addColorStop(0,'#8997a7');halo.addColorStop(.64,'#3b4652');halo.addColorStop(1,'#151c2400');
  ctx.fillStyle=halo;ctx.fillRect(-r,-r,r*2,r*2);
  for(const n of [.54,.548,.62]){
    ctx.beginPath();ctx.arc(0,0,r*n,0,Math.PI*2);
    ctx.strokeStyle=n===.54?'#abbfd05e':'#c6def51c';ctx.stroke();
  }
  for(let i=0;i<120;i++){
    ctx.rotate(Math.PI/60);
    ctx.fillStyle=i%5?'#b1c6df33':'#dce7f566';
    ctx.fillRect(r*.55,0,r*(i%5?.005:.014),1);
  }
  ctx.restore();
}
function resize(){canvas.width=hero.clientWidth;canvas.height=hero.clientHeight;platform()}
new ResizeObserver(resize).observe(hero);
resize();
hero.onpointermove=e=>{
  if(reduced.matches||e.pointerType!=='mouse')return;
  const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  platform(x*18,y*14);
  $('#car').style.setProperty('--shift',x*320+'px');
};
hero.onpointerleave=()=>platform();
all('.guide .card').forEach(card=>{
  card.onpointermove=e=>{
    if(reduced.matches||e.pointerType!=='mouse')return;
    const r=card.getBoundingClientRect();
    card.style.transform='perspective(850px) rotateY('+((e.clientX-r.left)/r.width-.5)*8+'deg) rotateX('+(.5-(e.clientY-r.top)/r.height)*8+'deg)';
  };
  card.onpointerleave=()=>card.style.transform='';
});





const cover=$('.portrait');
$('.hero').addEventListener('pointermove',e=>{
  if(reduced.matches||e.pointerType!=='mouse')return;
  const box=cover.getBoundingClientRect();
  cover.style.setProperty('--beam',Math.max(0,Math.min(100,(e.clientX-box.left)/box.width*100))+'%');
});
const tips={
 whole:$('#tip').textContent,
 panel:'Покажите деталь целиком, от края до края. Оставьте в кадре фару, ручку или стык панелей, чтобы было понятно, где искать повреждение.',
 near:'Поднесите камеру ближе и нажмите на экран в точке повреждения для фокусировки. Сделайте ещё один кадр под углом, без вспышки.'
};
all('[data-shot]').forEach(button=>button.onclick=()=>{
  all('[data-shot]').forEach(other=>other.setAttribute('aria-pressed',other===button));
  $('.viewfinder').dataset.view=button.dataset.shot;
  $('#tip').textContent=tips[button.dataset.shot];
});
