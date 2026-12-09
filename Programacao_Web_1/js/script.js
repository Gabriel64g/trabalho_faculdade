const DADOS_INICIAIS = {
  usuarios: [
    { id: 1, nome: "Ana Lima",     email: "ana@uni.edu",   senha: "123456", perfil: "aluno", status: "ativo" },
    { id: 2, nome: "Bruno Alves",  email: "bruno@uni.edu", senha: "123456", perfil: "aluno", status: "ativo" },
    { id: 3, nome: "Carla Souza",  email: "carla@uni.edu", senha: "123456", perfil: "organizador", status: "ativo" },
    { id: 4, nome: "Admin",        email: "admin@uni.edu", senha: "admin123", perfil: "admin", status: "ativo" },
    { id: 5, nome: "Diego Rocha", email: "diego@uni.edu", senha: "123456", perfil: "aluno", status: "inativo" }
  ],
  eventos: [
    { id: 1, titulo: "Semana de Tecnologia", descricao: "Palestras e oficinas sobre desenvolvimento web, dados e inteligência artificial.", categoria: "Tecnologia", data: "2026-12-15", local: "Auditório A", vagas: 40, status: "aprovado", organizadorId: 3 },
    { id: 2, titulo: "Feira de Ciências", descricao: "Exposição de projetos científicos dos cursos da universidade.", categoria: "Ciência", data: "2026-12-20", local: "Pátio central", vagas: 100, status: "pendente", organizadorId: 3 },
    { id: 3, titulo: "Workshop de Currículo", descricao: "Aprenda a montar um currículo e um perfil profissional atraentes.", categoria: "Carreira", data: "2027-01-10", local: "Sala 204", vagas: 30, status: "aprovado", organizadorId: 3 }
  ],
  inscricoes: [
    { alunoId: 1, eventoId: 1 }
  ]
};

const CHAVE = "uniEventosDados_v2";
function carregar() {
  try {
    const salvo = localStorage.getItem(CHAVE);
    if (salvo) return JSON.parse(salvo);
  } catch (e) {}
  return JSON.parse(JSON.stringify(DADOS_INICIAIS));
}
let db = carregar();
function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(db)); } catch (e) {}
}

const $ = (id) => document.getElementById(id);
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const dataBR = (iso) => iso.split("-").reverse().join("/");
const STATUS = { pendente: "Pendente", aprovado: "Aprovado", rejeitado: "Rejeitado" };
const PERFIL = { aluno: "Aluno", organizador: "Organizador", admin: "Administrador" };

function usuarioLogado() {
  const id = Number(sessionStorage.getItem("usuarioId"));
  return db.usuarios.find((u) => u.id === id) || null;
}
function proteger(perfis) {
  const u = usuarioLogado();
  if (!u) { window.location.href = "login.html"; return null; }
  if (perfis && !perfis.includes(u.perfil)) {
    alert("Você não tem permissão para acessar esta página.");
    window.location.href = "dashboard.html";
    return null;
  }
  return u;
}
const inscritosDe = (eventoId) => db.inscricoes.filter((i) => i.eventoId === eventoId);
const vagasRestantes = (ev) => ev.vagas - inscritosDe(ev.id).length;
const proximoId = (lista) => (lista.length ? Math.max(...lista.map((x) => x.id)) + 1 : 1);

function cardEvento(ev) {
  return `<article>
    <h3><a href="evento.html?id=${ev.id}">${esc(ev.titulo)}</a></h3>
    <p>${esc(ev.categoria)} | ${dataBR(ev.data)} | ${esc(ev.local)}</p>
    <p>${vagasRestantes(ev)} vagas restantes</p>
    <a href="evento.html?id=${ev.id}">Ver detalhes</a>
  </article>`;
}
const aprovados = () => db.eventos.filter((e) => e.status === "aprovado");

function conteudoAvatar(u) {
  if (u.foto) return `<img src="${u.foto}" alt="Foto de ${esc(u.nome)}">`;
  return esc((u.nome || "?").trim().charAt(0).toUpperCase());
}

