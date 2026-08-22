/* ========================================================
   BRISA SOLUÇÕES DIGITAIS — script.js
   ======================================================== */
(() => {
"use strict";

/* ---------------------------------------------------------
   CONFIG — edite aqui
   --------------------------------------------------------- */
const WHATSAPP_NUMBER = "5500000000000"; // TODO: inserir número real (formato: 55DDDNUMERO)
const SOCIAL_LINKS = {
  instagram: "#", // TODO: inserir link do Instagram
  linkedin:  "#", // TODO: inserir link do LinkedIn
  whatsapp:  "#"  // gerado automaticamente a partir do WHATSAPP_NUMBER
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------------------------------------------------
   Ícones inline (sem dependência externa)
   --------------------------------------------------------- */
const ICONS = {
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',
  cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg>',
  puzzle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7h3a2 2 0 1 1 4 0h3a1 1 0 0 1 1 1v3a2 2 0 1 0 0 4v3a1 1 0 0 1-1 1h-3a2 2 0 1 0-4 0H4a1 1 0 0 1-1-1v-3a2 2 0 1 1 0-4V8a1 1 0 0 1 1-1Z"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 4 6 4 9s-1.5 6.3-4 9c-2.5-2.7-4-6-4-9s1.5-6.3 4-9Z"/></svg>',
  rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 15s-1-4 4-9c5-5 9-4 9-4s1 4-4 9c-5 5-9 4-9 4Z"/><path d="M9 15l-4 4M5 11 3 13M13 19l2-2M9 15c-2 0-4 1-5 3 2-1 3-3 3-5"/></svg>',
  store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 9l1-5h16l1 5"/><path d="M3 9a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0"/><path d="M5 9v10h14V9"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 12a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-2 2"/><path d="M15 12a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l2-2"/></svg>',
  sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  "message-circle": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5ZM3 9.98h4V21H3V9.98ZM9 9.98h3.8v1.5h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.75V21h-4v-4.9c0-1.17-.02-2.68-1.64-2.68-1.64 0-1.9 1.28-1.9 2.6V21H9V9.98Z"/></svg>'
};
function icon(name){ return ICONS[name] || ""; }

/* ---------------------------------------------------------
   Conteúdo — serviços
   --------------------------------------------------------- */
const SERVICES = [
  { num:"01", icon:"globe", title:"Sites Profissionais", desc:"Sites modernos, rápidos e responsivos para empresas que querem fortalecer sua presença digital.", cta:"Fortalecer minha presença" },
  { num:"02", icon:"target", title:"Landing Pages", desc:"Páginas desenvolvidas para campanhas, anúncios e geração de leads.", cta:"Gerar mais leads" },
  { num:"03", icon:"cpu", title:"Sistemas Web", desc:"Sistemas personalizados para automatizar processos e centralizar informações.", cta:"Automatizar processos" },
  { num:"04", icon:"store", title:"E-commerce", desc:"Lojas virtuais com experiência de compra otimizada.", cta:"Vender online" },
  { num:"05", icon:"link", title:"Integrações", desc:"Conectamos ferramentas, APIs, WhatsApp, pagamentos e outros serviços.", cta:"Conectar ferramentas" },
  { num:"06", icon:"sparkles", title:"Soluções com IA", desc:"Aplicações utilizando inteligência artificial para automatizar tarefas e melhorar processos.", cta:"Aplicar IA no negócio" },
];

const WHY = [
  { title:"Design personalizado", desc:"Nada de aparência genérica." },
  { title:"Foco em resultado", desc:"O projeto é pensado para gerar oportunidades." },
  { title:"Tecnologia", desc:"Utilizamos ferramentas modernas para construir experiências rápidas e eficientes." },
  { title:"Responsividade", desc:"A experiência funciona perfeitamente no celular, tablet e computador." },
  { title:"Escalabilidade", desc:"O projeto pode evoluir conforme a empresa cresce." },
  { title:"Atendimento", desc:"Comunicação clara durante todo o desenvolvimento." },
];

const PORTFOLIO = [
  { cat:"sites", catLabel:"Site institucional", name:"Projeto — Site Institucional", desc:"Estrutura de exemplo para apresentação de empresa, serviços e contato.", tech:["HTML","CSS","JS"] },
  { cat:"landing", catLabel:"Landing page", name:"Projeto — Landing de Captação", desc:"Estrutura de exemplo para campanhas e geração de leads.", tech:["React","Tailwind"] },
  { cat:"sistemas", catLabel:"Sistema web", name:"Projeto — Painel Interno", desc:"Estrutura de exemplo para automação e centralização de informações.", tech:["React","API"] },
  { cat:"ecommerce", catLabel:"E-commerce", name:"Projeto — Loja Virtual", desc:"Estrutura de exemplo para experiência de compra online.", tech:["Next.js","Checkout"] },
];

const TIMELINE = [
  { n:"01", title:"Conversa", desc:"Entendemos sua empresa, objetivo e necessidade." },
  { n:"02", title:"Estratégia", desc:"Definimos estrutura, funcionalidades e experiência." },
  { n:"03", title:"Desenvolvimento", desc:"Transformamos o planejamento em uma solução funcional." },
  { n:"04", title:"Ajustes", desc:"Validamos o projeto e realizamos os ajustes necessários." },
  { n:"05", title:"Entrega", desc:"Publicamos o projeto e deixamos tudo pronto para utilização." },
];

const TECHS = ["HTML","CSS","JavaScript","PHP","Python","WordPress","React","Next.js","APIs","Banco de Dados","IA","Tailwind"];

const FAQS = [
  { q:"Quanto custa criar um site?", a:"O valor varia conforme a complexidade, as funcionalidades e o prazo do projeto. Depois de entender sua necessidade, enviamos uma proposta clara e sem surpresas." },
  { q:"Quanto tempo demora para desenvolver?", a:"O prazo depende do escopo do projeto. Sites institucionais costumam ser mais rápidos; sistemas e integrações demandam mais tempo de planejamento e testes." },
  { q:"Vocês fazem sites personalizados?", a:"Sim. Cada projeto é desenhado sob medida para o seu negócio, sem uso de templates genéricos." },
  { q:"O site funciona no celular?", a:"Sim. Todo projeto é desenvolvido com prioridade para funcionar perfeitamente em celular, tablet e computador." },
  { q:"Vocês fazem manutenção?", a:"Sim. Oferecemos suporte e manutenção após a entrega, conforme o plano combinado com você." },
  { q:"Vocês trabalham com empresas de qualquer segmento?", a:"Sim. Atendemos empresas de diferentes áreas, sempre adaptando a solução ao contexto do negócio." },
  { q:"É possível integrar WhatsApp?", a:"Sim. Integramos WhatsApp, formulários, pagamentos e outras ferramentas conforme a necessidade do projeto." },
  { q:"Vocês desenvolvem sistemas?", a:"Sim. Desenvolvemos sistemas web personalizados para automatizar processos e centralizar informações da sua empresa." },
];

const QUOTE_STEP1 = ["Site profissional","Landing page","Loja virtual","Sistema web","Automação","Solução personalizada","Ainda não sei"];
const QUOTE_STEP2 = ["Atrair clientes","Vender pela internet","Melhorar minha presença digital","Automatizar processos","Criar algo personalizado"];

/* ---------------------------------------------------------
   Render helpers
   --------------------------------------------------------- */
function renderIcons(root=document){
  root.querySelectorAll("[data-icon]").forEach(el => {
    el.innerHTML = icon(el.dataset.icon);
  });
}

function renderServices(){
  const grid = document.getElementById("servicesGrid");
  grid.innerHTML = SERVICES.map(s => `
    <div class="service-card" tabindex="0">
      <div class="service-num">${s.num}</div>
      <div class="service-icon">${icon(s.icon)}</div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
      <span class="service-cta">${s.cta} ${icon("arrow")}</span>
    </div>
  `).join("");

  // 3D tilt + spotlight
  grid.querySelectorAll(".service-card").forEach(card => {
    card.addEventListener("mousemove", (e) => {
      if (reduceMotion) return;
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      const rx = ((y / r.height) - 0.5) * -6;
      const ry = ((x / r.width) - 0.5) * 6;
      card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    card.addEventListener("click", () => {
      card.classList.toggle("expanded");
    });
  });
}

function renderWhy(){
  document.getElementById("whyGrid").innerHTML = WHY.map(w => `
    <div class="why-item">
      <h4>${w.title}</h4>
      <p>${w.desc}</p>
    </div>
  `).join("");
}

function renderPortfolio(){
  const grid = document.getElementById("portfolioGrid");
  grid.innerHTML = PORTFOLIO.map(p => `
    <div class="portfolio-card show" data-cat="${p.cat}">
      <div class="portfolio-media"><span class="portfolio-placeholder">Imagem do projeto</span></div>
      <div class="portfolio-body">
        <span class="portfolio-cat">${p.catLabel}</span>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="portfolio-tech">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
        <a href="#orcamento" class="portfolio-link">Ver projeto ${icon("arrow")}</a>
      </div>
    </div>
  `).join("");

  const filters = document.querySelectorAll(".filter-btn");
  filters.forEach(btn => {
    btn.addEventListener("click", () => {
      filters.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.dataset.filter;
      grid.querySelectorAll(".portfolio-card").forEach(card => {
        const match = f === "todos" || card.dataset.cat === f;
        card.classList.toggle("show", match);
      });
    });
  });
}

function renderTimeline(){
  document.getElementById("timeline").innerHTML = TIMELINE.map(t => `
    <div class="tl-item reveal">
      <div class="tl-num">${t.n}</div>
      <h3>${t.title}</h3>
      <p>${t.desc}</p>
    </div>
  `).join("");
}

function renderTech(){
  document.getElementById("techGrid").innerHTML = TECHS.map(t => `
    <div class="tech-item"><span>${t}</span></div>
  `).join("");
}

function renderFaq(){
  const list = document.getElementById("faqList");
  list.innerHTML = FAQS.map((f,i) => `
    <div class="faq-item" data-i="${i}">
      <button class="faq-q" aria-expanded="false">
        ${f.q}
        <span class="plus"></span>
      </button>
      <div class="faq-a"><p>${f.a}</p></div>
    </div>
  `).join("");

  list.querySelectorAll(".faq-item").forEach(item => {
    const btn = item.querySelector(".faq-q");
    const ans = item.querySelector(".faq-a");
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      list.querySelectorAll(".faq-item.open").forEach(o => {
        o.classList.remove("open");
        o.querySelector(".faq-a").style.maxHeight = null;
        o.querySelector(".faq-q").setAttribute("aria-expanded","false");
      });
      if (!isOpen){
        item.classList.add("open");
        ans.style.maxHeight = ans.scrollHeight + "px";
        btn.setAttribute("aria-expanded","true");
      }
    });
  });
}

function renderSocial(){
  document.getElementById("footerSocial").innerHTML = `
    <a href="${SOCIAL_LINKS.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon("instagram")}</a>
    <a href="${SOCIAL_LINKS.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${icon("linkedin")}</a>
    <a href="#" class="js-wa-link" target="_blank" rel="noopener" aria-label="WhatsApp">${icon("message-circle")}</a>
  `;
}

/* ---------------------------------------------------------
   Ferramenta de orçamento
   --------------------------------------------------------- */
let quoteState = { step:1, solucao:null, objetivo:null };

function renderQuoteOptions(){
  document.getElementById("quoteOptions1").innerHTML = QUOTE_STEP1.map(o => `<button class="quote-opt" data-val="${o}">${o}</button>`).join("");
  document.getElementById("quoteOptions2").innerHTML = QUOTE_STEP2.map(o => `<button class="quote-opt" data-val="${o}">${o}</button>`).join("");

  document.getElementById("quoteOptions1").addEventListener("click", (e) => {
    const btn = e.target.closest(".quote-opt");
    if (!btn) return;
    quoteState.solucao = btn.dataset.val;
    markSelected(document.getElementById("quoteOptions1"), btn);
    setTimeout(() => goToStep(2), 250);
  });

  document.getElementById("quoteOptions2").addEventListener("click", (e) => {
    const btn = e.target.closest(".quote-opt");
    if (!btn) return;
    quoteState.objetivo = btn.dataset.val;
    markSelected(document.getElementById("quoteOptions2"), btn);
    setTimeout(() => goToStep(3), 250);
  });

  document.getElementById("quoteRestart").addEventListener("click", () => {
    quoteState = { step:1, solucao:null, objetivo:null };
    document.querySelectorAll(".quote-opt.selected").forEach(b => b.classList.remove("selected"));
    goToStep(1);
  });
}

function markSelected(container, btn){
  container.querySelectorAll(".quote-opt").forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");
}

function goToStep(step){
  quoteState.step = step;
  document.querySelectorAll(".quote-step").forEach(s => s.classList.toggle("active", Number(s.dataset.step) === step));
  document.querySelectorAll(".qp-dot").forEach(d => d.classList.toggle("active", Number(d.dataset.step) <= step));

  if (step === 3){
    const summary = `Solução: ${quoteState.solucao}\nObjetivo: ${quoteState.objetivo}`;
    document.getElementById("quoteSummary").textContent = summary;

    const msg = `Olá! Vim pelo site da Brisa Soluções Digitais.\n\nSolução de interesse: ${quoteState.solucao}\nObjetivo principal: ${quoteState.objetivo}\n\nGostaria de solicitar um orçamento.`;
    const url = buildWhatsappUrl(msg);
    document.getElementById("whatsappCta").href = url;
  }
}

function buildWhatsappUrl(message){
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/* ---------------------------------------------------------
   Links de WhatsApp genéricos (footer, float, CTA final)
   --------------------------------------------------------- */
function wireWhatsappLinks(){
  const genericMsg = "Olá! Vim pelo site da Brisa Soluções Digitais e gostaria de conversar sobre um projeto.";
  document.querySelectorAll(".js-wa-link").forEach(a => {
    a.href = buildWhatsappUrl(genericMsg);
  });
}

/* ---------------------------------------------------------
   Navbar scroll + mobile menu
   --------------------------------------------------------- */
function initNav(){
  const navbar = document.getElementById("navbar");
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("mobileMenu");

  const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 30);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive:true });

  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    menu.classList.remove("open");
    toggle.classList.remove("open");
  }));
}

