/* Lógica compartilhada do portal G1 Issriel */
const $ = (s, el = document) => el.querySelector(s);
const qs = new URLSearchParams(location.search);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const byId = id => MATERIAS.find(m => m.id === id);

function imgBlock(m, extra = "") {
  const c = CATS[m.cat], cor = m.cor || c.cor;
  return `<div class="img ${extra}" style="--c1:${cor[0]};--c2:${cor[1]}"><span>${m.icone || c.icone}</span></div>`;
}
function hora(m) { return m.ao_vivo ? `<span class="live">AO VIVO</span>` : `<span class="hora">${esc(m.tempo)}</span>`; }
function cardHtml(m) {
  return `<a class="card" href="materia.html?id=${m.id}">${imgBlock(m)}<div class="txt">
    <div class="chapeu">${CATS[m.cat].nome}</div><h3 class="t">${esc(m.titulo)}</h3>
    <p>${esc(m.sub)}</p>${hora(m)}</div></a>`;
}

function candImg(c, nome) {
  return `<div class="img foto" style="--c1:${c.cor[0]};--c2:${c.cor[1]}"><img src="${c.foto}" alt="${esc(nome || c.nome)}" style="object-position:${c.fotoPos}" loading="lazy"></div>`;
}

function renderShell(ativo) {
  const menu = Object.entries(CATS).map(([k, v]) =>
    `<a href="${k === "eleicoes" ? "eleicoes.html" : "editoria.html?cat=" + k}" class="${ativo === k ? "on" : ""}">${v.nome}</a>`).join("");
  $("#topo").innerHTML = `
  <div class="topbar"><div class="wrap">
    <a href="index.html" class="logo">g1<small>Issriel</small></a>
    <div class="datebox"><b id="relogio"></b><span id="data"></span> · Hora de Issriel</div>
  </div></div>
  <nav class="menu"><div class="wrap">
    <a href="index.html" class="${ativo === "home" ? "on" : ""}">Início</a>${menu}
    <a href="mandato.html" class="${ativo === "mandato" ? "on" : ""}">Mandato Amigo</a>
  </div></nav>
  <div class="ticker"><div class="wrap"><b>Últimas</b><div class="roll"><span>${
    MATERIAS.slice(0, 8).map(m => "● " + esc(m.titulo)).join("   ")}</span></div></div></div>`;
  $("#rodape").innerHTML = `
  <div class="wrap"><div class="cols">
    <div><h4>G1 Issriel</h4><p>Portal de notícias do país de Issriel. Conteúdo fictício criado para a campanha de RPG — nenhuma informação aqui é real.</p></div>
    <div><h4>Editorias</h4>${Object.entries(CATS).map(([k, v]) =>
      `<a href="${k === "eleicoes" ? "eleicoes.html" : "editoria.html?cat=" + k}">${v.nome}</a>`).join("")}</div>
    <div><h4>Candidatos</h4>${Object.entries(CANDIDATOS).map(([k, c]) =>
      `<a href="candidato.html?id=${k}">${esc(c.nome)}</a>`).join("")}</div>
    <div><h4>Especiais</h4><a href="mandato.html">O mandato do presidente Amigo</a><a href="eleicoes.html">Enquete eleitoral</a></div>
  </div><div class="fim">© G1 Issriel — portal fictício de RPG, inspirado no estilo de portais de notícias. Todos os direitos imaginários reservados.</div></div>`;
  const tick = () => {
    const d = new Date();
    $("#relogio").textContent = d.toLocaleTimeString("pt-BR");
    $("#data").textContent = d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
  };
  tick(); setInterval(tick, 1000);
}

function maisLidas() {
  const ids = ["guerra-plantao", "lei-kris", "sol-adam", "exame-pendulos", "ataque-base"];
  return `<ol class="rank">${ids.map(i => { const m = byId(i); return `<li><a class="t" href="materia.html?id=${m.id}">${esc(m.titulo)}</a></li>`; }).join("")}</ol>`;
}
function sidebar() {
  return `
  <div class="card"><h2 class="sec-title">Mais lidas</h2>${maisLidas()}</div>
  <div class="card"><h2 class="sec-title">Previsão do tempo</h2><div class="tempo-grid">${TEMPO.map(t =>
    `<div><span>${t[2]} ${t[0]}</span><b>${t[1]}°</b></div>`).join("")}</div></div>
  <div class="card"><h2 class="sec-title">Cotações</h2><table class="cot">${COTACOES.map(c =>
    `<tr><td>${c[0]}</td><td>${c[1]}</td><td class="${c[2].startsWith("+") ? "up" : "down"}">${c[2]}</td></tr>`).join("")}</table></div>
  <div class="card"><h2 class="sec-title">Enquete eleitoral</h2><div id="enquete-mini"></div></div>`;
}

