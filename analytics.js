'use strict';
const $=id=>document.getElementById(id), D=window.AAData;
const en={
 portfolio:"Portfolio",caseStudy:"Case study",demo:"Interactive dashboards",eyebrow:"PROJECT 02 · BUSINESS INTELLIGENCE",title:"Security Analytics & Business Intelligence",lead:"Multi-page executive and analytical dashboards that turn operational records into explorable indicators and visualizations.",tags2:"KPI design",tags3:"Data visualization",try:"Explore interactive dashboards",documented:"DOCUMENTED FROM THE ORIGINAL REPORT",pages:"Analytical pages",cards:"KPI cards in report",slicers:"Slicers in report",proofNote:"Counts of design elements extracted from the report, not operational performance figures.",demoTitle:"Interactive dashboards",demoDesc:"Explore five dashboards and change filters to see the indicators and charts recalculate.",synthetic:"Fully synthetic data",dataset:"Independent demonstration · no university connection",reset:"Reset filters",syntheticNote:"Every record and value is generated for this demonstration, unrelated to real university figures or distributions.",webDemo:"Web demonstration, not a published Power BI report",caseTitle:"An integrated analytical experience.",caseLead:"This case study is based on the supplied Power BI report structure, with an independent synthetic-data demonstration to protect workplace privacy.",challenge:"THE CHALLENGE",problemTitle:"Fragmented data is hard to interpret.",problem:"The need to compare activity, analyze status and time distributions through consistent dashboards instead of individually reviewing records.",solution:"THE SOLUTION",solutionTitle:"Dashboards aligned with analytical questions.",solutionBody:"One executive overview and four detailed pages combining KPI cards, comparisons, and filters across analytical dimensions.",step1:"DATA STRUCTURE",step1t:"Structure records",step1d:"Define analytical dimensions and KPI categories.",step2:"MEASURES",step2t:"Define measures",step2d:"Calculate totals, proportions and distributions.",step3:"VISUALIZATION",step3t:"Design the experience",step3d:"Navigation, filters and recalculating visualizations.",source:"Sources: original supplied Power BI report (final edition) and screenshots of its five pages. Its data sources, data and connections are not part of this independent synthetic demonstration.",back:"Back to projects"
};
const ar={};document.querySelectorAll('[data-t]').forEach(x=>ar[x.dataset.t]=x.textContent);
let lang=new URLSearchParams(location.search).get('lang')==='en'?'en':'ar',page='overview',state={},trendDrawers=[];
const translations={
 overview:['الملخص التنفيذي','Executive overview'],incidents:['البلاغات الأمنية','Security incidents'],violations:['المخالفات المرورية','Traffic violations'],accidents:['الحوادث المرورية','Traffic accidents'],conduct:['المخالفات السلوكية','Conduct violations'],
 all:['الكل','All'],year:['السنة','Year'],month:['الشهر','Month'],week:['الفترة الأسبوعية','Week of month'],site:['الموقع الافتراضي','Fictional site'],type:['الفئة','Category'],unit:['المنطقة الافتراضية','Fictional zone'],total:['إجمالي السجلات','Total records'],records:['سجل تجريبي مطابق للفلاتر','synthetic records matching filters'],filtered:['تصفية نشطة','Filters active'],unfiltered:['عرض جميع السجلات','Showing all records'],open:['عرض التفاصيل','View details'],noData:['لا توجد سجلات لهذه الفلاتر','No records match these filters'],totalLabel:['الإجمالي','Total'],trend:['الاتجاه الزمني','Record trend over time'],comparison:['مقارنة إجماليات المؤشرات','Compare indicator totals'],byType:['التوزيع حسب الفئة','Distribution by category'],bySite:['التوزيع حسب الموقع','Distribution by site'],byDim:['التوزيع حسب','Distribution by'],dataTable:['عرض جدول الأرقام','View values table'],period:['الفترة','Period'],value:['العدد','Count'],handled:['البلاغات المعالجة','Resolved incidents'],active:['البلاغات القائمة','Open incidents'],rate:['نسبة المعالجة','Resolution rate'],avg:['متوسط زمن الاستجابة','Average response duration'],minute:['دقيقة افتراضية','simulated minutes'],change:['التغير الأسبوعي','Weekly change'],prev:['حددي سنة وشهرًا وأسبوعًا','Select year, month and week'],people:['عدد الأشخاص الفريدين','Distinct people'],vehicles:['عدد المركبات الفريدة','Distinct vehicles'],popular:['الفئة الأكثر تكرارًا','Most common category'],topSite:['الموقع الأعلى تسجيلًا','Highest-volume site'],parties:['إجمالي الأطراف','Total parties'],injuries:['الحوادث ذات إصابة افتراضية','Simulated injury incidents'],reports:['عدد التقارير','Distinct reports'],locations:['عدد المواقع المسجلة','Sites represented']
};
const t=k=>translations[k]?.[lang==='ar'?0:1]||k, L=a=>a[lang==='ar'?0:1], tr=(a,b)=>lang==='ar'?a:b, locale=()=>lang==='ar'?'ar-SA':'en-US', fmt=n=>new Intl.NumberFormat(lang==='ar'?'en-US':'en-US',{maximumFractionDigits:1}).format(n), pct=n=>fmt(n)+'%';
const colors=['#c6ae82','#75b8ae','#8eaccb','#b890a7','#d0a268'];
const pages=['overview',...D.kinds];
const months=()=>Array.from({length:12},(_,i)=>new Intl.DateTimeFormat(locale(),{month:'short'}).format(new Date(2025,i,1)));
function siteLabel(s){return tr('الموقع ','Site ')+s}
function makeEl(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el}
function renderLang(){document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.body.dir=document.documentElement.dir;document.querySelectorAll('[data-t]').forEach(x=>x.textContent=(lang==='ar'?ar:en)[x.dataset.t]);$('lang').textContent=lang==='ar'?'EN ↔':'العربية ↔';$('lang').setAttribute('aria-label',tr('Switch to English','التبديل إلى العربية'));renderAll()}
function choosePage(p){if(p===page)return;page=p;delete state.site;delete state.type;delete state.dimension;delete state.unit;renderAll()}
function renderTabs(){const tabs=$('dash-tabs');tabs.replaceChildren();tabs.setAttribute('role','tablist');for(const p of pages){const b=makeEl('button','dash-tab',t(p));b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-selected',String(page===p));b.onclick=()=>choosePage(p);tabs.append(b)}$('page-heading').textContent=t(page)}
function selectField(key,label,options){
 const wrap=makeEl('label','filter-field');wrap.append(makeEl('span','',label));const input=makeEl('select');input.setAttribute('aria-label',label);input.name=key;const all=new Option(t('all'),'');input.append(all);for(const [value,text] of options)input.append(new Option(text,value));input.value=state[key]||'';input.onchange=()=>{state[key]=input.value;if(key==='site'){delete state.unit}renderAll()};wrap.append(input);return wrap
}
function renderFilters(){
 const el=$('filters');el.replaceChildren();
 el.append(selectField('year',t('year'),[[2025,'2025'],[2026,'2026']]),selectField('month',t('month'),months().map((a,i)=>[i+1,a])),selectField('week',t('week'),[1,2,3,4].map(x=>[x,tr('الأسبوع '+x,'Week '+x)])));
 if(page!=='overview'){
  el.append(selectField('site',t('site'),D.sites.map(s=>[s,siteLabel(s)])));
  if(page==='violations'||page==='accidents'){
   const allSites=state.site?[state.site]:D.sites;el.append(selectField('unit',t('unit'),allSites.flatMap(s=>[1,2,3].map(x=>['ZONE-'+s+x,tr('منطقة ','Zone ')+s+x]))));
  }else el.append(selectField('dimension',L(D.dimensions[page].name),D.dimensions[page].values.map((a,i)=>[i+1,L(a)])));
  el.append(selectField('type',t('type'),D.categories[page].map((a,i)=>[i+1,L(a)])));
 }
}
function weeklyChange(data,kind){
 if(!state.year||!state.month||!state.week)return {value:'—',sub:t('prev')};
 let y=+state.year,m=+state.month,w=+state.week-1;if(w===0){w=4;m--;if(m===0){m=12;y--}}
 const previous=D.filterRows({...state,year:y,month:m,week:w},kind);
 if(!previous.length)return {value:'—',sub:tr('الفترة السابقة دون سجلات','No prior-period records')};
 const diff=(data.length-previous.length)/previous.length*100;return {value:(diff>0?'+':'')+pct(diff),sub:tr('مقارنة بالأسبوع التجريبي السابق','Versus prior simulated week')}
}
function metricData(data){
 const top=D.peak(data,'site',D.sites),cat=D.peak(data,'cat',D.categories[page].map((_,i)=>i));const metrics=[{label:t('total'),value:fmt(data.length),primary:true}];
 const p=(key,value,text=false,sub='')=>({label:t(key),value,text,sub});
 if(page==='incidents'){
  const handled=data.filter(x=>x.other===0).length;
  metrics.push(p('handled',fmt(handled)),p('active',fmt(data.length-handled)),p('rate',data.length?pct(handled/data.length*100):'—'),p('avg',data.length?fmt(data.reduce((s,x)=>s+x.duration,0)/data.length):'—',false,t('minute')));
 }else if(page==='violations'){
  metrics.push(p('vehicles',fmt(D.distinct(data,'vehicle'))),p('people',fmt(D.distinct(data,'person'))),p('popular',cat===null?'—':L(D.categories[page][cat]),true),p('topSite',top===null?'—':siteLabel(top),true));
 }else if(page==='accidents'){
  metrics.push(p('parties',fmt(data.reduce((s,x)=>s+x.party,0))),p('injuries',fmt(data.filter(x=>x.dim===1).length)),p('popular',cat===null?'—':L(D.categories[page][cat]),true),p('topSite',top===null?'—':siteLabel(top),true));
 }else metrics.push(p('reports',fmt(D.distinct(data,'report'))),p('locations',fmt(D.distinct(data,'site'))),p('popular',cat===null?'—':L(D.categories[page][cat]),true),p('topSite',top===null?'—':siteLabel(top),true));
 metrics.push({label:t('change'),...weeklyChange(data,page)});
 return metrics
}
function renderKPIs(data){
 const el=$('kpis');el.replaceChildren();el.classList.toggle('overview',page==='overview');
 const metrics=page==='overview'?D.kinds.map((k,i)=>({label:t(k),value:fmt(data.filter(x=>x.kind===k).length),sub:t('open'),link:k,primary:i===0})):metricData(data);
 metrics.forEach(item=>{const box=makeEl(item.link?'button':'div','kpi'+(item.link?' clickable':'')+(item.primary?' primary-kpi':''));if(item.link){box.type='button';box.onclick=()=>choosePage(item.link);box.setAttribute('aria-label',item.label+': '+item.value+' — '+item.sub)}box.append(makeEl('div','kpi-label',item.label),makeEl('div','kpi-value'+(item.text?' kpi-text':''),item.value));if(item.sub)box.append(makeEl('div','kpi-sub',item.sub));el.append(box)})
}
function card(title,wide=false){const box=makeEl('article','chart-card'+(wide?' wide':''));box.append(makeEl('h4','',title));$('chart-grid').append(box);return box}
function empty(el){el.append(makeEl('div','empty',t('noData')))}
function bars(title,entries,wide=false){const box=card(title,wide);if(entries.every(x=>!x[1])){empty(box);return}const body=makeEl('div','bar-grid');const mx=Math.max(1,...entries.map(x=>x[1]));entries.forEach(([name,value,color],i)=>{const row=makeEl('div','chart-bar');row.append(makeEl('span','',name));const track=makeEl('div','bar-track'),bar=makeEl('i');bar.style.width=value/mx*100+'%';bar.style.setProperty('--c',color||colors[i%colors.length]);track.append(bar);row.append(track,makeEl('span','bar-value',fmt(value)));body.append(row)});box.append(body)}
function donut(title,entries){const box=card(title);const total=entries.reduce((s,x)=>s+x[1],0);if(!total){empty(box);return}const wrap=makeEl('div','donut-layout'), ring=makeEl('div','donut'),mid=makeEl('div','donut-center'),legend=makeEl('div','donut-legend');let sum=0;const segments=entries.map(([label,count],i)=>{let a=sum/total*100;sum+=count;return colors[i%colors.length]+' '+a+'% '+sum/total*100+'%'});ring.style.background='conic-gradient('+segments.join(',')+')';mid.append(makeEl('span','',fmt(total)),makeEl('small','',t('totalLabel')));ring.append(mid);wrap.append(ring);entries.forEach(([name,val],i)=>{const row=makeEl('div','legend-item'),mark=makeEl('i','legend-mark');mark.style.setProperty('--c',colors[i%colors.length]);row.append(mark,makeEl('span','',name),makeEl('strong','',fmt(val)+' ('+Math.round(val/total*100)+'%)'));legend.append(row)});wrap.append(legend);box.append(wrap)}
function columns(title,entries){const box=card(title);if(entries.every(x=>!x[1])){empty(box);return}const grid=makeEl('div','col-chart'),max=Math.max(1,...entries.map(x=>x[1]));entries.forEach(([label,value])=>{const col=makeEl('div','col-item'),space=makeEl('div','col-bar-space'),bar=makeEl('i','col-bar');bar.style.height=(value/max*78)+'%';space.append(makeEl('span','',fmt(value)),bar);col.append(space,makeEl('span','',label));grid.append(col)});box.append(grid)}
function trend(cardTitle,data){
 const box=card(cardTitle,true);if(!data.length){empty(box);return}
 const labels=state.month?[1,2,3,4].map(n=>tr('أسبوع '+n,'W'+n)):months(),key=state.month?'w':'m';
 const series=page==='overview'?D.kinds.map((k,i)=>({label:t(k),values:D.countBy(data.filter(r=>r.kind===k),key,labels.map((_,j)=>j+1)).map(x=>x[1]),color:colors[i]})):[{label:t(page),values:D.countBy(data,key,labels.map((_,j)=>j+1)).map(x=>x[1]),color:colors[0]}];
 const canvas=makeEl('canvas','trend-canvas');canvas.setAttribute('role','img');canvas.setAttribute('aria-label',cardTitle);box.append(canvas);
 const legend=makeEl('div','chart-legend');for(const s of series){const row=makeEl('span','legend-item'),mark=makeEl('i','legend-mark');mark.style.setProperty('--c',s.color);row.append(mark,makeEl('span','',s.label));legend.append(row)}box.append(legend);
 const details=makeEl('details','chart-data');details.append(makeEl('summary','',t('dataTable')));const table=makeEl('table'),thead=makeEl('thead'),head=makeEl('tr');head.append(makeEl('th','',t('period')));series.forEach(s=>head.append(makeEl('th','',s.label)));thead.append(head);table.append(thead);const tbody=makeEl('tbody');labels.forEach((label,i)=>{const row=makeEl('tr');row.append(makeEl('td','',label));series.forEach(s=>row.append(makeEl('td','',fmt(s.values[i]))));tbody.append(row)});table.append(tbody);details.append(table);box.append(details);
 const draw=()=>{const cw=canvas.clientWidth,ch=canvas.clientHeight,dpr=Math.min(window.devicePixelRatio||1,2);if(!cw||!ch)return;canvas.width=Math.round(cw*dpr);canvas.height=Math.round(ch*dpr);const c=canvas.getContext('2d');c.scale(dpr,dpr);const max=Math.ceil(Math.max(1,...series.flatMap(s=>s.values))/4)*4, left=36,right=cw-15,top=12,bottom=ch-29;xAxis(c,left,right,top,bottom,max,cw,ch,labels);series.forEach(s=>{c.beginPath();c.strokeStyle=s.color;c.lineWidth=2.6;c.lineJoin='round';c.lineCap='round';s.values.forEach((v,i)=>{const x=left+(right-left)*i/Math.max(1,labels.length-1),y=bottom-(bottom-top)*v/max;i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke();s.values.forEach((v,i)=>{const x=left+(right-left)*i/Math.max(1,labels.length-1),y=bottom-(bottom-top)*v/max;c.fillStyle=s.color;c.beginPath();c.arc(x,y,2.8,0,2*Math.PI);c.fill()})})};
 trendDrawers.push(draw);requestAnimationFrame(draw)
}
function xAxis(c,left,right,top,bottom,max,cw,ch,labels){c.font='11px Arial, sans-serif';c.textBaseline='middle';c.textAlign='right';c.strokeStyle='#ffffff18';c.fillStyle='#a0b3c2';for(let i=0;i<=4;i++){const y=bottom-(bottom-top)*i/4;c.beginPath();c.moveTo(left,y);c.lineTo(right,y);c.stroke();c.fillText(fmt(max*i/4),left-5,y)}c.textAlign='center';c.textBaseline='top';labels.forEach((l,i)=>{if(cw<400&&labels.length>6&&i%2!==0&&i!==labels.length-1)return;c.fillText(l,left+(right-left)*i/Math.max(1,labels.length-1),bottom+10)})}
function renderCharts(data){
 $('chart-grid').replaceChildren();trendDrawers=[];
 if(page==='overview'){trend(t('trend'),data);bars(t('comparison'),D.kinds.map((k,i)=>[t(k),data.filter(x=>x.kind===k).length,colors[i]]));return}
 bars(t('byType'),D.countBy(data,'cat',D.categories[page].map((_,i)=>i)).map(([idx,n])=>[L(D.categories[page][idx]),n]).sort((a,b)=>b[1]-a[1]));
 columns(t('bySite'),D.countBy(data,'site',D.sites).map(([s,n])=>[s,n]));
 donut(t('byDim')+' '+L(D.dimensions[page].name),D.countBy(data,'dim',D.dimensions[page].values.map((_,i)=>i)).map(([i,n])=>[L(D.dimensions[page].values[i]),n]));
 bars(t('byDim')+' '+L(D.secondary[page].name),D.countBy(data,'other',D.secondary[page].values.map((_,i)=>i)).map(([i,n])=>[L(D.secondary[page].values[i]),n]));trend(t('trend'),data)
}
function renderAll(){
 renderTabs();renderFilters();const rows=D.filterRows(state,page==='overview'?null:page);$('filter-summary').textContent=fmt(rows.length)+' '+t('records')+' · '+(Object.values(state).some(Boolean)?t('filtered'):t('unfiltered'));renderKPIs(rows);renderCharts(rows);
}
$('lang').onclick=()=>{lang=lang==='ar'?'en':'ar';renderLang()};$('reset').onclick=()=>{state={};renderAll()};window.addEventListener('resize',()=>trendDrawers.forEach(draw=>draw()));renderLang();
