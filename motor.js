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
$("#abas").innerHTML=t?[["#/","Início"],[base,"Folha de rosto"],[base+"/quiz","Quiz"],[base+"/cola","Cola"],[base+"/lab","Laboratório"],[base+"/cartas","Cartas"]].map(x=>link(...x)).join(""):
["","trilhas","oficinas","exercicios","laboratorios","normas","sobre"].map((r,i)=>link("#/"+r,["Início","Trilhas","Oficinas","Exercícios","Laboratórios","Normas","Sobre"][i])).join("");
const h=x=>app.innerHTML=x;
const grade=f=>lista(ts.map(([k,v])=>f(k,v)));
if(t){
if(!pg)h(`<h1>${t.nome}</h1><p>${t.rosto}</p><h2>O que se estuda</h2>${lista(t.estuda)}${t.modulos.map(m=>`<h2>${m.nome}</h2>${m.aulas.length?lista(m.aulas.map(x=>link(base+"/aula/"+x.id,(feitas(id).includes(x.id)?"✓ ":"")+x.titulo))):"<p>Em breve</p>"}`).join("")}<h2>Revisão</h2>${lista(t.revisao,"ol")}<p>${link(base+"/simulado","Fazer o simulado")}</p><h2>Prática</h2><p>${t.pratica}</p><h2>Para fechar</h2><p>${link(base+"/resolvida","Atividades resolvidas")} · ${link(base+"/quiz","Quiz")} · ${link(base+"/cola","Cola")} · ${link(base+"/lab","Laboratórios")}</p>`);
else if(pg==="aula"){const l=aulas(t),i=l.findIndex(x=>x.id===n),x=l[i];if(!x)return location.hash=base;gravar("ultima",location.hash);
h(`<h1>${x.titulo}</h1><div class="receita"><h3>Receita</h3>${lista(x.receita,"ol")}</div><p>${x.texto}</p><p class="nota">EXEMPLO — substituir: figura, aplicações e exemplos práticos.</p>${quadro(t.resolvida)}<p><button class="forte" id="m"></button></p><nav>${l[i-1]?link(base+"/aula/"+l[i-1].id,"← Anterior"):""}${l[i+1]?link(base+"/aula/"+l[i+1].id,"Próxima →"):""}</nav>`);
const b=$("#m"),txt=()=>b.textContent=feitas(id).includes(n)?"✓ Estudada (desmarcar)":"Marcar como estudada";txt();
b.onclick=()=>{const f=feitas(id);gravar("feitas:"+id,f.includes(n)?f.filter(y=>y!==n):[...f,n]);txt()}}
else if(pg==="quiz"||pg==="simulado"){h(`<h1>${pg==="quiz"?"Quiz":"Simulado"}</h1><div id="q"></div>`);quiz(t.quiz,$("#q"))}
else if(pg==="cola")h(`<h1>Cola</h1>${t.cola.map(([f,e])=>`<p class="formula">${f}</p><p>${e}</p>`).join("")}`);
else if(pg==="resolvida")h(`<h1>Atividades resolvidas</h1>${quadro(t.resolvida)}`);
else if(pg==="cartas"){h(`<h1>Revisão do dia</h1><div id="jogo"></div>`);cartas(id)}
else{h("");lab()}
}else if(!a){const u=ler("ultima","");h(`<h1>Boas-vindas ao seu segundo cérebro</h1>${grade((k,v)=>`${link("#/t/"+k,v.nome)}: ${feitas(k).length} de ${aulas(v).length} aulas <progress max="${aulas(v).length}" value="${feitas(k).length}"></progress>`)}<h2>Acesso rápido</h2>${lista([link(u||"#/t/exemplo","Continuar de onde parei"),link("#/t/exemplo/cartas","Revisão do dia"),"Novidades: primeira versão publicada"])}`)}
else if(a==="trilhas")h(`<h1>Matérias e trilhas</h1>${grade((k,v)=>link("#/t/"+k,v.nome))}`);
else if(a==="exercicios")h(`<h1>Exercícios</h1>${grade((k,v)=>`${v.nome}: ${link("#/t/"+k+"/quiz","quiz")} e ${link("#/t/"+k+"/simulado","simulado")}`)}`);
else if(a==="laboratorios")h(`<h1>Laboratórios</h1>${grade((k,v)=>link("#/t/"+k+"/lab",v.nome))}`);
else if(a==="normas"){h(`<h1>Consulta de normas</h1><input id="b" aria-label="Buscar norma" placeholder="Buscar norma"><div id="r"></div>`);const f=()=>$("#r").innerHTML=NORMAS.filter(x=>(x.nome+x.resumo).toLowerCase().includes($("#b").value.toLowerCase())).map(x=>`<h3>${x.nome}</h3><p>${x.resumo}</p>`).join("")||"<p>Nada encontrado. Tente outra palavra.</p>";$("#b").oninput=f;f()}
else if(a==="oficinas")h("<h1>Oficinas</h1><p>Em breve</p>");
else h("<h1>Sobre</h1><p>EXEMPLO — organização de estudos para estudantes de medicina.</p>");
scrollTo(0,0)}
addEventListener("hashchange",rota);rota();
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js");
