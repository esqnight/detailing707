const assert=require('node:assert/strict');
const fs=require('node:fs');
const {change,preset,message}=require('./logic.js');
const {zones,services}=require('./data.js');
const full=change([],'front');
assert.equal(full.length,5);
assert.deepEqual(change(full,'reset'),[]);
assert.deepEqual(change(change([],'hood'),'hood'),[]);
assert.equal(preset(change([],'lights')),'only');
assert.equal(preset(change(full,'lights')),'custom');
assert.deepEqual(change(full,'custom'),[]);
assert.match(message('film',[],' ',' ',' '),/Нужен совет/);
assert.match(message('film',full,' Toyota Camry ','2021','Важно'),/Toyota Camry 2021 года.*Важно/);
for(let n=0;n<32;n++){
 const a=full.filter((id,i)=>n&(1<<i));
 for(const id of full){
   assert.deepEqual(change(change(a,id),id),a);
   assert.equal(message('film',a).includes(zones[id].toLowerCase()),a.includes(id));
 }
 for(const s in services){
   const m=message(s,a);
   assert.doesNotMatch(m,/undefined|null|  |для \./);
   if(s!=='film')assert.equal(m,message(s,[]));
 }
 assert.match(message('clean',a),/химчистки салона/);
}
const read=file=>fs.readFileSync(__dirname+'/'+file,'utf8');
const html=read('index.html'),css=read('style.css'),app=read('app.js');
const svg={};
new Function('svg',read('car.js')+';drawCar(svg)')(svg);
const ids=[...(html+svg.innerHTML).matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
assert.equal(ids.length,new Set(ids).size);
for(const [,id] of (html+app+svg.innerHTML).matchAll(/(?:href="|\$\('|url\()#([\w-]+)/g))assert.ok(ids.includes(id),id);
for(const [,file] of (html+css).matchAll(/(?:href="|src="|url\()([\w./-]+\.(?:css|js|ttf|jpg))/g))assert.ok(fs.statSync(__dirname+'/'+file).size>0);
assert.equal(css.split('{').length,css.split('}').length);
assert.equal((svg.innerHTML.match(/class="panel /g)||[]).length,8);
console.log('32 selections, service isolation, reset, messages, anchors, assets and SVG passed');

assert.ok(html.indexOf('id="pick"')<html.indexOf('id="model"'));
assert.equal((html.match(/data-shot="/g)||[]).length,3);
const stack=[];
for(const [tag,end,name] of html.matchAll(/<(\/?)([a-z][a-z0-9]*)\b[^>]*>/gi)){
 if(tag.endsWith('/>')||['meta','link','input','br','img'].includes(name))continue;
 if(end)assert.equal(stack.pop(),name);
 else stack.push(name);
}
assert.deepEqual(stack,[]);
console.log('HTML nesting, section order and three photo controls passed');

const {identifyBrand,chooseBrand}=require('./brands.js');
for (const name of ['Toyota','BMW','Mercedes-Benz','Audi','Lexus','Volkswagen','Kia','Nissan']){
 const value=chooseBrand('',name)+'X';
 assert.equal(identifyBrand(value),name);
 assert.equal(chooseBrand(value,name),value);
 assert.equal(chooseBrand(value,''),'');
 assert.ok(message('film',[],value,'2025').includes(name+' X 2025 года'));
}
assert.equal(chooseBrand('Kia Rio','BMW'),'BMW ');
assert.equal(chooseBrand('Haval F7',''),'Haval F7');
assert.equal(identifyBrand('bmw X5'),'BMW');
assert.equal(identifyBrand('Kiano'),'');
console.log('Brand selection, manual input and message checks passed');
