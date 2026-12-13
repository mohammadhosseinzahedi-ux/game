const $ = s => document.querySelector(s);
const fa = n => String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const palette = [
  {name:'قرمز',hex:'#ff777d',light:'#ffe0df'},
  {name:'آبی',hex:'#64b9ee',light:'#d9f0ff'},
  {name:'زرد',hex:'#ffd15c',light:'#fff2c4'},
  {name:'سبز',hex:'#69cda6',light:'#d8f8e9'},
  {name:'بنفش',hex:'#b49bea',light:'#eee5ff'}
];
const shapes=['tail','topfin','bottomfin','body','fin1','fin2','scale1','scale2','scale3','scale4','scale5','scale6','scale7','scale8','scale9','scale10','scale11','scale12','scale13','scale14','scale15'];
const expressions=[
 [1,'+',2],[3,'+',2],[4,'+',1],[5,'-',2],[6,'-',3],[2,'+',5],[7,'-',4],
 [3,'+',4],[8,'-',3],[1,'+',6],[9,'-',5],[4,'+',4],[2,'+',6],[10,'-',4],
 [5,'+',3],[7,'-',2],[3,'+',6],[8,'-',5],[6,'+',3],[10,'-',2],[4,'+',5]
];
let order=[],index=0,score=0,correct=0,locked=false;
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}
function result(q){return q[1]==='+'?q[0]+q[2]:q[0]-q[2]}
function makeQuestionOrder(){order=shuffle(expressions.map((_,i)=>i));index=0;score=0;correct=0;locked=false}
function renderLegend(){
 $('#legend').innerHTML=palette.map((p,i)=>`<span class="color-dot" title="${p.name}" style="background:${p.hex}"></span>`).join('');
}
function updateStats(){
 $('#score').textContent=fa(score);$('#done').textContent=`${fa(index)} از ${fa(21)}`;
 $('#correct').textContent=fa(correct);$('#progress').style.width=`${index/21*100}%`;
}
function render(){
 updateStats();
 if(index>=21){finish();return}
 locked=false;$('#finish').classList.add('hidden');
 const q=expressions[order[index]],answer=result(q),colorIndex=answer%5;
 $('#equation').textContent=`${fa(q[0])} ${q[1]==='+'?'+':'−'} ${fa(q[2])} = ؟`;
 $('#feedback').className='feedback';$('#feedback').textContent='یکی از جواب‌ها را انتخاب کن 😊';
 const choices=new Set([answer]);
 while(choices.size<4){let v=Math.max(0,Math.min(10,answer+Math.floor(Math.random()*7)-3));choices.add(v)}
 const colors=[...choices].sort(()=>Math.random()-.5);
 $('#answers').innerHTML=colors.map(v=>{
   const p=palette[v%5];
   return `<button class="answer" data-value="${v}" style="background:${p.light};border:2px solid ${p.hex}">${fa(v)} <small style="font-size:11px">(${p.name})</small></button>`;
 }).join('');
 document.querySelectorAll('.answer').forEach(b=>b.addEventListener('click',()=>choose(Number(b.dataset.value),answer,colorIndex)));
}
function choose(value,answer,colorIndex){
 if(locked)return;
 if(value!==answer){
   $('#feedback').className='feedback bad';$('#feedback').textContent='نزدیک بود! دوباره حساب کن و تلاش کن 🌱';
   const wrong=document.querySelector(`.answer[data-value="${value}"]`);
   if(wrong){wrong.animate([{transform:'translateX(0)'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'translateX(0)'}],{duration:220});}
   return;
 }
 locked=true;score+=10;correct++;
 const shape=shapes[index],p=palette[colorIndex];
 const el=document.getElementById(shape);if(el){el.setAttribute('fill',p.hex);el.style.transition='fill .3s';}
 $('#feedback').className='feedback good';$('#feedback').textContent=`آفرین! جواب درست است؛ ${p.name} را انتخاب کردی! 🌟`;
 $('#fishCaption').textContent='چه رنگ قشنگی! ماهی‌ات دارد زیباتر می‌شود 💕';
 document.querySelectorAll('.answer').forEach(b=>b.disabled=true);
 index++;updateStats();
 setTimeout(render,950);
}
function finish(){
 updateStats();$('#equation').textContent='🎉 تمام شد!';
 $('#answers').innerHTML='';$('#feedback').textContent='تو یک هنرمند و ریاضی‌دان کوچولو هستی!';
 $('#finish').classList.remove('hidden');$('#fishCaption').textContent='ماهی رنگارنگ تو آماده است! 🐠';
}
function restart(){
 shapes.forEach(id=>{const el=document.getElementById(id);if(el)el.setAttribute('fill',id==='body'?'#fff':'#fff5c9')});
 makeQuestionOrder();$('#fishCaption').textContent='ماهی کوچولو منتظر رنگ‌های قشنگ توست!';render();
}
function speak(){
 const q=expressions[order[index]];if(!q)return;
 if(!('speechSynthesis' in window)){alert('خواندن صوتی در این مرورگر پشتیبانی نمی‌شود.');return}
 speechSynthesis.cancel();
 const msg=`${q[0]} ${q[1]==='+'?'به علاوه':'منهای'} ${q[2]} چند می‌شود؟`;
 const u=new SpeechSynthesisUtterance(msg);u.lang='fa-IR';u.rate=.8;speechSynthesis.speak(u);
}
$('#restart').addEventListener('click',restart);
$('#playAgain').addEventListener('click',restart);
$('#speak').addEventListener('click',speak);
renderLegend();restart();