/* ---------- Enquete ---------- */
function votosAtuais() {
  let extra = {};
  try { extra = JSON.parse(localStorage.getItem("g1issriel_votos") || "{}"); } catch (e) {}
  const v = {}; Object.keys(ENQUETE_BASE).forEach(k => v[k] = ENQUETE_BASE[k] + (extra[k] || 0));
  return v;
}
function jaVotou() { try { return localStorage.getItem("g1issriel_votou"); } catch (e) { return null; } }
function renderEnquete(alvo) {
  const el = $(alvo); if (!el) return;
  const desenhar = () => {
    const v = votosAtuais(), tot = Object.values(v).reduce((a, b) => a + b, 0);
    const barras = Object.keys(v).map(k => {
      const p = (v[k] / tot * 100).toFixed(1);
      return `<div class="bar"><div class="lab"><span>${esc(CANDIDATOS[k].nome)}</span><span>${p}%</span></div><div class="tr"><div class="fi" style="width:${p}%"></div></div></div>`;
    }).join("");
    el.innerHTML = (jaVotou() ? `<p style="font-size:13px;margin:0 0 6px">✅ Voto registrado. Resultado parcial:</p>` :
      `<form class="poll">${Object.keys(CANDIDATOS).map(k =>
        `<label><input type="radio" name="voto" value="${k}"> ${esc(CANDIDATOS[k].nome)}</label>`).join("")}
        <button class="btn" type="submit">Votar</button></form><div style="height:6px"></div>`) + barras +
      `<div class="aviso">Enquete informal do portal G1 Issriel, sem valor científico. Total: ${tot} votos.</div>`;
    const f = $("form", el);
    if (f) f.onsubmit = e => {
      e.preventDefault();
      const s = f.querySelector("input:checked"); if (!s) return alert("Escolha um candidato.");
      try {
        const ex = JSON.parse(localStorage.getItem("g1issriel_votos") || "{}");
        ex[s.value] = (ex[s.value] || 0) + 1;
        localStorage.setItem("g1issriel_votos", JSON.stringify(ex));
        localStorage.setItem("g1issriel_votou", s.value);
      } catch (err) {}
      document.querySelectorAll("[data-enquete]").forEach(x => x.dispatchEvent(new Event("redraw")));
      desenhar();
    };
  };
  el.setAttribute("data-enquete", "1"); el.addEventListener("redraw", desenhar); desenhar();
}

/* ---------- Páginas ---------- */
function paginaHome() {
  renderShell("home");
  const dest = byId("guerra-plantao");
  const resto = MATERIAS.filter(m => m.id !== dest.id);
  $("#conteudo").innerHTML = `<div class="grid"><section>
    <a class="card hero" href="materia.html?id=${dest.id}">${imgBlock(dest)}<div class="txt">
      <div class="chapeu">${CATS[dest.cat].nome} · ${hora(dest)}</div><h1 class="t">${esc(dest.titulo)}</h1><p>${esc(dest.sub)}</p></div></a>
    <div class="cards">${resto.slice(0, 6).map(cardHtml).join("")}</div>
    <h2 class="sec-title" style="margin-top:26px">Eleições 2026</h2>
    <div class="cards two">${MATERIAS.filter(m => m.cat === "eleicoes").slice(0, 4).map(cardHtml).join("")}</div>
    <a class="card" href="mandato.html" style="display:block;margin-top:22px;padding:22px;background:linear-gradient(90deg,#9c0f06,#e8473a);color:#fff;border:0">
      <div class="chapeu" style="color:#fff">Especial</div><h2 style="margin:4px 0;font-size:26px">O mandato do presidente Amigo: o que já foi feito</h2><p style="margin:0">Retrospectiva completa: economia, educação, defesa e as polêmicas.</p></a>
    <h2 class="sec-title" style="margin-top:26px">Mais notícias</h2>
    <div class="cards">${resto.slice(6, 18).map(cardHtml).join("")}</div>
  </section><aside>${sidebar()}</aside></div>`;
  renderEnquete("#enquete-mini");
}

function paginaEditoria() {
  const cat = qs.get("cat") || "politica"; renderShell(cat);
  const lista = MATERIAS.filter(m => m.cat === cat);
  $("#conteudo").innerHTML = `<div class="grid"><section>
    <h1 class="sec-title" style="font-size:20px">${CATS[cat].nome}</h1>
    <div class="cards two">${lista.map(cardHtml).join("") || "<p>Sem matérias.</p>"}</div></section><aside>${sidebar()}</aside></div>`;
  renderEnquete("#enquete-mini");
}

