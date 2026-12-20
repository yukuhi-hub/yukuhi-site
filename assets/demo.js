const buttons=document.querySelectorAll('.switch button');
const fields=['task','result','cause','cases','reason'].map(id=>document.getElementById(id));
const scenarios=[fields.map(el=>el?.innerHTML),['【別の事例】研磨が4時間遅れた。6月18日の納期を守れる？','現状は6月19日納品の見込み（1日遅れ）','研磨機の復旧に4時間かかり、次の検査枠に<span class="end14">間に合わない。</span>','<tr><th>稼働時間の延長</th><td>6/18</td><td>研磨・検査<span class="end14">で残業</span></td></tr><tr class="best14"><th>生産計画の<span class="end14">組み換え</span></th><td>6/18</td><td>検査順を<span class="end14">入れ替え</span></td></tr><tr><th>代替設備の活用</th><td>6/19</td><td>別の研磨機<span class="end14">も満杯</span></td></tr>','納期に余裕のある注文と検査順を入れ替えれば、両方の納期を守れ<span class="end14">ます。</span>']];
const comparison=document.querySelector('.compare14');
buttons.forEach((b,i)=>b.onclick=()=>{
 comparison.dataset.case=i===0?'before':'after';

 buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));fields.forEach((el,j)=>el.innerHTML=scenarios[i][j])});

const picks=Array.from(document.querySelectorAll('.viewer .pick button'));
const modal=document.querySelector('#enlarge');
let selected=0;
function attachScreen(id){
 const host=document.getElementById(id),root=host.attachShadow({mode:'open'});
 function fit(){const panel=root.querySelector('.frame');if(!panel||!host.clientWidth)return;
 if(selected===3){host.style.height='auto';return}
 const factor=host.clientWidth/1030;panel.style.transform='scale('+factor+')';host.style.height=Math.ceil(panel.offsetHeight*factor)+'px'}
 const ob=new ResizeObserver(fit);ob.observe(host);
 return function(){root.replaceChildren(document.getElementById('preview-style').content.cloneNode(true),document.getElementById('page'+selected).content.cloneNode(true));fit();requestAnimationFrame(fit)};
}
const viewport=modal.querySelector('.scroll9');
const swipeHint=document.createElement('div');
swipeHint.className='swipe14';
swipeHint.textContent='左右にスワイプしてご覧ください';
swipeHint.hidden=true;
viewport.before(swipeHint);
function updateSwipeHint(){
 swipeHint.hidden=!modal.open || viewport.scrollWidth<=viewport.clientWidth;
}
const swipeObserver=new ResizeObserver(updateSwipeHint);
swipeObserver.observe(viewport);
swipeObserver.observe(document.getElementById('largeSample'));
const smallView=attachScreen('sample'),largeView=attachScreen('largeSample');
function showPage(i){
 selected=i;picks.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 const caption=picks[i].dataset.caption;
 const tail=document.createElement('span');
 tail.className='end14';
 tail.textContent=caption.slice(-5);
 document.querySelector('.viewer .description').replaceChildren(caption.slice(0,-5),tail);smallView()
 document.querySelector('.viewer .shot').setAttribute('aria-label',picks[i].textContent+'を拡大')
}
showPage(3);
function openView(){modal.setAttribute('data-view',String(selected));modal.querySelector('strong').textContent=picks[selected].textContent+'（画面例）';modal.showModal();largeView();viewport.scrollTo(0,0);updateSwipeHint()}
picks.forEach((el,i)=>el.onclick=()=>showPage(i));
document.querySelector('.viewer .shot').onclick=openView;
document.querySelector('.viewer .expand').onclick=openView;
modal.querySelector('button').onclick=()=>modal.close();
window.addEventListener('hashchange',()=>{if(modal.open)modal.close()});
