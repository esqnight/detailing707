const picker = (() => {
  const {zones:parts,services:catalog} = typeof module==='undefined' ? {zones,services} : require('./data.js');
  const front=Object.keys(parts);
  function change(selection,action){
    if(action==='front') return [...front];
    if(action==='reset'||action==='custom') return [];
    if(action==='only') return ['lights'];
    return front.filter(id=>selection.includes(id)!==(id===action));
  }
  function preset(selection){
    if(selection.length===front.length) return 'front';
    return selection.length===1 && selection[0]==='lights'?'only':'custom';
  }
  function list(selection){
    const labels=selection.map(id=>parts[id].toLowerCase());
    return labels.length<2 ? labels.join('') : labels.slice(0,-1).join(', ')+' и '+labels.at(-1);
  }
  function message(service,selection,model='',year='',note=''){
    const car=[model.trim(),year.trim() && year.trim()+' года'].filter(Boolean).join(' ');
    const lines=['Здравствуйте! Хочу узнать стоимость '+catalog[service][3]+(car?' для '+car:'')+'.'];
    if(service==='film') lines.push(selection.length?'Зоны оклейки — '+list(selection)+'.':'Нужен совет мастера по выбору зон защиты.');
    if(note.trim()) lines.push(note.trim());
    lines.push('Какие есть варианты и когда можно подъехать?');
    return lines.join(' ');
  }
  return {change,preset,list,message};
})();
if(typeof module!=='undefined') module.exports=picker;
