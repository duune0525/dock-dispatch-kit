const L={
 num(v){const s=String(v??'').trim();if(s==='')return null;const n=Number(s);return Number.isFinite(n)&&n>=0?n:NaN},
 receive(r){
  const f=L.num(r.per),q={},need=[r.ou,r.ru,r.su].includes('case');
  for(const k of ['o','r','s']){const n=L.num(r[k]);
   if(n===null)return{state:'wait',msg:'Fill in all three quantities.'};
   if(Number.isNaN(n))return{state:'bad',msg:'Quantities must be 0 or more.'};q[k]=n}
  if(need&&!(Number.isInteger(f)&&f>0))return{state:'bad',msg:'Add units per case (a whole number) before cases can be converted.'};
  const each={};for(const k of ['o','r','s'])each[k]=+(q[k]*(r[k+'u']==='case'?f:1)).toFixed(4);
  if(Object.values(each).some(v=>!Number.isInteger(v)))return{state:'bad',msg:'This works out to part of a single unit. Recount before receiving.',each};
  const d=each.r-each.o,sd=each.r-each.s,out=[];
  out.push(d===0?'Count matches the order.':d<0?`Short ${-d} units against the order.`:`Over by ${d} units against the order.`);
  if(sd!==0)out.push(`Packing slip says ${each.s} units but you counted ${each.r}.`);
  return{state:d===0&&sd===0?'ok':'warn',msg:out.join(' '),each}
 },
 load(x){
  const v={};for(const k of ['pay','miles','dead','fuel','mpg','tolls','other','hours']){const n=L.num(x[k]);if(Number.isNaN(n))return null;v[k]=n}
  if([v.pay,v.miles,v.fuel,v.mpg].includes(null)||!v.mpg)return null;
  const total=v.miles+(v.dead||0);if(!total)return null;
  const fuelCost=total/v.mpg*v.fuel,left=v.pay-fuelCost-(v.tolls||0)-(v.other||0);
  return{total,fuelCost,left,perMile:left/total,perHour:v.hours?left/v.hours:null}
 },
 otherZone(t,zone){const m=/^(\d{2}):(\d{2})$/.exec(t||'');if(!m)return'';
  let h=+m[1]+(zone==='Eastern'?-1:1),note='';if(h<0){h+=24;note=' (previous day)'}if(h>23){h-=24;note=' (next day)'}
  return L.clock(h,+m[2])+' '+(zone==='Eastern'?'Central':'Eastern')+note},
 longDate(d){const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(d||'');return m?new Date(Date.UTC(+m[1],+m[2]-1,+m[3])).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}):''},
 clock(h,m){return((h%12)||12)+':'+String(m).padStart(2,'0')+(h<12?' AM':' PM')},
 csvCell(v){let s=String(v??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return'"'+s.replace(/"/g,'""')+'"'}
};
if(typeof module!=='undefined')module.exports=L;
