
"use strict";
const NAV=[["index.html","Início"],["sobre.html","Nossa história"],["produtos.html","Cardápio"],["oficina.html","Oficinas"],["contato.html","Contato"],["reserva.html","Reservar"]];
const PRODUTOS=[
{n:"Café coado da casa",p:"R$ 7,00",c:"Cafés",d:"Café especial passado na hora, com aroma e sabor de aconchego.",img:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=85",alt:"Café coado servido em uma xícara"},
{n:"Latte cremoso",p:"R$ 14,00",c:"Cafés",d:"Espresso encorpado com leite vaporizado e uma camada cremosa.",img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=85",alt:"Latte com arte feita na espuma"},
{n:"Bolo caseiro",p:"R$ 9,00",c:"Comidas",d:"Fatia macia, receita de família e aquele gostinho de feito em casa.",img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=85",alt:"Bolo artesanal decorado"},
{n:"Pão de queijo",p:"R$ 8,00",c:"Comidas",d:"Douradinho por fora, macio por dentro. Melhor ainda quentinho.",img:"https://images.unsplash.com/photo-1608198093002-ad4e005484e5?auto=format&fit=crop&w=800&q=85",alt:"Pães e quitutes recém-assados"},
{n:"Caneca artesanal",p:"R$ 58,00",c:"Ateliê",d:"Peça feita à mão em nosso ateliê. Cada uma tem sua própria personalidade.",img:"https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=85",alt:"Caneca artesanal de cerâmica"},
{n:"Livro para levar",p:"R$ 25,00",c:"Livros",d:"Uma seleção de livros usados esperando uma nova história.",img:"https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=85",alt:"Livros empilhados sobre uma mesa"}];
const OFICINAS=[
{id:"ceramica",n:"Cerâmica feita à mão",q:"Sábados, às 9h",p:"R$ 90,00",d:"Modele sua própria caneca e descubra o prazer de criar com as mãos.",img:"https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=900&q=85",alt:"Peças de cerâmica artesanal"},
{id:"aromas",n:"Velas e aromas",q:"Quartas, às 19h",p:"R$ 70,00",d:"Crie uma vela perfumada inspirada em uma lembrança especial.",img:"https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85",alt:"Velas artesanais acesas"},
{id:"bordado",n:"Bordado livre",q:"Domingos, às 15h",p:"R$ 60,00",d:"Um encontro tranquilo para aprender pontos e inventar desenhos.",img:"https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=900&q=85",alt:"Materiais de bordado e linhas coloridas"}];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const current=location.pathname.split("/").pop()||"index.html";
if($("header"))$("header").innerHTML=`<a class="brand" href="index.html"><span class="brand-mark" aria-hidden="true">CT</span><span>Café Torto<small>café & encontros</small></span></a><nav aria-label="Navegação principal">${NAV.map(([href,label])=>`<a href="${href}"${href===current?' aria-current="page"':""}${href==="reserva.html"?' class="nav-cta"':""}>${label}</a>`).join("")}</nav>`;
if($("footer"))$("footer").innerHTML=`<div><div class="footer-brand">Café Torto</div><p>Um cantinho para desacelerar.</p></div><p>Rua das Mesas Tortas, 123 · Centro<br>Terça a domingo, das 8h às 20h</p><div class="footer-links"><a href="contato.html">Fale com a gente</a><a href="reserva.html">Reservas</a><a href="sobre.html">Nossa história</a></div>`;
const card=p=>`<article class="product-card"><img src="${p.img}" alt="${p.alt}" loading="lazy"><div class="product-info"><span class="category">${p.c}</span><h3>${p.n}</h3><p>${p.d}</p><div class="product-meta"><span class="price">${p.p}</span></div></div></article>`;
if($("#destaques"))$("#destaques").innerHTML=PRODUTOS.slice(0,3).map(card).join("");
if($("#grade")){
 const cats=["Todos",...new Set(PRODUTOS.map(p=>p.c))];
 const show=cat=>{$("#grade").innerHTML=PRODUTOS.filter(p=>cat==="Todos"||p.c===cat).map(card).join("");$$(".filtros button").forEach(b=>{const active=b.dataset.cat===cat;b.classList.toggle("on",active);b.setAttribute("aria-pressed",String(active));});};
 $("#filtros").innerHTML=cats.map(c=>`<button type="button" data-cat="${c}" aria-pressed="${c==="Todos"}">${c}</button>`).join("");
 $$("#filtros button").forEach(b=>b.addEventListener("click",()=>show(b.dataset.cat)));show("Todos");
}
if($("#oficinas"))$("#oficinas").innerHTML=OFICINAS.map(o=>`<article class="workshop-card"><img src="${o.img}" alt="${o.alt}" loading="lazy"><div class="workshop-content"><span class="category">ENCONTRO CRIATIVO</span><h3>${o.n}</h3><p>${o.d}</p><div class="workshop-details">${o.q} · ${o.p}</div><a class="btn" href="reserva.html?oficina=${encodeURIComponent(o.id)}">Reservar vaga ↗</a></div></article>`).join("");
if($("#reserva")){
 const form=$("#reserva"),select=$("#tipo"),date=$("#data-reserva");
 select.innerHTML='<option value="mesa">Mesa no café</option>'+OFICINAS.map(o=>`<option value="${o.id}">Oficina: ${o.n}</option>`).join("");
 const requested=new URLSearchParams(location.search).get("oficina");if(requested&&OFICINAS.some(o=>o.id===requested))select.value=requested;
 if(date){const now=new Date(),today=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);date.min=today;}
 form.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;const data=Object.fromEntries(new FormData(form).entries());try{const saved=JSON.parse(localStorage.getItem("cafeTortoReservas")||"[]");saved.push({...data,criadaEm:new Date().toISOString()});localStorage.setItem("cafeTortoReservas",JSON.stringify(saved));$("#ok").textContent=`Pedido registrado neste navegador, ${data.nome}! Esta é uma demonstração: entre em contato com a cafeteria para confirmar.`;form.reset();select.value="mesa";}catch(err){$("#ok").textContent="Não foi possível salvar neste navegador. Tente novamente.";}});}
if($("#contato"))$("#contato").addEventListener("submit",e=>{e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;$("#ok").textContent=`Obrigado, ${new FormData(form).get("nome")}! Sua mensagem foi validada. Esta demonstração ainda não envia e-mails.`;form.reset();});