function fecharMenuAvatar() {
  const m = $("menu-avatar");
  if (m) { m.hidden = true; $("btn-avatar").setAttribute("aria-expanded", "false"); }
}
document.addEventListener("click", (e) => { if (!e.target.closest(".menu-usuario")) fecharMenuAvatar(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") fecharMenuAvatar(); });

function montarMenu() {
  const ul = document.querySelector("header nav ul");
  if (!ul) return;
  const u = usuarioLogado();
  const MENUS = {
    aluno: [["dashboard.html", "Painel"], ["eventos.html", "Eventos"], ["minhas-inscricoes.html", "Minhas inscrições"]],
    organizador: [["dashboard.html", "Painel"], ["meus-eventos.html", "Meus eventos"], ["eventos.html", "Eventos"]],
    admin: [["dashboard.html", "Painel"], ["aprovacoes.html", "Aprovações"], ["usuarios.html", "Usuários"], ["relatorios.html", "Relatórios"]]
  };
  const itens = u ? MENUS[u.perfil] : [["index.html", "Início"], ["login.html", "Entrar"]];
  const atual = location.pathname.split("/").pop() || "index.html";
  ul.innerHTML = itens.map(([h, t]) => `<li><a href="${h}"${h === atual ? ' aria-current="page"' : ""}>${t}</a></li>`).join("") + (u
    ? `<li class="menu-usuario">
        <button type="button" class="avatar" id="btn-avatar" aria-haspopup="true" aria-expanded="false" aria-label="Menu do usuário">${conteudoAvatar(u)}</button>
        <div class="dropdown" id="menu-avatar" hidden>
          <p class="dropdown-nome"><strong>${esc(u.nome)}</strong><br><small>${PERFIL[u.perfil]}</small></p>
          <a href="perfil.html">Meu perfil</a>
          <a href="login.html" id="btn-sair">Sair</a>
        </div></li>`
    : "");
  const btn = $("btn-avatar");
  if (btn) {
    btn.addEventListener("click", () => {
      const m = $("menu-avatar");
      m.hidden = !m.hidden;
      btn.setAttribute("aria-expanded", String(!m.hidden));
    });
    $("btn-sair").addEventListener("click", () => sessionStorage.removeItem("usuarioId"));
  }
}
montarMenu();

function iniciarIndex() {
  const sec = $("proximos-eventos");
  if (!sec) return;
  sec.querySelectorAll("article").forEach((a) => a.remove());
  const proximos = aprovados().sort((a, b) => a.data.localeCompare(b.data)).slice(0, 3);
  sec.insertAdjacentHTML("beforeend", proximos.length ? proximos.map(cardEvento).join("") : "<p>Nenhum evento disponível no momento.</p>");
}

function iniciarLogin() {
  const form = $("form-login");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("email").value.trim().toLowerCase();
    const senha = $("senha").value;
    const u = db.usuarios.find((x) => x.email.toLowerCase() === email && x.senha === senha);
    if (!u) {
      $("erro-login").textContent = "E-mail ou senha incorretos. Confira os dados e tente de novo.";
      return;
    }
    if ((u.status || "ativo") !== "ativo") {
      $("erro-login").textContent = "Sua conta está inativa. Aguarde o administrador ativá-la ou procure-o.";
      return;
    }
    sessionStorage.setItem("usuarioId", u.id);
    window.location.href = "dashboard.html";
  });
}

function iniciarCadastro() {
  const form = $("form-cadastro");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = $("nome").value.trim();
    const email = $("email").value.trim().toLowerCase();
    const senha = $("senha").value;
    const confirma = $("confirma").value;
    const perfil = $("perfil").value;
    let erro = "";
    if (nome.length < 3) erro = "Informe o nome completo (mínimo 3 letras).";
    else if (!/^\S+@\S+\.\S+$/.test(email)) erro = "Informe um e-mail válido.";
    else if (senha.length < 6) erro = "A senha precisa ter pelo menos 6 caracteres.";
    else if (senha !== confirma) erro = "As senhas não são iguais.";
    else if (!perfil) erro = "Selecione um perfil.";
    else if (db.usuarios.some((u) => u.email.toLowerCase() === email)) erro = "Este e-mail já está cadastrado.";
    if (erro) { alert(erro); return; }
    db.usuarios.push({ id: proximoId(db.usuarios), nome, email, senha, perfil, status: "inativo" });
    salvar();
    alert("Cadastro realizado! Sua conta ficará inativa até o administrador ativá-la. Depois disso, é só entrar.");
    window.location.href = "login.html";
  });
}

