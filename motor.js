const $=s=>document.querySelector(s), app=$("#app");
const ler=(k,p)=>{try{return JSON.parse(localStorage.getItem(k))??p}catch{return p}};
const gravar=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const escuro=matchMedia("(prefers-color-scheme: dark)");
const pintar=()=>document.documentElement.dataset.tema=ler("tema",escuro.matches?"escuro":"claro");
pintar();escuro.onchange=pintar;
$("#tema").onclick=()=>{gravar("tema",document.documentElement.dataset.tema==="escuro"?"claro":"escuro");pintar()};
const lista=(a,t="ul")=>`<${t}>${a.map(x=>`<li>${x}</li>`).join("")}</${t}>`;
const link=(h,n)=>`<a href="${h}">${n}</a>`;
const aulas=t=>t.modulos.flatMap(m=>m.aulas);
const feitas=id=>ler("feitas:"+id,[]);

function quadro(q){return `<section class="quadro"><h3>${q.titulo}</h3><p><strong>${q.enunciado}</strong></p><p class="nota">Receita: somar, dividir, distribuir</p>${lista(q.etapas.map(([a,b])=>`<strong>${a}</strong><br>${b}`),"ol")}<p class="final">${q.final}</p></section>`}
function quiz(qs,alvo){let i=0,acertos=0;const passo=()=>{const q=qs[i];if(!q){alvo.innerHTML=`<p class="final">${acertos} de ${qs.length} na primeira tentativa</p>`;return}
let errou=false;alvo.innerHTML=`<p><strong>${q.p}</strong></p>${q.o.map((o,n)=>`<button data-n="${n}">${o}</button>`).join("")}<p aria-live="polite"></p>`;
const r=alvo.querySelector("[aria-live]");alvo.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{
if(+b.dataset.n!==q.c){errou=true;r.className="erro";r.textContent="✗ Errou."+(q.dica?" Dica: "+q.dica:"");return}
if(!errou)acertos++;r.className="ok";r.textContent="✓ Certo. "+q.exp;alvo.querySelectorAll("[data-n]").forEach(x=>x.disabled=true);
const p=document.createElement("button");p.textContent="Próxima pergunta";p.onclick=()=>{i++;passo()};alvo.append(p)})};passo()}
function cartas(id){const t=TRILHAS[id],k="cartas:"+id,est=ler(k,{}),agora=Date.now();
const i=t.cartas.findIndex((_,n)=>!est[n]||est[n].quando<=agora),alvo=$("#jogo");
if(i<0){alvo.innerHTML="<p>Nenhuma carta para agora. Volte mais tarde.</p>";return}
alvo.innerHTML=`<p><strong>${t.cartas[i][0]}</strong></p><button>Mostrar resposta</button>`;
alvo.querySelector("button").onclick=()=>{alvo.innerHTML=`<p><strong>${t.cartas[i][0]}</strong></p><p>${t.cartas[i][1]}</p>`;
["Errei","Difícil","Bom","Fácil"].forEach((n,g)=>{const b=document.createElement("button");b.textContent=n;b.onclick=()=>{
const ant=est[i]?.dias||0,dias=[0,Math.max(1,ant*1.2),Math.max(3,ant*2.5),Math.max(7,ant*4)][g];
est[i]={dias,quando:Date.now()+(g?dias*864e5:6e4)};gravar(k,est);cartas(id)};alvo.append(b)})}}
function lab(){app.insertAdjacentHTML("beforeend",`<h2>Curva do esquecimento</h2><p>Mude a estabilidade (S) e veja quanto se mantém em 14 dias.</p><label>S, em dias: <input id="s" type="range" min="1" max="20" value="4"></label><canvas width="600" height="260" role="img" aria-label="Curva de retenção"></canvas><p id="res" aria-live="polite"></p>`);
const s=$("#s"),c=$("canvas"),x=c.getContext("2d");const d=()=>{x.clearRect(0,0,600,260);x.strokeStyle=getComputedStyle(document.body).color;x.lineWidth=3;x.beginPath();
for(let i=0;i<=140;i++){const px=i*600/140,py=250-240*Math.exp(-i/10/s.value);i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();
$("#res").textContent=`S = ${s.value}. Após 7 dias: ${Math.round(100*Math.exp(-7/s.value))}% (modelo simplificado).`};s.oninput=d;d()}

function rota(){const [a="",id,pg,n]=location.hash.slice(2).split("/");const ts=Object.entries(TRILHAS);
const t=a==="t"&&TRILHAS[id],base="#/t/"+id;
document.body.classList.toggle("inicio",!a);$("#abas").innerHTML=t?[["#/","Início"],[base,"Folha de rosto"],[base+"/quiz","Quiz"],[base+"/cola","Cola"],[base+"/lab","Laboratório"],[base+"/cartas","Cartas"]].map(x=>link(...x)).join(""):
["","trilhas","oficinas","exercicios","laboratorios","normas","sobre"].map((r,i)=>link("#/"+r,["🏠 Painel","📚 Trilhas","🛠️ Oficinas","✅ Exercícios","🧪 Laboratórios","📋 Normas","ℹ️ Sobre"][i])).join("");
document.querySelectorAll("#abas a").forEach(l=>l.getAttribute("href")===(location.hash||"#/")&&l.setAttribute("aria-current","page"));const h=x=>app.innerHTML=x;
const grade=f=>lista(ts.map(([k,v])=>f(k,v)));
if(t){
if(!pg)h(`<h1>${t.nome}</h1><p>${t.rosto}</p><h2>O que se estuda</h2>${lista(t.estuda)}${t.modulos.map(m=>`<h2>${m.nome}</h2>${m.aulas.length?lista(m.aulas.map(x=>link(base+"/aula/"+x.id,(feitas(id).includes(x.id)?"✓ ":"")+x.titulo))):"<p>Em breve</p>"}`).join("")}<h2>Revisão</h2>${lista(t.revisao,"ol")}<p>${link(base+"/simulado","Fazer o simulado")}</p><h2>Prática</h2><p>${t.pratica}</p><h2>Para fechar</h2><p>${link(base+"/resolvida","Atividades resolvidas")} · ${link(base+"/quiz","Quiz")} · ${link(base+"/cola","Cola")} · ${link(base+"/lab","Laboratórios")}</p>`);
else if(pg==="aula"){const l=aulas(t),i=l.findIndex(x=>x.id===n),x=l[i];if(!x)return location.hash=base;gravar("ultima",location.hash);
h(`<h1>${x.titulo}</h1><div class="receita"><h3>Receita</h3>${lista(x.receita,"ol")}</div><p>${x.texto}</p><p class="nota">EXEMPLO — substituir: figura, aplicações e exemplos práticos.</p>${quadro(t.resolvida)}<p><button class="forte" id="m"></button></p><nav>${l[i-1]?link(base+"/aula/"+l[i-1].id,"← Anterior"):""}${l[i+1]?link(base+"/aula/"+l[i+1].id,"Próxima →"):""}</nav>`);
const b=$("#m"),txt=()=>b.textContent=feitas(id).includes(n)?"✓ Estudada (desmarcar)":"Marcar como estudada";txt();
b.onclick=()=>{const f=feitas(id);gravar("feitas:"+id,f.includes(n)?f.filter(y=>y!==n):[...f,n]);const g=ler("log",[]).filter(e=>e.n!==n);if(!f.includes(n))g.push({n,titulo:x.titulo,q:Date.now()});gravar("log",g);txt()}}
else if(pg==="quiz"||pg==="simulado"){h(`<h1>${pg==="quiz"?"Quiz":"Simulado"}</h1><div id="q"></div>`);quiz(t.quiz,$("#q"))}
else if(pg==="cola")h(`<h1>Cola</h1>${t.cola.map(([f,e])=>`<p class="formula">${f}</p><p>${e}</p>`).join("")}`);
else if(pg==="resolvida")h(`<h1>Atividades resolvidas</h1>${quadro(t.resolvida)}`);
else if(pg==="cartas"){h(`<h1>Revisão do dia</h1><div id="jogo"></div>`);cartas(id)}
else{h("");lab()}
}else if(!a)painel(ts,h);
else if(a==="trilhas")h(`<h1>Matérias e trilhas</h1>${grade((k,v)=>link("#/t/"+k,v.nome))}`);
else if(a==="exercicios")h(`<h1>Exercícios</h1>${grade((k,v)=>`${v.nome}: ${link("#/t/"+k+"/quiz","quiz")} e ${link("#/t/"+k+"/simulado","simulado")}`)}`);
else if(a==="laboratorios")h(`<h1>Laboratórios</h1>${grade((k,v)=>link("#/t/"+k+"/lab",v.nome))}`);
else if(a==="normas"){h(`<h1>Consulta de normas</h1><input id="b" aria-label="Buscar norma" placeholder="Buscar norma"><div id="r"></div>`);const f=()=>$("#r").innerHTML=NORMAS.filter(x=>(x.nome+x.resumo).toLowerCase().includes($("#b").value.toLowerCase())).map(x=>`<h3>${x.nome}</h3><p>${x.resumo}</p>`).join("")||"<p>Nada encontrado. Tente outra palavra.</p>";$("#b").oninput=f;f()}
else if(a==="oficinas")h("<h1>Oficinas</h1><p>Em breve</p>");
else h("<h1>Sobre</h1><p>EXEMPLO — organização de estudos para estudantes de medicina.</p>");
scrollTo(0,0)}
function painel(ts,h){const total=ts.reduce((s,[,v])=>s+aulas(v).length,0),vistas=ts.reduce((s,[k])=>s+feitas(k).length,0);
const rev=ts.reduce((s,[k,v])=>{const e=ler("cartas:"+k,{});return s+v.cartas.filter((_,i)=>!e[i]||e[i].quando<=Date.now()).length},0);
const log=ler("log",[]),hoje=new Date(),dias=[...Array(7)].map((_,i)=>{const d=new Date(hoje);d.setDate(d.getDate()-6+i);return d});
const v=dias.map(d=>log.filter(e=>new Date(e.q).toDateString()===d.toDateString()).length),max=Math.max(4,...v),pt=v.map((n,i)=>[40+i*85,170-n/max*140]);
const cartao=(c,r,n,s,u)=>`<a class="cartao ${c}" href="${u}">${r}<b>${n}</b><small>${s}</small></a>`;
const tar=["Revisar as cartas do dia","Fazer o simulado","Estudar uma aula","Fazer uma pausa"],ok=ler("tarefas",[]);
const y=hoje.getFullYear(),m=hoje.getMonth(),ini=new Date(y,m,1).getDay(),fim=new Date(y,m+1,0).getDate();
h(`<section class="hero"><div><p>PLATAFORMA DE ENSINO</p><h1>2 Cérebro MED</h1><p>Anatomia, clínica e resumos organizados para cada ciclo</p><a class="botao" href="#/trilhas">Explorar conteúdos →</a></div><img src="img/banner.webp" alt="Ilustrações anatômicas de coração, cérebro, crânio, coluna e tórax"></section>
<h2 class="esq">Bons estudos!</h2><div class="cartoes">${cartao("az","Aulas vistas",vistas,"de "+total,"#/trilhas")}${cartao("ro","Em revisão",rev,"cartas para hoje","#/t/exemplo/cartas")}${cartao("vd","Trilhas",ts.length,"em andamento","#/trilhas")}${cartao("am","Progresso",Math.round(100*vistas/total)+"%","das aulas",ler("ultima","")||"#/t/exemplo")}</div>
<div class="grade"><div><section class="bloco"><h3>Evolução semanal</h3><svg viewBox="0 0 590 200" role="img" aria-label="Aulas estudadas nos últimos 7 dias: ${v.join(", ")}"><polygon class="area" points="40,170 ${pt.join(" ")} 550,170"/><polyline class="linha" points="${pt.join(" ")}"/>${pt.map(([px,py],i)=>`<circle cx="${px}" cy="${py}" r="6"/><text x="${px}" y="194">${dias[i].toLocaleDateString("pt-BR",{weekday:"short"}).slice(0,3)}</text><text x="${px}" y="${py-12}">${v[i]}</text>`).join("")}</svg></section>
<section class="bloco"><h3>Atividade recente</h3>${log.length?lista(log.slice(-4).reverse().map(e=>`✓ ${e.titulo} <small>${new Date(e.q).toLocaleDateString("pt-BR")}</small>`)):"<p>Marque uma aula como estudada para ela aparecer aqui.</p>"}</section></div>
<div><section class="bloco ro"><h3>Lista de tarefas</h3>${tar.map((x,i)=>`<label class="tarefa"><input type="checkbox" data-i="${i}" ${ok.includes(i)?"checked":""}> ${x}</label>`).join("")}</section>
<section class="bloco az"><h3>${hoje.toLocaleDateString("pt-BR",{month:"long",year:"numeric"})}</h3><div class="cal">${[..."DSTQQSS"].map(d=>`<b>${d}</b>`).join("")}${"<span></span>".repeat(ini)}${[...Array(fim)].map((_,i)=>`<span class="${i+1===hoje.getDate()?"hoje":""}">${i+1}</span>`).join("")}</div></section></div></div>`);
app.querySelectorAll("[data-i]").forEach(c=>c.onchange=()=>gravar("tarefas",[...app.querySelectorAll("[data-i]:checked")].map(x=>+x.dataset.i)))}
addEventListener("hashchange",rota);rota();
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js");
