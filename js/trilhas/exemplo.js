(()=>{
const aula=(id,titulo,texto)=>({id,titulo,texto,receita:["Leia a explicação","Feche a tela e recorde","Resolva o exemplo"]});
TRILHAS.exemplo={
nome:"Organização de estudos",
rosto:"EXEMPLO — substituir. Como planejar, revisar e testar o que se aprende no curso de medicina.",
estuda:["Planejamento semanal","Recordação ativa","Revisão espaçada"],
modulos:[
{nome:"Módulo 1: Planejamento",aulas:[aula("a1","Mapear a semana","EXEMPLO — liste aulas, plantões e sono antes de distribuir o estudo."),aula("a2","Priorizar temas","EXEMPLO — comece pelo que é cobrado em breve e você domina menos.")]},
{nome:"Módulo 2: Memória",aulas:[aula("a3","Recordação ativa","EXEMPLO — tente lembrar antes de reler."),aula("a4","Revisão espaçada","EXEMPLO — revise em intervalos crescentes.")]}],
revisao:["Refaça as receitas das 4 aulas","Faça o simulado","Revise as cartas erradas"],
pratica:"EXEMPLO — monte sua semana real e marque três blocos de recordação ativa.",
resolvida:{titulo:"Distribuir horas de estudo",enunciado:"EXEMPLO — há 12 h livres e 3 temas com pesos 3, 2 e 1. Quantas horas por tema?",etapas:[["Somar os pesos","3 + 2 + 1 → 6"],["Achar a hora por peso","12 ÷ 6 → 2 h"],["Distribuir","6 h, 4 h e 2 h"]],final:"6 h + 4 h + 2 h = 12 h"},
quiz:[{p:"O que é recordação ativa?",o:["Reler grifando","Tentar lembrar sem olhar","Copiar o slide"],c:1,exp:"Buscar a informação na memória fortalece a lembrança.",dica:"Envolve esforço."},{p:"Na revisão espaçada, os intervalos tendem a:",o:["aumentar","diminuir","ficar nulos"],c:0,exp:"Cada acerto permite esperar mais."}],
cola:[["R = e^(−t/S)","Modelo simplificado de esquecimento. R: fração lembrada; t: dias desde a revisão; S: estabilidade da memória; e: constante ≈ 2,718."]],
cartas:[["Recordação ativa é…","Lembrar sem consultar."],["Revisão espaçada é…","Rever em intervalos crescentes."],["Antes de planejar, faça…","Um mapa da semana."],["Simulado serve para…","Achar lacunas."],["Ao errar uma carta…","Revê-la logo."]]};
})();