function iniciarDashboard() {
  const sa = $("painel-aluno");
  if (!sa) return;
  const u = proteger();
  if (!u) return;
  $("saudacao").textContent = `Olá, ${u.nome}! Você está logado como ${PERFIL[u.perfil]}.`;
  sa.hidden = u.perfil !== "aluno";
  $("painel-organizador").hidden = u.perfil !== "organizador";
  $("painel-admin").hidden = u.perfil !== "admin";
}

function iniciarEventos() {
  const lista = $("lista-eventos");
  if (!lista || !$("form-busca")) return;
  proteger(["aluno", "organizador", "admin"]);
  function desenhar() {
    const termo = $("busca").value.trim().toLowerCase();
    const cat = $("categoria").value;
    const data = $("data").value;
    const achados = aprovados().filter((ev) =>
      (!termo || ev.titulo.toLowerCase().includes(termo)) &&
      (!cat || ev.categoria === cat) &&
      (!data || ev.data === data));
    lista.innerHTML = achados.length ? achados.map(cardEvento).join("") : "<p>Nenhum evento encontrado com esses filtros.</p>";
  }
  $("form-busca").addEventListener("submit", (e) => { e.preventDefault(); desenhar(); });
  desenhar();
}

function iniciarEvento() {
  const box = $("detalhe-evento");
  if (!box) return;
  const u = proteger();
  if (!u) return;
  const id = Number(new URLSearchParams(location.search).get("id"));
  const ev = db.eventos.find((x) => x.id === id);
  if (!ev) { box.innerHTML = '<h1>Evento não encontrado</h1><a href="eventos.html">Voltar para eventos</a>'; return; }
  function desenhar() {
    const inscrito = db.inscricoes.some((i) => i.alunoId === u.id && i.eventoId === ev.id);
    box.innerHTML = `<h1>${esc(ev.titulo)}</h1>
      <p><strong>Categoria:</strong> ${esc(ev.categoria)}</p>
      <p><strong>Data:</strong> ${dataBR(ev.data)}</p>
      <p><strong>Local:</strong> ${esc(ev.local)}</p>
      <p><strong>Vagas restantes:</strong> <span id="vagas">${vagasRestantes(ev)}</span></p>
      <p>${esc(ev.descricao)}</p>
      ${u.perfil === "aluno" ? `<button type="button" id="btn-inscrever">${inscrito ? "Cancelar inscrição" : "Inscrever-se"}</button>` : "<p><em>Somente alunos podem se inscrever.</em></p>"}
      <a href="eventos.html">Voltar para eventos</a>`;
    const btn = $("btn-inscrever");
    if (btn) btn.addEventListener("click", () => {
      if (inscrito) {
        db.inscricoes = db.inscricoes.filter((i) => !(i.alunoId === u.id && i.eventoId === ev.id));
      } else {
        if (vagasRestantes(ev) <= 0) { alert("Não há mais vagas para este evento."); return; }
        db.inscricoes.push({ alunoId: u.id, eventoId: ev.id });
      }
      salvar();
      desenhar();
    });
  }
  desenhar();
}

function iniciarInscricoes() {
  const tb = $("tabela-inscricoes");
  if (!tb) return;
  const u = proteger(["aluno"]);
  if (!u) return;
  function desenhar() {
    const minhas = db.inscricoes.filter((i) => i.alunoId === u.id)
      .map((i) => db.eventos.find((e) => e.id === i.eventoId)).filter(Boolean);
    tb.innerHTML = minhas.length ? minhas.map((ev) => `<tr>
        <td>${esc(ev.titulo)}</td><td>${dataBR(ev.data)}</td><td>${esc(ev.local)}</td>
        <td><a href="evento.html?id=${ev.id}">Ver</a> <button type="button" data-id="${ev.id}">Cancelar inscrição</button></td></tr>`).join("")
      : '<tr><td colspan="4">Você ainda não se inscreveu em nenhum evento.</td></tr>';
  }
  tb.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-id]");
    if (!b) return;
    db.inscricoes = db.inscricoes.filter((i) => !(i.alunoId === u.id && i.eventoId === Number(b.dataset.id)));
    salvar();
    desenhar();
  });
  desenhar();
}
  
