const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const liga=(a,t,w="5531995000103")=>{a.href=`https://wa.me/${w}?text=${encodeURIComponent(t)}`;a.target="_blank";a.rel="noopener"},OLA="Olá! Vi o site da Hyper 9 e quero treinar aí. Como funciona?";
$$("[data-wa]").forEach(a=>liga(a,OLA));$$("[data-wa2]").forEach(a=>liga(a,"Olá! Vi o site da Hyper 9 e quero treinar na unidade Santo Antônio. Como funciona?","5531990670103"));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("ab",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("ab"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{const t=$(".topo").offsetHeight;nav.classList.toggle("on",scrollY>t*.7);$(".wa").classList.toggle("off",scrollY<t*.8)};addEventListener("scroll",rola,{passive:true});rola();
// entradas
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.2,rootMargin:"0px 0px -6% 0px"});$$("[data-v],[data-p]").forEach(e=>io.observe(e));
// jogo da velha contra a preguiça: ela só joga bem de vez em quando
const LN=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],cs=$$("[data-c]"),risco=$(".tab__r"),fala=t=>$("[data-fala]").textContent=t;let q,fim,trava,pt=[0,0],vez=0;
const env=t=>liga($("[data-envia]"),t),fecha=p=>LN.find(l=>l.every(i=>q[i]==p)),falta=p=>{for(const l of LN){const v=l.filter(i=>!q[i]);if(v.length==1&&l.filter(i=>q[i]==p).length==2)return v[0]}};
const novo=()=>{vez++;q=Array(9).fill("");fim=trava=false;cs.forEach((c,i)=>{c.className="";c.disabled=false;c.setAttribute("aria-label",`Casa ${i+1}, vazia`)});risco.classList.remove("on");$("[data-novo]").textContent="Recomeçar";fala("Sua vez. Toque em uma casa.");if(!pt[0]&&!pt[1])env(OLA)};
const poe=(i,p)=>{q[i]=p;const c=cs[i];c.classList.add(p);c.disabled=true;c.setAttribute("aria-label",`Casa ${i+1}, ${p=="eu"?"sua":"da preguiça"}`)};
const acaba=(t,m)=>{fim=true;cs.forEach(c=>c.disabled=true);fala(t);env(m);$("[data-novo]").textContent="Jogar de novo"};
const confere=p=>{const l=fecha(p);if(l){l.forEach(i=>cs[i].classList.add("g"));const P=i=>[50+i%3*100,50+(i/3|0)*100],[a,b]=[P(l[0]),P(l[2])],k=.16;$("path",risco).setAttribute("d",`M${a[0]-(b[0]-a[0])*k} ${a[1]-(b[1]-a[1])*k}L${b[0]+(b[0]-a[0])*k} ${b[1]+(b[1]-a[1])*k}`);risco.getBoundingClientRect();risco.classList.add("on");
const e=p=="eu"?0:1,n=$(e?"[data-ela]":"[data-eu]");n.textContent=++pt[e];n.classList.remove("mais");n.offsetWidth;n.classList.add("mais");
e?acaba("Essa foi da preguiça. Peça a revanche.","Olá! A preguiça ganhou de mim no site da Hyper 9 e eu quero dar o troco no treino. Como funciona?"):acaba("Você venceu a preguiça!","Olá! Venci a preguiça no site da Hyper 9 e quero começar a treinar. Como funciona?");return true}
if(q.every(Boolean)){acaba("Deu velha. Desempate no treino.","Olá! Empatei com a preguiça no site da Hyper 9 e quero desempatar no treino. Como funciona?");return true}};
const ela=()=>{const v=q.map((x,i)=>x?-1:i).filter(i=>i>=0),g=falta("ela"),b=falta("eu"),r=Math.random();let i,t;
if(g!=null&&r<.55){i=g}else if(b!=null&&r<.45){i=b;t="A preguiça acordou e bloqueou. Sua vez."}else{i=v[Math.random()*v.length|0];t="A preguiça bocejou e jogou. Sua vez."}
poe(i,"ela");trava=false;confere("ela")||fala(t||"Sua vez.")};
cs.forEach((c,i)=>c.onclick=()=>{if(fim||trava||q[i])return;poe(i,"eu");if(confere("eu"))return;trava=true;fala("A preguiça está pensando...");const n=vez;setTimeout(()=>n==vez&&ela(),calmo?0:750)});$("[data-novo]").onclick=novo;novo();
// mapa
const MP=[["-20.7502971,-42.8826755","R. dos Passos, 387, João Mariano, Viçosa, MG",$("[data-rota]").href],["Av.%20Humberto%20Castelo%20Branco%2C%201000%2C%20Santo%20Ant%C3%B4nio%2C%20Vi%C3%A7osa%20MG","Av. Humberto Castelo Branco, 1000, Santo Antônio, Viçosa, MG","https://www.google.com/maps/search/?api=1&query=Hyper9%20Academia%20Av.%20Humberto%20Castelo%20Branco%201000%20Vi%C3%A7osa%20MG"]];
$$("[data-m]").forEach((b,i)=>b.onclick=()=>{$$("[data-m]").forEach(x=>x.setAttribute("aria-pressed",x==b));$("[data-end]").textContent=MP[i][1];$("[data-rota]").href=MP[i][2];$(".mapa iframe").src=`https://maps.google.com/maps?q=${MP[i][0]}&z=17&hl=pt-BR&output=embed`});
// horário e relógio de Viçosa
const H={0:[9,12],1:[5,21],2:[5,21],3:[5,21],4:[5,21],5:[5,21],6:[8,12]},SG=["1111110","0110000","1101101","1111001","0110011","1011011","1011111","1110000","1111111","1111011"];
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value])),d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),t=+p.hour+p.minute/60,[a,z]=H[d],on=t>=a&&t<z,s=on?`até as ${z}h de hoje`:t<a?`abre hoje às ${a}h`:`abre amanhã às ${H[(d+1)%7][0]}h`;
document.body.classList.toggle("aberta",on);$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=s[0].toUpperCase()+s.slice(1);$("[data-status2]").textContent=(on?"Aberta agora, ":"Fechada agora, ")+s;$$(".dias li").forEach(l=>l.classList.toggle("hoje",l.dataset.d.split(",").includes(""+d)));
const n=p.hour.padStart(2,"0")+p.minute.padStart(2,"0");$$("[data-dg]").forEach((g,i)=>$$("path",g).forEach((x,k)=>x.classList.toggle("on",SG[n[i]][k]=="1")))};hora();setInterval(hora,10000);