function paginaMateria() {
  const m = byId(qs.get("id")) || MATERIAS[0]; renderShell(m.cat);
  document.title = m.titulo + " | G1 Issriel";
  let np = 0;
  const corpo = m.corpo.map(p => {
    if (p.startsWith("## ")) return `<h2 class="inter">${esc(p.slice(3))}</h2>`;
    np++;
    let h = `<p>${esc(p)}</p>`;
    if (np === 2 && m.citacao) h += `<blockquote>“${esc(m.citacao[0])}”<cite>— ${esc(m.citacao[1])}</cite></blockquote>`;
    if (np === 5 && m.citacao2) h += `<blockquote>“${esc(m.citacao2[0])}”<cite>— ${esc(m.citacao2[1])}</cite></blockquote>`;
    return h;
  }).join("");
  const rel = MATERIAS.filter(x => x.cat === m.cat && x.id !== m.id).slice(0, 4);
  $("#conteudo").innerHTML = `<div class="grid"><section>
    <article class="mat"><div class="chapeu">${CATS[m.cat].nome}</div><h1>${esc(m.titulo)}</h1><p class="sub">${esc(m.sub)}</p>
    <div class="byline">Por Redação G1 Issriel · ${m.ao_vivo ? "Atualizado ao vivo" : esc(m.tempo)}</div>${imgBlock(m)}${corpo}</article>
    <h2 class="sec-title" style="margin-top:24px">Leia também</h2><div class="cards two">${rel.map(cardHtml).join("")}</div></section><aside>${sidebar()}</aside></div>`;
  renderEnquete("#enquete-mini");
}

function paginaEleicoes() {
  renderShell("eleicoes");
  $("#conteudo").innerHTML = `<div class="grid"><section>
    <h1 class="sec-title" style="font-size:20px">Eleições para presidente de Issriel</h1>
    <div class="cand-cards">${Object.entries(CANDIDATOS).map(([k, c]) => `<a class="card" href="candidato.html?id=${k}">
      ${candImg(c)}
      <div class="txt"><div class="chapeu">Candidato(a)</div><h3 class="t" style="margin:2px 0">${esc(c.nome)}</h3><p style="font-size:13px;margin:0">“${esc(c.slogan)}”</p></div></a>`).join("")}</div>
    <div class="box"><h2>Enquete do portal</h2><div id="enquete-grande"></div></div>
    <h2 class="sec-title" style="margin-top:26px">Cobertura</h2>
    <div class="cards two">${MATERIAS.filter(m => m.cat === "eleicoes").map(cardHtml).join("")}</div></section>
    <aside>${sidebar()}</aside></div>`;
  renderEnquete("#enquete-grande"); renderEnquete("#enquete-mini");
}

function paginaCandidato() {
  const k = qs.get("id") in CANDIDATOS ? qs.get("id") : "amigo", c = CANDIDATOS[k];
  renderShell("eleicoes"); document.title = c.nome + " | G1 Issriel";
  const mats = MATERIAS.filter(m => m.titulo.toLowerCase().includes(c.nome.split(" ")[0].toLowerCase()) || (k === "amigo" && ["aprovacao-amigo", "lei-kris"].includes(m.id)));
  $("#conteudo").innerHTML = `<div class="grid"><section>
    <div class="card cand-head">${candImg(c)}
      <div class="txt"><div class="chapeu">${esc(c.cargo)}</div><h1>${esc(c.nome)}</h1><span class="slogan">${esc(c.slogan)}</span><p>${esc(c.perfil)}</p>
      ${k === "amigo" ? `<a class="btn" href="mandato.html">Ver o mandato completo</a>` : ""}</div></div>
    <div class="box bio"><h2>Perfil completo</h2>${(c.historia || []).map(p => `<p>${esc(p)}</p>`).join("")}</div>
    <div class="box"><h2>Propostas</h2><ul>${c.propostas.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div>
    <div class="box"><h2>Agenda de campanha</h2><div class="agenda">${c.agenda.map(a => `<div><b>${esc(a[0])}</b><span>${esc(a[1])}</span></div>`).join("")}</div></div>
    <div class="box"><h2>Apoiadores</h2><div class="pills">${c.apoiadores.map(a => `<span>${esc(a)}</span>`).join("")}</div></div>
    ${mats.length ? `<h2 class="sec-title" style="margin-top:24px">Matérias</h2><div class="cards two">${mats.map(cardHtml).join("")}</div>` : ""}
  </section><aside>${sidebar()}</aside></div>`;
  renderEnquete("#enquete-mini");
}