function iniciarMeusEventos() {
  const tb = $("tabela-eventos");
  if (!tb) return;
  const u = proteger(["organizador"]);
  if (!u) return;
  const form = $("form-evento");
  const campos = ["titulo", "descricao", "categoria", "data", "local", "vagas"];

  function limpar() { form.reset(); $("evento-id").value = ""; $("titulo-form").textContent = "Novo evento"; }

  function desenhar() {                                   // READ
    const meus = db.eventos.filter((e) => e.organizadorId === u.id);
    tb.innerHTML = meus.length ? meus.map((ev) => `<tr>
        <td>${esc(ev.titulo)}</td><td>${dataBR(ev.data)}</td><td>${ev.vagas}</td><td>${STATUS[ev.status]}${ev.status === "rejeitado" && ev.motivoRejeicao ? `<br><small>Motivo: ${esc(ev.motivoRejeicao)}</small>` : ""}</td>
        <td><button type="button" data-acao="editar" data-id="${ev.id}">Editar</button>
            <button type="button" data-acao="excluir" data-id="${ev.id}">Excluir</button>
            <button type="button" data-acao="inscritos" data-id="${ev.id}">Ver inscritos</button></td></tr>`).join("")
      : '<tr><td colspan="5">Você ainda não cadastrou eventos.</td></tr>';
  }

  form.addEventListener("submit", (e) => {                // CREATE e UPDATE
    e.preventDefault();
    const vagas = Number($("vagas").value);
    if ($("titulo").value.trim().length < 3) { alert("O título precisa ter pelo menos 3 letras."); return; }
    if (!Number.isInteger(vagas) || vagas < 1) { alert("Informe um número de vagas válido."); return; }
    const dados = {
      titulo: $("titulo").value.trim(), descricao: $("descricao").value.trim(),
      categoria: $("categoria").value, data: $("data").value, local: $("local").value.trim(), vagas
    };
    const id = Number($("evento-id").value);
    if (id) {
      const ev = db.eventos.find((x) => x.id === id);
      if (vagas < inscritosDe(id).length) { alert("As vagas não podem ser menores que o número de inscritos."); return; }
      if (!confirm("Confirmar as alterações deste evento? Ele voltará para aprovação do administrador.")) return;
      Object.assign(ev, dados, { status: "pendente", motivoRejeicao: "" });
    } else {
      db.eventos.push({ id: proximoId(db.eventos), ...dados, status: "pendente", organizadorId: u.id });
    }
    salvar(); limpar(); desenhar();
    alert("Evento salvo! Ele aparece para os alunos depois da aprovação do administrador.");
  });
  form.addEventListener("reset", () => { $("evento-id").value = ""; $("titulo-form").textContent = "Novo evento"; });

  tb.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-acao]");
    if (!b) return;
    const id = Number(b.dataset.id);
    const ev = db.eventos.find((x) => x.id === id);
    if (b.dataset.acao === "editar") {
      if (!confirm(`Deseja editar o evento "${ev.titulo}"? Ao salvar, ele voltará para aprovação do administrador.`)) return;
      campos.forEach((c) => { $(c).value = ev[c]; });
      $("evento-id").value = id;
      $("titulo-form").textContent = "Editar evento";
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (b.dataset.acao === "excluir") {
      if (confirm(`Tem certeza que deseja EXCLUIR o evento "${ev.titulo}"? Os ${inscritosDe(id).length} inscritos perderão a inscrição e a ação não pode ser desfeita.`)) {
        db.eventos = db.eventos.filter((x) => x.id !== id);
        db.inscricoes = db.inscricoes.filter((i) => i.eventoId !== id);
        salvar(); desenhar();
      }
    } else {
      const nomes = inscritosDe(id).map((i) => (db.usuarios.find((x) => x.id === i.alunoId) || {}).nome).filter(Boolean);
      alert(nomes.length ? "Inscritos:\n" + nomes.join("\n") : "Ainda não há inscritos neste evento.");
    }
  });
  desenhar();
}

