/* STAGIO 360 | UX visual v10. Nenhuma credencial, dado individual ou acesso ao Supabase. */
(function(){
'use strict';
var palette={
 blue:'#2f73d9',cyan:'#35c4e8',violet:'#7c5cfa',
 green:'#27ae60',amber:'#e1a32f',orange:'#eb9248',
 red:'#dc5959',sky:'#5ea6ff'
};
var ordered=[palette.blue,palette.cyan,palette.violet,palette.green,palette.orange,palette.sky];
var script=document.currentScript;
var base=script&&script.src?script.src:'';
var aggUrl=new URL('./stagio360-2026-agregados.json',base).href;
var historyUrl=new URL('./stagio360-historico.json',base).href;
function node(tag,text,cls){
 var e=document.createElement(tag);
 if(text!==undefined&&text!==null)e.textContent=String(text);
 if(cls)e.className=cls;
 return e;
}
function appendChildren(parent,children){children.forEach(function(x){parent.appendChild(x)});return parent}
function getRoot(){return location.pathname.indexOf('/admin/')!==-1?'../':'./'}
function buildSidebar(){
 if(!document.body.classList.contains('s360-chrome'))return;
 if(document.querySelector('.s360-global-sidebar'))return;
 var root=getRoot();
 var sidebar=node('aside',null,'s360-global-sidebar');
 sidebar.id='s360-global-sidebar';
 var brand=node('a',null,'s360-global-brand');brand.href=root+'painel.html';brand.setAttribute('aria-label','Stagio Academy · Visão institucional');
 var brandImage=node('img');brandImage.src=root+'assets/stagio-academy-logo.svg';brandImage.alt='Stagio Academy · Ensinar, aprender e transformar';brand.appendChild(brandImage);sidebar.appendChild(brand);
 var nav=node('nav',null,'s360-global-nav');nav.setAttribute('aria-label','Navegação institucional');
 var links=[
  {label:'Avaliação 360',href:root+'painel.html#segmentos',icon:'◎',page:'painel.html'},
  {label:'Planejamento docente',href:root+'admin/planejamento.html',icon:'▥',page:'planejamento.html'},
  {label:'Colaboradores',href:root+'admin/funcionarios.html',icon:'♧',page:'funcionarios.html'},
  {label:'Minha área',href:root+'admin/minha-area.html',icon:'⌂',page:'minha-area.html'},
  {label:'Evolução M1 × M2',href:root+'admin/evolucao.html',icon:'↗',page:'evolucao.html'},
  {label:'Fundamental I · detalhes',href:root+'admin/index.html',icon:'▣',page:'admin-index.html'},
  {label:'Pesquisas M1 · fontes',href:root+'admin/pesquisas-2026.html',icon:'◉',page:'pesquisas-2026.html'},
  {label:'Resultados acadêmicos',href:root+'admin/academico.html',icon:'▤',page:'academico.html'},
  {label:'Painel Administrativo',href:root+'admin/integracao.html',icon:'◇',page:'integracao.html'}
 ];
 var current=location.pathname.split('/').pop()||'';
 var inAdmin=location.pathname.indexOf('/admin/')!==-1;
 var logicalPage=({'segmento.html':'painel.html','infantil.html':'painel.html','coord-fii-em.html':'painel.html','governanca.html':'painel.html'})[current]||(current==='index.html'?(inAdmin?'admin-index.html':'painel.html'):current);
 links.forEach(function(item){
  var a=node('a');a.href=item.href;
  var glyph=node('span',item.icon,'s360-nav-icon');glyph.setAttribute('aria-hidden','true');
  appendChildren(a,[glyph,node('span',item.label)]);
  if(logicalPage===item.page)a.setAttribute('aria-current','page');
  nav.appendChild(a);
 });
 sidebar.appendChild(nav);
 var foot=node('div',null,'s360-global-footer');
 appendChildren(foot,[node('strong','Inteligência pedagógica'),node('span','Stagio 360 · Avaliação institucional')]);
 sidebar.appendChild(foot);
 document.body.insertBefore(sidebar,document.body.firstChild);
}
function paletteBars(){
 /* Colore apenas o preenchimento: tamanho e valores seguem controlados pela página. */
 var fills=document.querySelectorAll('.score .fill,.row-score .fill,.track .fill,.bar > .fill,.progress-fill');
 for(var i=0;i<fills.length;i++){
  var f=fills[i];
  if(f.classList.contains('m1')||f.classList.contains('m2'))continue;
  var context=f.closest('.score,.row-score,.barrow,.bar,.detail,.card')||f.parentElement;
  if(!context)continue;
  var lower=String(context.textContent||'').toLowerCase();
  var color=ordered[i%ordered.length];
  if(context.matches('[data-low="true"]'))color=palette.orange;
  if(f.classList.contains('auto'))color=palette.violet;
  if(lower.indexOf('detrator')>=0)color=palette.red;
  if(lower.indexOf('promotor')>=0)color=palette.green;
  if(lower.indexOf('neutro')>=0)color=palette.amber;
  if(f.dataset.s360Colored===color)continue;
  f.style.setProperty('--s360-chart-accent',color);
  f.dataset.s360Colored=color;
 }
}
function observeGraphs(){
 paletteBars();
 var pending=false;
 var watcher=new MutationObserver(function(records){
  var should=false;
  for(var i=0;i<records.length;i++){
   if(records[i].addedNodes&&records[i].addedNodes.length){should=true;break}
  }
  if(!should||pending)return;
  pending=true;
  requestAnimationFrame(function(){pending=false;paletteBars()});
 });
 watcher.observe(document.body,{childList:true,subtree:true});
}
function fmt(x){
 return Number(x).toLocaleString('pt-BR',{minimumFractionDigits:0,maximumFractionDigits:2});
}
function legendItem(label,color,value){
 var row=node('div');
 var dot=node('span',null,'s360-v9-dot');dot.style.background=color;dot.setAttribute('aria-hidden','true');
 appendChildren(row,[dot,node('span',label+' · '+fmt(value))]);return row;
}
function infoCard(title,sub){
 var card=node('section',null,'s360-v9-chart-card');
 appendChildren(card,[node('h3',title),node('p',sub,'s360-v9-chart-note')]);
 return card;
}
function donutChart(record){
 var card=infoCard('Composição do NPS · famílias','2026 · '+fmt(record.respondents)+' respostas válidas');
 var counts=[record.promoters,record.passives,record.detractors],n=record.respondents;
 var a=100*counts[0]/n,b=100*(counts[0]+counts[1])/n;
 var donut=node('div',null,'s360-v9-donut');
 donut.style.background='conic-gradient('+palette.green+' 0% '+a+'%, '+palette.amber+' '+a+'% '+b+'%, '+palette.red+' '+b+'% 100%)';
 donut.setAttribute('role','img');
 donut.setAttribute('aria-label','Promotores: '+counts[0]+', neutros: '+counts[1]+', detratores: '+counts[2]);
 donut.appendChild(node('strong',fmt(record.nps)));
 var legend=node('div',null,'s360-v9-chart-legend');
 appendChildren(legend,[legendItem('Promotores',palette.green,counts[0]),legendItem('Neutros',palette.amber,counts[1]),legendItem('Detratores',palette.red,counts[2])]);
 appendChildren(card,[appendChildren(node('div',null,'s360-v9-donut-layout'),[donut,legend]),node('p','NPS = % promotores − % detratores. O centro indica o índice, não a nota média.','s360-v9-chart-foot')]);
 return card;
}
function stageBars(groups){
 var card=infoCard('NPS das famílias por etapa','2026 · uma atribuição exclusiva por família');
 var stages=[['infantil','Infantil',palette.sky],['fundamental1','Fundamental I',palette.cyan],['fundamental2','Fundamental II',palette.blue],['medio','Ensino Médio',palette.violet]];
 stages.forEach(function(item){
  var g=groups.find(function(x){return x.id===item[0]});
  if(!g)return;
  var holder=node('div',null,'s360-v9-hbar-item');
  var caption=node('div',null,'s360-v9-hbar-caption');
  appendChildren(caption,[node('span',item[1]),node('b',(g.nps>0?'+':'')+fmt(g.nps))]);
  var bar=node('div',null,'s360-v9-hbar-track');
  bar.setAttribute('role','img');
  bar.setAttribute('aria-label',item[1]+': NPS '+fmt(g.nps)+'; '+g.respondents+' respostas');
  var fill=node('div',null,'s360-v9-hbar-fill');
  /* Barra está em escala -100..+100: comprimento = (NPS+100)/2, não valor absoluto. */
  fill.style.width=Math.max(0,Math.min(100,(g.nps+100)/2))+'%';fill.style.background=item[2];
  bar.append(fill);appendChildren(holder,[caption,bar]);card.append(holder);
 });
 card.appendChild(node('p','Comprimento em escala NPS de −100 a +100. Os denominadores variam por etapa.','s360-v9-chart-foot'));
 return card;
}
function createSVG(name){
 return document.createElementNS('http://www.w3.org/2000/svg',name);
}
function setAttrs(el,attr){Object.keys(attr).forEach(function(k){el.setAttribute(k,String(attr[k]))});return el}
function lineHistory(segment,stage){
 var card=infoCard('Evolução histórica · famílias','2023–2025 · série histórica disponível');
 var svg=setAttrs(createSVG('svg'),{viewBox:'0 0 366 215',role:'img','aria-label':'Série histórica NPS das famílias de 2023 a 2025 para '+stage});
 svg.classList.add('s360-v9-chart-svg');
 var points=segment.points||[];
 [0,50,100].forEach(function(t){
  var y=185-t*1.5;
  var line=setAttrs(createSVG('line'),{x1:42,y1:y,x2:344,y2:y,stroke:'#dce8f5','stroke-width':1});
  svg.append(line);
  var label=setAttrs(createSVG('text'),{x:34,y:y+4,'text-anchor':'end',fill:'#6c83a0','font-size':11});
  label.textContent=String(t);svg.append(label);
 });
 var coords=points.map(function(p,i){return {x:65+i*126,y:185-Number(p.nps)*1.5,val:p.nps,year:p.year}});
 var curve=setAttrs(createSVG('polyline'),{points:coords.map(function(p){return p.x+','+p.y}).join(' '),fill:'none',stroke:palette.violet,'stroke-width':4,'stroke-linecap':'round','stroke-linejoin':'round'});
 svg.append(curve);
 coords.forEach(function(p){
  svg.append(setAttrs(createSVG('circle'),{cx:p.x,cy:p.y,r:5,fill:palette.violet,stroke:'#fff','stroke-width':2}));
  var value=setAttrs(createSVG('text'),{x:p.x,y:p.y-12,'text-anchor':'middle',fill:'#254f93','font-size':12,'font-weight':800});
  value.textContent=fmt(p.val);svg.append(value);
  var year=setAttrs(createSVG('text'),{x:p.x,y:205,'text-anchor':'middle',fill:'#617a9e','font-size':11});
  year.textContent=p.year;svg.append(year);
 });
 card.appendChild(svg);
 card.appendChild(node('p','Os históricos de famílias não representam ciclos M1/M2/M3. Em Infantil, 2023–2025 incluíam o 1º ano.','s360-v9-chart-foot'));
 return card;
}
async function buildInsights(){
 var container=document.getElementById('s360-v9-insights');
 if(!container)return;
 try{
  var responses=await Promise.all([fetch(aggUrl,{cache:'no-store'}),fetch(historyUrl,{cache:'no-store'})]);
  if(responses.some(function(r){return !r.ok}))throw Error('Arquivos agregados indisponíveis');
  var docs=await Promise.all(responses.map(function(r){return r.json()}));
  var groups=docs[0].groups,history=docs[1].segments;
  function render(){
   var year=document.getElementById('ano'),cycle=document.getElementById('ciclo'),stageSel=document.getElementById('etapa');
   var y=year?String(year.value):'2026';
   var cy=cycle?String(cycle.value):'M1';
   if(y!=='2026'||cy!=='M1'){container.hidden=true;return}
   var stage=stageSel?String(stageSel.value):'institutional';
   var key=(stage==='institutional'?'familias':stage);
   var selected=groups.find(function(g){return g.id===key});
   var hist=history.find(function(h){return h.id===(stage==='institutional'?'total':stage)});
   if(!selected||!hist){container.hidden=true;return}
   container.hidden=false;
   var target=container.querySelector('.s360-v9-charts');
   if(!target)return;
   target.replaceChildren();
   appendChildren(target,[donutChart(selected),stageBars(groups),lineHistory(hist,stage)]);
  }
  document.addEventListener('change',function(event){
   if(event.target&&['ano','ciclo','etapa'].indexOf(event.target.id)!==-1)render();
  });
  render();
 }catch(err){
  container.hidden=true;
  /* Widgets decorativos não devem interromper indicadores existentes. */
 }
}

/* R15 · navegação móvel uniforme; preserva menus contextuais e autorização existentes. */
function mobileNavigation(){
 var sidebar=document.querySelector('.s360-global-sidebar,.shell > aside,.s360-shell > aside.s360-sidebar');
 if(!sidebar)return;
 var mq=window.matchMedia('(max-width: 950px)');
 document.body.classList.add('s360-mobile-ready');
 sidebar.classList.add('s360-mobile-drawer');
 if(!sidebar.id)sidebar.id='s360-institutional-drawer';
 var bar=node('div',null,'s360-mobile-bar'),toggle=node('button','☰','s360-mobile-button');
 toggle.type='button';toggle.setAttribute('aria-controls',sidebar.id);toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Abrir menu institucional');
 bar.append(toggle,node('strong','Stagio 360'),node('span','Menu institucional'));
 var shade=node('div',null,'s360-mobile-shade');shade.setAttribute('aria-hidden','true');
 document.body.prepend(bar,shade);
 var blocked=[];
 function release(){blocked.forEach(function(e){e.inert=false});blocked=[];}
 function setOpen(open,restore){
  open=!!open&&mq.matches;
  release();
  document.body.classList.toggle('s360-menu-open',open);
  toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fechar menu institucional':'Abrir menu institucional');toggle.textContent=open?'×':'☰';
  sidebar.inert=mq.matches&&!open;
  if(open){
   var parent=sidebar.parentElement;
   Array.from(parent.children).forEach(function(e){if(e!==sidebar&&e!==bar&&e!==shade&&!e.matches('script,style,link')&&!e.inert){e.inert=true;blocked.push(e)}});
   var first=sidebar.querySelector('a[href]:not([hidden]),button:not([hidden])');if(first)first.focus();
  }else if(restore&&mq.matches){toggle.focus();}
 }
 toggle.addEventListener('click',function(){setOpen(toggle.getAttribute('aria-expanded')!=='true',true)});
 shade.addEventListener('click',function(){setOpen(false,true)});
 sidebar.addEventListener('click',function(e){if(e.target.closest('a,button'))setOpen(false,false)});
 document.addEventListener('keydown',function(e){
  if(toggle.getAttribute('aria-expanded')!=='true')return;
  if(e.key==='Escape'){e.preventDefault();setOpen(false,true)}
  if(e.key==='Tab'){
   var list=[toggle].concat(Array.from(sidebar.querySelectorAll('a[href],button:not([disabled]),[tabindex="0"]')).filter(function(el){return el.getClientRects().length>0&&!el.closest('[hidden]')}));
   if(e.shiftKey&&document.activeElement===list[0]){e.preventDefault();list[list.length-1].focus()}
   else if(!e.shiftKey&&document.activeElement===list[list.length-1]){e.preventDefault();toggle.focus()}
  }
 });
 if(mq.addEventListener)mq.addEventListener('change',function(){setOpen(false,false)});
 else mq.addListener(function(){setOpen(false,false)});
 window.addEventListener('pageshow',function(){setOpen(false,false)});
 setOpen(false,false);
 var style=node('style');style.textContent=
 '.s360-mobile-bar,.s360-mobile-shade{display:none}'+
 '@media(max-width:950px){'+
 'body.s360-v9.s360-mobile-ready{padding-left:0!important;padding-top:calc(58px + env(safe-area-inset-top,0px))!important}'+
 'body.s360-v9.s360-mobile-ready :is(.shell,.s360-shell){display:block!important;min-height:0!important;grid-template-columns:minmax(0,1fr)!important;grid-template-rows:none!important}'+
 'body.s360-v9.s360-mobile-ready .s360-mobile-bar{display:flex;position:fixed;inset:0 0 auto;z-index:1002;align-items:center;gap:12px;padding:calc(7px + env(safe-area-inset-top,0px)) 13px 7px;background:#092e64;color:white;min-height:58px;box-shadow:0 2px 10px #061e432b}'+
 '.s360-mobile-bar strong{font-size:15px;color:#fff}.s360-mobile-bar span{font-size:11px;color:#d8e8fc;margin-left:auto}'+
 'body.s360-v9 .s360-mobile-button{display:inline-flex;justify-content:center;align-items:center;min-width:44px;min-height:44px;border-radius:10px;border:1px solid #76b6f1;background:#103d77!important;color:white!important;font-size:24px;line-height:1;padding:0;cursor:pointer}'+
 'body.s360-v9.s360-mobile-ready .s360-mobile-drawer{position:fixed!important;inset:calc(58px + env(safe-area-inset-top,0px)) auto 0 0!important;z-index:1001!important;width:min(310px,86vw)!important;height:auto!important;min-height:0!important;max-height:none!important;margin:0!important;overflow-y:auto!important;overscroll-behavior:contain;display:none!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;padding:16px 12px!important;gap:10px!important;background:linear-gradient(180deg,#0d326d,#071c3e)!important;visibility:hidden!important;pointer-events:none!important;transform:translateX(-105%)!important;transition:none!important}'+
 'body.s360-v9.s360-mobile-ready.s360-menu-open .s360-mobile-drawer{display:flex!important;visibility:visible!important;pointer-events:auto!important;transform:translateX(0)!important;box-shadow:8px 0 24px #061e4350}'+
 'body.s360-v9 .s360-mobile-drawer nav{display:flex!important;flex-direction:column!important;overflow:visible!important;gap:5px!important;margin:0!important;padding:0!important}'+
 'body.s360-v9.simple-ready .s360-mobile-drawer #profile-nav{display:flex!important}'+
 'body.s360-v9 .s360-mobile-drawer nav :is(a,button){width:100%!important;white-space:normal!important;min-height:44px;padding:11px 12px!important;font-size:13px!important;text-align:left}'+
 'body.s360-v9 .s360-mobile-drawer :is(.sidebar-brand,.brand,.s360-global-brand){display:flex!important;justify-content:center!important;min-height:0!important;padding:8px 6px 14px!important;margin:0 0 5px!important;border-bottom:1px solid #ffffff35!important}'+
 'body.s360-v9 .s360-mobile-drawer :is(.sidebar-brand,.brand,.s360-global-brand) img{width:190px!important;max-width:100%;height:70px!important;object-fit:contain}'+
 'body.s360-v9 .s360-mobile-drawer :is(.aside-foot,.side-note,.s360-global-footer){display:block!important;margin-top:auto;padding:14px 10px;color:#d8e8fc}'+
 'body.s360-v9.s360-menu-open{overflow:hidden!important}body.s360-v9.s360-menu-open .s360-mobile-shade{display:block;position:fixed;inset:calc(58px + env(safe-area-inset-top,0px)) 0 0;z-index:1000;background:#06183385;touch-action:none}'+
 '}@media(prefers-reduced-motion:reduce){body.s360-v9 .s360-mobile-drawer{transition:none!important}}'+
 '@media print{.s360-mobile-bar,.s360-mobile-shade{display:none!important}}';
 document.head.append(style);
}

function init(){
 buildSidebar();mobileNavigation();observeGraphs();buildInsights();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
else init();
})();