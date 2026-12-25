/* Standalone generated data. No external endpoints, no real source data. */
(function (root) {
const sites=['A','B','C','D','E'];
const kinds=['incidents','violations','accidents','conduct'];
const categories={
 incidents:[['استفسار ومساعدة','Assistance enquiry'],['بلاغ تشغيلي','Operational report'],['دعم ميداني','Field support'],['حالة طارئة','Urgent case'],['أخرى','Other']],
 violations:[['وقوف غير مناسب','Parking violation'],['عدم الالتزام بالتعليمات','Instruction violation'],['توقف غير مصرح','Unauthorized stop'],['مسار غير مخصص','Incorrect lane'],['أخرى','Other']],
 accidents:[['تصادم بسيط','Minor collision'],['احتكاك جسم ثابت','Fixed-object contact'],['حادث منفرد','Single vehicle accident'],['أخرى','Other']],
 conduct:[['الالتزام بالتعليمات','Compliance'],['سلوك عام','General conduct'],['مخالفة تنظيمية','Administrative violation'],['ممنوعات','Restricted items'],['أخرى','Other']]
};
const dimensions={
 incidents:{name:['قناة الاستقبال','Intake channel'],values:[['هاتف','Phone'],['نموذج رقمي','Digital form'],['بريد','Email']]},
 violations:{name:['نوع المستخدم','User type'],values:[['مستخدم A','User type A'],['مستخدم B','User type B'],['مستخدم C','User type C']]},
 accidents:{name:['حالة الحادث','Incident condition'],values:[['دون إصابات','No injury'],['إصابة','Injury']]},
 conduct:{name:['المنسق','Coordinator'],values:[['منسق A','Coordinator A'],['منسق B','Coordinator B'],['منسق C','Coordinator C'],['منسق D','Coordinator D']]}
};
const secondary={
 incidents:{name:['الحالة','Status'],values:[['مغلقة','Closed'],['قيد المعالجة','In progress'],['محالة','Referred']]},
 violations:{name:['نوع المركبة','Vehicle type'],values:[['سيدان','Sedan'],['دفع رباعي','SUV'],['مركبة أخرى','Other vehicle']]},
 accidents:{name:['عدد الأطراف','Parties involved'],values:[['طرف واحد','One party'],['طرفان','Two parties'],['ثلاثة فأكثر','Three or more']]},
 conduct:{name:['حالة المراجعة','Review status'],values:[['مراجعة مكتملة','Reviewed'],['قيد المراجعة','In review'],['أُعيدت للتعديل','Returned']]}
};
const makeRandom=()=>{let x=920231;return()=>{x=(Math.imul(1664525,x)+1013904223)>>>0;return x/4294967296}};
const rnd=makeRandom(), choose=a=>a[Math.floor(rnd()*a.length)], weighted=weights=>{let n=rnd()*weights.reduce((a,b)=>a+b,0);for(let i=0;i<weights.length;i++){n-=weights[i];if(n<0)return i}return weights.length-1};
const rows=[];
for(let y=2025;y<=2026;y++)for(let m=1;m<=12;m++)for(let w=1;w<=4;w++)for(const kind of kinds){
 const base={incidents:19,violations:9,accidents:5,conduct:13}[kind];
 const count=Math.round(base*(.5+rnd()*1.2)*(1+(m%4)*.12)+(y-2025)*2);
 for(let j=0;j<count;j++){
  const cat=weighted(categories[kind].map((_,i)=>Math.max(1,7-i*1.3))),site=choose(sites);
  const dim=kind==='accidents'?weighted([16,2]):weighted(dimensions[kind].values.map((_,i)=>5-i*.6));
  const other=kind==='accidents'?weighted([3,7,1]):kind==='incidents'?weighted([15,3,2]):weighted([7,4,1]);
  const unit='ZONE-'+site+(1+Math.floor(rnd()*3));
  rows.push({kind,y,m,w,site,unit,cat,dim,other,duration:Math.round((2+rnd()*17)*10)/10,party:other===0?1:other===1?2:3+Math.floor(rnd()*2),person:'P'+String(1+Math.floor(rnd()*410)).padStart(3,'0'),vehicle:'V'+String(1+Math.floor(rnd()*360)).padStart(3,'0'),report:'R'+String(y)+'-'+String(m)+'-'+w+'-'+site+'-'+Math.floor(j/3)});
 }
}
function filterRows(state,kind){return rows.filter(r=>(!kind||r.kind===kind)&&(!state.year||r.y===+state.year)&&(!state.month||r.m===+state.month)&&(!state.week||r.w===+state.week)&&(!state.site||r.site===state.site)&&(!state.type||r.cat===+state.type-1)&&(!state.dimension||r.dim===+state.dimension-1)&&(!state.unit||r.unit===state.unit))}
function countBy(data,key,keys){const count=new Map(keys.map(k=>[k,0]));for(const d of data)if(count.has(d[key]))count.set(d[key],count.get(d[key])+1);return [...count.entries()]}
function distinct(data,key){return new Set(data.map(r=>r[key])).size}
function peak(data,key,keys){const ranked=countBy(data,key,keys).sort((a,b)=>b[1]-a[1]);return ranked[0]?.[1]>0?ranked[0][0]:null}
root.AAData={sites,kinds,categories,dimensions,secondary,rows,filterRows,countBy,distinct,peak};
})(typeof window==='undefined'?globalThis:window);