function iniciarAprovacoes() {
  const tb = $("tabela-aprovacoes");
  if (!tb) return;
  if (!proteger(["admin"])) return;
  const nomeOrg = (ev) => { const o = db.usuarios.find((x) => x.id === ev.organizadorId); return esc(o ? o.nome : "-"); };
  const btnDescricao = (ev) => `<button type="button" data-acao="detalhes" data-id="${ev.id}">Ver descrição</button>`;
  const linhaDetalhe = (ev, colunas) => `<tr class="detalhe" id="detalhe-${ev.id}" hidden><td colspan="${colunas}">
      <strong>Descrição:</strong> ${esc(ev.descricao || "Sem descrição.")}<br>
      <strong>Categoria:</strong> ${esc(ev.categoria)} | <strong>Local:</strong> ${esc(ev.local)} | <strong>Vagas:</strong> ${ev.vagas}</td></tr>`;
  function desenhar() {
    const pend = db.eventos.filter((e) => e.status === "pendente");
    tb.innerHTML = pend.length ? pend.map((ev) => `<tr><td>${esc(ev.titulo)}</td><td>${nomeOrg(ev)}</td><td>${dataBR(ev.data)}</td>
        <td>${btnDescricao(ev)}</td>
        <td><button type="button" data-acao="aprovado" data-id="${ev.id}">Aprovar</button>
            <button type="button" data-acao="rejeitado" data-id="${ev.id}">Rejeitar</button></td></tr>${linhaDetalhe(ev, 5)}`).join("")
      : '<tr><td colspan="5">Nenhum evento aguardando aprovação.</td></tr>';
    const feitos = db.eventos.filter((e) => e.status !== "pendente");
    $("tabela-historico").innerHTML = feitos.length ? feitos.map((ev) => `<tr><td>${esc(ev.titulo)}</td><td>${nomeOrg(ev)}</td><td>${dataBR(ev.data)}</td>
        <td>${STATUS[ev.status]}${ev.status === "rejeitado" && ev.motivoRejeicao ? `<br><small>Motivo: ${esc(ev.motivoRejeicao)}</small>` : ""}</td><td>${btnDescricao(ev)}</td>
        <td><button type="button" data-acao="pendente" data-id="${ev.id}">Reavaliar</button></td></tr>${linhaDetalhe(ev, 6)}`).join("")
      : '<tr><td colspan="6">Nenhum evento avaliado ainda.</td></tr>';
  }
  document.querySelector("main").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-acao]");
    if (!b) return;
    const id = Number(b.dataset.id);
    if (b.dataset.acao === "detalhes") {
      const linha = b.closest("tbody").querySelector("#detalhe-" + id);
      linha.hidden = !linha.hidden;
      b.textContent = linha.hidden ? "Ver descrição" : "Ocultar descrição";
      return;
    }
    const ev = db.eventos.find((x) => x.id === id);
    if (b.dataset.acao === "rejeitado") {
      const resposta = prompt(`Informe o motivo da rejeição do evento "${ev.titulo}":`);
      if (resposta === null) return;
      const motivo = resposta.trim();
      if (motivo.length < 5) { alert("Para rejeitar, informe um motivo com pelo menos 5 caracteres."); return; }
      ev.motivoRejeicao = motivo;
    } else {
      ev.motivoRejeicao = "";
    }
    ev.status = b.dataset.acao;
    salvar(); desenhar();
  });
  desenhar();
}

