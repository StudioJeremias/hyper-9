const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const liga=(a,t,w="5531995000103")=>{a.href=`https://wa.me/${w}?text=${encodeURIComponent(t)}`;a.target="_blank";a.rel="noopener"},OLA="Olá! Vi o site da Hyper 9 e quero treinar aí. Como funciona?";
$$("[data-wa]").forEach(a=>liga(a,OLA));$$("[data-wa2]").forEach(a=>liga(a,"Olá! Vi o site da Hyper 9 e quero treinar na unidade Santo Antônio. Como funciona?","5531990670103"));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("ab",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("ab"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{const t=$(".topo").offsetHeight;nav.classList.toggle("on",scrollY>t*.7);$(".wa").classList.toggle("off",scrollY<t*.8)};addEventListener("scroll",rola,{passive:true});rola();
// entradas
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.2,rootMargin:"0px 0px -6% 0px"});$$("[data-v],[data-p]").forEach(e=>io.observe(e));
// mapa
const MP=[["-20.7502971,-42.8826755","R. dos Passos, 387, João Mariano, Viçosa, MG",$("[data-rota]").href],["Av.%20Humberto%20Castelo%20Branco%2C%201000%2C%20Santo%20Ant%C3%B4nio%2C%20Vi%C3%A7osa%20MG","Av. Humberto Castelo Branco, 1000, Santo Antônio, Viçosa, MG","https://www.google.com/maps/search/?api=1&query=Hyper9%20Academia%20Av.%20Humberto%20Castelo%20Branco%201000%20Vi%C3%A7osa%20MG"]];
$$("[data-m]").forEach((b,i)=>b.onclick=()=>{$$("[data-m]").forEach(x=>x.setAttribute("aria-pressed",x==b));$("[data-end]").textContent=MP[i][1];$("[data-rota]").href=MP[i][2];$(".mapa iframe").src=`https://maps.google.com/maps?q=${MP[i][0]}&z=17&hl=pt-BR&output=embed`});
// horário e relógio de Viçosa
const H={0:[9,12],1:[5,21],2:[5,21],3:[5,21],4:[5,21],5:[5,21],6:[8,12]},SG=["1111110","0110000","1101101","1111001","0110011","1011011","1011111","1110000","1111111","1111011"];
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value])),d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),t=+p.hour+p.minute/60,[a,z]=H[d],on=t>=a&&t<z,s=on?`até as ${z}h de hoje`:t<a?`abre hoje às ${a}h`:`abre amanhã às ${H[(d+1)%7][0]}h`;
document.body.classList.toggle("aberta",on);$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=s[0].toUpperCase()+s.slice(1);$("[data-status2]").textContent=(on?"Aberta agora, ":"Fechada agora, ")+s;$$(".dias li").forEach(l=>l.classList.toggle("hoje",l.dataset.d.split(",").includes(""+d)));
const n=p.hour.padStart(2,"0")+p.minute.padStart(2,"0");$$("[data-dg]").forEach((g,i)=>$$("path",g).forEach((x,k)=>x.classList.toggle("on",SG[n[i]][k]=="1")))};hora();setInterval(hora,10000);
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
