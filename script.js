const all=s=>[...document.querySelectorAll(s)],cl=v=>Math.min(1,Math.max(0,v));
const words=document.querySelector('.words');
[...words.childNodes].forEach(n=>{const f=document.createDocumentFragment();
  n.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim()){f.append(t);return}
    const s=document.createElement(n.nodeName==='EM'?'em':'span');s.textContent=t;const w=document.createElement('span');w.append(s);f.append(w)});
  n.replaceWith(f)});
const ws=[...words.children],arts=all('article'),stacks=all('.stack'),curtain=document.querySelector('.curtain');
let last=0;
const links=all('nav a'),lens=document.querySelector('.lens');
function spy(){
  let cur=links[0];
  links.forEach(a=>{if(document.querySelector(a.hash).getBoundingClientRect().top<=innerHeight*.5)cur=a});
  links.forEach(a=>a.classList.toggle('on',a===cur));
  lens.style.width=cur.offsetWidth+'px';lens.style.transform=`translateX(${cur.offsetLeft}px)`;
}
all('.glass').forEach(g=>g.addEventListener('pointermove',e=>{const r=g.getBoundingClientRect();g.style.setProperty('--x',e.clientX-r.left+'px');g.style.setProperty('--y',e.clientY-r.top+'px')}));
function frame(){
  const H=innerHeight;
  all('.pin').forEach(s=>s.style.setProperty('--p',cl(-s.getBoundingClientRect().top/(s.offsetHeight-H))));
  const p=+document.getElementById('work').style.getPropertyValue('--p');
  arts.forEach((a,i)=>a.classList.toggle('show',p*arts.length>=i-.1));
  spy();
  const r=words.getBoundingClientRect(),k=cl((H*.9-r.top)/(H*.6));
  ws.forEach((w,i)=>w.classList.toggle('off',i/ws.length>=k));
  all('.mq').forEach(m=>m.style.setProperty('--m',(m.parentNode.getBoundingClientRect().top-H/2)*m.dataset.s+'px'));
  stacks.forEach((c,i)=>{const n=stacks[i+1];if(n)c.style.setProperty('--sc',1-cl(1-(n.getBoundingClientRect().top-H*.12)/H)*.08)});
  const top=document.getElementById('contact').getBoundingClientRect().top;
  if(top<H*.8&&last>=H*.8){curtain.classList.remove('go');void curtain.offsetWidth;curtain.classList.add('go')}
  last=top;
}
addEventListener('scroll',()=>requestAnimationFrame(frame),{passive:true});addEventListener('resize',frame);frame();
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)),{threshold:.3});
all('.rv,.g').forEach(e=>io.observe(e));

const burger=document.querySelector('.burger'),menu=document.querySelector('nav');
const setMenu=o=>{menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)};
burger.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
addEventListener('click',e=>{if(!burger.contains(e.target))setMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