function iniciarUsuarios() {
  const tb = $("tabela-usuarios");
  if (!tb) return;
  const eu = proteger(["admin"]);
  if (!eu) return;
  const form = $("form-usuario");
  const dlg = $("dialogo-usuario");
  function travarPerfil(travar) {
    $("perfil").disabled = travar;
    $("status").disabled = travar;
    $("aviso-proprio-perfil").hidden = !travar;
  }

  function limpar() {
    form.reset(); $("usuario-id").value = "";
    $("titulo-form").textContent = "Novo usuário";
    $("senha").required = true;
    $("senha").placeholder = "Mínimo 6 caracteres";
    travarPerfil(false);
  }
  dlg.addEventListener("close", limpar);
  $("btn-cancelar").addEventListener("click", () => dlg.close());
  $("btn-novo-usuario").addEventListener("click", () => { limpar(); dlg.showModal(); });

  function desenhar() {
    tb.innerHTML = db.usuarios.map((u) => {
      const st = u.status || "ativo";
      return `<tr><td>${esc(u.nome)}</td><td>${esc(u.email)}</td><td>${PERFIL[u.perfil]}</td><td>${st === "ativo" ? "Ativo" : "Inativo"}</td>
        <td><button type="button" data-acao="editar" data-id="${u.id}">Editar</button>
        ${u.id === eu.id ? "(você)" : `<button type="button" data-acao="status" data-id="${u.id}">${st === "ativo" ? "Desativar" : "Ativar"}</button>
        <button type="button" data-acao="remover" data-id="${u.id}">Remover</button>`}</td></tr>`;
    }).join("");
  }

  form.addEventListener("submit", (e) => {            // CREATE e UPDATE
    e.preventDefault();
    const id = Number($("usuario-id").value);
    const nome = $("nome").value.trim();
    const email = $("email").value.trim().toLowerCase();
    const senha = $("senha").value;
    let erro = "";
    if (nome.length < 3) erro = "Informe o nome completo (mínimo 3 letras).";
    else if (!/^\S+@\S+\.\S+$/.test(email)) erro = "Informe um e-mail válido.";
    else if (!id && senha.length < 6) erro = "A senha precisa ter pelo menos 6 caracteres.";
    else if (id && senha && senha.length < 6) erro = "A nova senha precisa ter pelo menos 6 caracteres.";
    else if (db.usuarios.some((u) => u.email.toLowerCase() === email && u.id !== id)) erro = "Este e-mail já está cadastrado.";
    if (erro) { alert(erro); return; }
    const dados = { nome, email, perfil: $("perfil").value, status: $("status").value };
    if (id === eu.id) { dados.perfil = eu.perfil; dados.status = "ativo"; }
    if (id) {
      if (!confirm("Confirmar as alterações deste cadastro?")) return;
      const u = db.usuarios.find((x) => x.id === id);
      Object.assign(u, dados);
      if (senha) u.senha = senha;
    } else {
      db.usuarios.push({ id: proximoId(db.usuarios), ...dados, senha });
    }
    salvar(); dlg.close(); desenhar();
  });

  tb.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-acao]");
    if (!b) return;
    const id = Number(b.dataset.id);
    const u = db.usuarios.find((x) => x.id === id);
    if (b.dataset.acao === "editar") {
      limpar();
      $("usuario-id").value = id; $("nome").value = u.nome; $("email").value = u.email;
      $("perfil").value = u.perfil; $("status").value = u.status || "ativo";
      $("senha").required = false;
      $("senha").placeholder = "Deixe em branco para manter a atual";
      $("titulo-form").textContent = "Editar usuário";
      travarPerfil(id === eu.id);
      dlg.showModal();
    } else if (b.dataset.acao === "status") {
      const novo = (u.status || "ativo") === "ativo" ? "inativo" : "ativo";
      if (confirm(`Deseja alterar o status de ${u.nome} para ${novo}?`)) { u.status = novo; salvar(); desenhar(); }
    } else if (confirm(`Tem certeza que deseja REMOVER ${u.nome}? A ação não pode ser desfeita.`)) {
      db.usuarios = db.usuarios.filter((x) => x.id !== id);
      db.inscricoes = db.inscricoes.filter((i) => i.alunoId !== id);
      salvar(); desenhar();
    }
  });
  desenhar();
}

function iniciarRelatorios() {
  const box = $("relatorio-status");
  if (!box) return;
  if (!proteger(["admin"])) return;
  $("total-eventos").textContent = db.eventos.length;
  $("total-inscricoes").textContent = db.inscricoes.length;
  $("total-usuarios").textContent = db.usuarios.length;
  const grupos = ["aprovado", "pendente", "rejeitado"];
  grupos.forEach((st) => { $("total-" + st).textContent = db.eventos.filter((e) => e.status === st).length; });
  box.insertAdjacentHTML("beforeend", grupos.map((st) => {
    const lista = db.eventos.filter((e) => e.status === st);
    return `<h3>${STATUS[st]}s (${lista.length})</h3>` + (lista.length
      ? `<table><thead><tr><th>Evento</th><th>Data</th><th>Inscritos</th><th>Vagas</th></tr></thead><tbody>${lista.map((ev) =>
          `<tr><td>${esc(ev.titulo)}</td><td>${dataBR(ev.data)}</td><td>${inscritosDe(ev.id).length}</td><td>${ev.vagas}</td></tr>`).join("")}</tbody></table>`
      : "<p>Nenhum evento neste status.</p>");
  }).join(""));
}

