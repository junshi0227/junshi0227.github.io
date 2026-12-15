(()=>{
const controls=document.querySelectorAll('.demo button');
const byId=id=>document.getElementById(id);
const routes=[
 ['A → C → B → D → A','两次斜穿空白区，沿两侧圆弧反向绕行。考核要求连续完成 3 圈后停车。'],
 ['A → B → C → D → A','两段直线与两段圆弧交替行驶。每经过一个标记点亮一次双灯，回到 A 点停车。'],
 ['A → B','从 A 点出发，直行穿过空白区，抵达 B 点后停车并亮双灯。']
];
controls.forEach((button,n)=>button.addEventListener('click',()=>{
 controls.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 byId('arcs').style.display=n===2?'none':'';
 byId('rightarc').setAttribute('d',n?'M486 49A86 86 0 0 1 572 135A86 86 0 0 1 486 221':'M486 221A86 86 0 0 0 572 135A86 86 0 0 0 486 49');
 byId('first').setAttribute('d',n?'M174 49L330 49L486 49':'M174 49L273 103.58L486 221');
 byId('second').setAttribute('d',n?'M486 221L330 221L174 221':'M486 49L387 103.58L174 221');
 byId('second').style.display=n===2?'none':'';
 document.querySelector('.demo output').textContent=routes[n][0];
 document.querySelector('.demo figcaption').textContent=routes[n][1];
}));
const el=byId,dlg=el('viewer'),pane=el('pane'),big=el('big')
let block,src,scale=1,drag=null
function zoom(v){
 let x=(pane.scrollLeft+pane.clientWidth/2)/Math.max(big.clientWidth,1),y=(pane.scrollTop+pane.clientHeight/2)/Math.max(big.clientHeight,1)
 scale=Math.min(7,Math.max(1,v))
 const w=Math.min(pane.clientWidth-16,(pane.clientHeight-16)*big.naturalWidth/big.naturalHeight)
 big.style.width=Math.round(w*scale)+'px'
 pane.scrollLeft=Math.min(.99,x)*big.clientWidth-pane.clientWidth/2
 pane.scrollTop=Math.min(.99,y)*big.clientHeight-pane.clientHeight/2
 el('less').disabled=scale<=1;el('more').disabled=scale>=7
}
function show(orig){
 src=orig
 el('caption').textContent=block.dataset.title+(orig?' · 报告原图':' · 简图')
 el('swap').textContent=orig?'查看简图':'报告原图'
 big.alt=el('caption').textContent
 big.onload=()=>{zoom(1);if(pane.clientWidth<650){zoom(orig?2.5:1.8);pane.scrollLeft=pane.scrollTop=0}}
 big.src=orig ? block.querySelector('.original').href : block.querySelector('.diagram img').src
}
document.querySelectorAll('.chart').forEach(b=>{
 b.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{block=b;dlg.showModal();show(btn.classList.contains('source'))})
})
el('swap').onclick=()=>show(!src)
el('less').onclick=()=>zoom(scale/1.5)
el('more').onclick=()=>zoom(scale*1.5)
el('fit').onclick=()=>zoom(1)
el('done').onclick=()=>dlg.close()
window.addEventListener('resize',()=>{if(dlg.open)zoom(scale)})
dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
pane.ondblclick=()=>zoom(scale===1?2.4:1)
pane.onpointerdown=e=>{if(e.pointerType==='mouse'){pane.setPointerCapture(e.pointerId);drag=[e.clientX+pane.scrollLeft,e.clientY+pane.scrollTop];pane.classList.add('grab')}}
pane.onpointermove=e=>{if(drag){pane.scrollLeft=drag[0]-e.clientX;pane.scrollTop=drag[1]-e.clientY}}
pane.onlostpointercapture=()=>{drag=null;pane.classList.remove('grab')}

})();