/* ---------------------------------------------------------
   Reveal on scroll
   --------------------------------------------------------- */
function initReveal(){
  const items = document.querySelectorAll(".reveal");
  if (reduceMotion){ items.forEach(i => i.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting){
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });
  items.forEach(i => io.observe(i));
}

/* ---------------------------------------------------------
   Cursor glow
   --------------------------------------------------------- */
function initCursorGlow(){
  if (reduceMotion || window.matchMedia("(pointer:coarse)").matches) return;
  const glow = document.getElementById("cursorGlow");
  let tx=0, ty=0, cx=0, cy=0;
  window.addEventListener("mousemove", (e) => {
    tx = e.clientX; ty = e.clientY;
    glow.classList.add("active");
  });
  document.addEventListener("mouseleave", () => glow.classList.remove("active"));
  function loop(){
    cx += (tx - cx) * 0.12;
    cy += (ty - cy) * 0.12;
    glow.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  }
  loop();
}

/* ---------------------------------------------------------
   Circuit background — linhas que ecoam a marca Brisa
   --------------------------------------------------------- */
function initCircuit(){
  const svg = document.getElementById("circuitBg");
  const ns = "http://www.w3.org/2000/svg";
  const W = window.innerWidth, H = document.body.scrollHeight;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

  const paths = [];
  const cols = Math.max(4, Math.round(W / 260));
  const rows = Math.max(6, Math.round(H / 420));
  const cellW = W / cols, cellH = H / rows;

  function orthPath(x1,y1,x2,y2){
    const midX = x1 + (x2 - x1) * (0.4 + Math.random()*0.2);
    return `M${x1},${y1} L${midX},${y1} L${midX},${y2} L${x2},${y2}`;
  }

  let d = "";
  const nodePoints = [];
  for (let i=0; i<cols; i++){
    for (let j=0; j<rows; j++){
      if (Math.random() > 0.62) continue;
      const x1 = i*cellW + cellW*0.5 + (Math.random()-0.5)*40;
      const y1 = j*cellH + cellH*0.5 + (Math.random()-0.5)*40;
      const x2 = x1 + (Math.random()>0.5 ? cellW : -cellW*0.4);
      const y2 = y1 + (Math.random()-0.5)*cellH*1.4;
      const p = orthPath(x1,y1, Math.min(Math.max(x2,0),W), Math.min(Math.max(y2,0),H));
      d += p + " ";
      nodePoints.push([x1,y1]);
    }
  }
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", d);
  svg.appendChild(path);

  // small nodes
  nodePoints.slice(0, 40).forEach(([x,y]) => {
    const c = document.createElementNS(ns, "circle");
    c.setAttribute("cx", x); c.setAttribute("cy", y); c.setAttribute("r", 1.6);
    c.setAttribute("opacity", "0.5");
    svg.appendChild(c);
  });

  if (reduceMotion) return;

  // traveling pulses along a few sampled segments
  const pulseCount = 5;
  for (let k=0; k<pulseCount; k++){
    const dot = document.createElementNS(ns, "circle");
    dot.setAttribute("r", "2.4");
    dot.setAttribute("class", "pulse");
    svg.appendChild(dot);
    animatePulse(dot, path, W, H);
  }

  function animatePulse(dot, refPath, W, H){
    const len = refPath.getTotalLength ? refPath.getTotalLength() : 1000;
    const duration = 6000 + Math.random()*6000;
    let start = performance.now() - Math.random()*duration;
    function tick(now){
      let t = ((now - start) % duration) / duration;
      let pt;
      try{ pt = refPath.getPointAtLength(t * len); }
      catch(e){ pt = {x:0,y:0}; }
      dot.setAttribute("cx", pt.x);
      dot.setAttribute("cy", pt.y);
      dot.setAttribute("opacity", (0.4 + 0.5*Math.sin(t*Math.PI)).toFixed(2));
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
}

/* ---------------------------------------------------------
   Init
   --------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  renderServices();
  renderWhy();
  renderPortfolio();
  renderTimeline();
  renderTech();
  renderFaq();
  renderSocial();
  renderQuoteOptions();
  renderIcons();
  wireWhatsappLinks();
  initNav();
  initReveal();
  initCursorGlow();
  initCircuit();
  document.getElementById("waFloat").href = buildWhatsappUrl("Olá! Vim pelo site da Brisa Soluções Digitais e gostaria de conversar sobre um projeto.");
});
})();