function reduzirImagem(arquivo, lado, cb) {
  const leitor = new FileReader();
  leitor.onload = () => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = c.height = lado;
      const ctx = c.getContext && c.getContext("2d");
      if (!ctx) { cb(leitor.result); return; }
      const menor = Math.min(img.width, img.height);
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, lado, lado);
      ctx.drawImage(img, (img.width - menor) / 2, (img.height - menor) / 2, menor, menor, 0, 0, lado, lado);
      cb(c.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => cb(null);
    img.src = leitor.result;
  };
  leitor.onerror = () => cb(null);
  leitor.readAsDataURL(arquivo);
}

function iniciarPerfil() {
  const avatar = $("avatar-grande");
  if (!avatar) return;
  const u = proteger();
  if (!u) return;
  const dlg = $("dialogo-foto");
  let pendente = null;
  function desenhar() {
    avatar.innerHTML = conteudoAvatar(u);
    $("perfil-nome").textContent = u.nome;
    $("perfil-info").textContent = `${u.email} | ${PERFIL[u.perfil]}`;
    $("btn-remover-foto").hidden = !u.foto;
  }

  avatar.addEventListener("click", () => $("foto").click());
  $("foto").addEventListener("change", () => {
    const arq = $("foto").files[0];
    if (!arq) return;
    if (!arq.type.startsWith("image/")) { alert("Escolha um arquivo de imagem."); $("foto").value = ""; return; }
    if (arq.size > 5 * 1024 * 1024) { alert("A imagem deve ter no máximo 5 MB."); $("foto").value = ""; return; }
    reduzirImagem(arq, 256, (dados) => {
      if (!dados) { alert("Não foi possível ler a imagem."); $("foto").value = ""; return; }
      pendente = dados;
      $("previa-foto").src = dados;
      dlg.showModal();
    });
  });
  dlg.addEventListener("close", () => { pendente = null; $("foto").value = ""; });
  $("btn-cancelar-foto").addEventListener("click", () => dlg.close());
  $("btn-confirmar-foto").addEventListener("click", () => {
    if (!pendente) return;
    u.foto = pendente;
    salvar(); dlg.close(); desenhar(); montarMenu();
  });
  $("btn-remover-foto").addEventListener("click", () => {
    if (!confirm("Remover sua foto de perfil?")) return;
    delete u.foto;
    salvar(); desenhar(); montarMenu();
  });
  desenhar();

  /* Dados da conta: nome, e-mail e senha */
  const fd = $("form-dados");
  $("nome").value = u.nome;
  $("email").value = u.email;
  fd.addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = $("nome").value.trim();
    const email = $("email").value.trim().toLowerCase();
    const atual = $("senha-atual").value;
    const nova = $("nova-senha").value;
    const confirma = $("confirma-senha").value;
    let erro = "";
    if (nome.length < 3) erro = "Informe o nome completo (mínimo 3 letras).";
    else if (!/^\S+@\S+\.\S+$/.test(email)) erro = "Informe um e-mail válido.";
    else if (db.usuarios.some((x) => x.email.toLowerCase() === email && x.id !== u.id)) erro = "Este e-mail já está em uso por outra conta.";
    else if (nova) {
      if (atual !== u.senha) erro = "A senha atual está incorreta.";
      else if (nova.length < 6) erro = "A nova senha precisa ter pelo menos 6 caracteres.";
      else if (nova !== confirma) erro = "A confirmação não é igual à nova senha.";
    }
    if (erro) { alert(erro); return; }
    if (!confirm("Salvar as alterações da sua conta?")) return;
    u.nome = nome;
    u.email = email;
    if (nova) u.senha = nova;
    salvar();
    ["senha-atual", "nova-senha", "confirma-senha"].forEach((id) => { $(id).value = ""; });
    desenhar(); montarMenu();
    alert("Dados atualizados!");
  });
}

[iniciarIndex, iniciarLogin, iniciarCadastro, iniciarDashboard, iniciarEventos, iniciarEvento,
 iniciarInscricoes, iniciarMeusEventos, iniciarAprovacoes, iniciarUsuarios, iniciarRelatorios, iniciarPerfil].forEach((f) => f());
