const CONTATO_REDE_CAICARA = 'tel:+5541992022155';

const trilhaPontos = [
  {
    tipo: 'inicio',
    nome: 'Piaçaguera — Ponto de partida',
    km: '0 km',
    descricao: 'Vila de pescadores da Baía de Paranaguá, com a Igreja de Nossa Senhora da Imaculada Conceição, construída sobre um sambaqui.',
  },
  {
    tipo: 'parada',
    nome: 'Vila São Miguel',
    km: '7,8 km',
    descricao: 'Vila caiçara conhecida pela pesca do siri. Boa parada para ver o pôr do sol no trapiche da comunidade.',
  },
  {
    tipo: 'fim',
    nome: 'Ponta do Ubá — Chegada',
    km: '13,43 km',
    descricao: 'Comunidade pesqueira que encerra o percurso, também conhecida como Prainha Ponta do Ubá.',
  },
];

const artesanato = [
  { id: 'art1', categoria: 'Cestaria', nome: 'Oficina de cestaria com cipó', local: 'Vila São Miguel', descricao: 'Oficina de trançado com cipó oferecida na comunidade, com duração aproximada de 2 horas. Agendamento pela Rede Caiçara de Turismo Comunitário.', contato: CONTATO_REDE_CAICARA, imagem: '', verificado: true, fonte: 'Cartilha Portos do Paraná' },
  { id: 'art2', categoria: 'Cestaria', nome: 'Cestos da Dona Iracema', local: 'Localização em confirmação', descricao: 'Artesanato em cestaria.', imagem: '', verificado: false },
  { id: 'art3', categoria: 'Cerâmica', nome: 'Ateliê Barro do Mar', local: 'Piaçaguera', descricao: 'Ateliê de cerâmica.', imagem: '', verificado: false },
  { id: 'art4', categoria: 'Madeira', nome: 'Marcenaria Seu Adão', local: 'Localização em confirmação', descricao: 'Peças em madeira.', imagem: '', verificado: false },
  { id: 'art5', categoria: 'Bordado', nome: 'Bordados da Enseada', local: 'Enseada do Cambará', descricao: 'Peças bordadas.', imagem: '', verificado: false },
  { id: 'art6', categoria: 'Geral', nome: 'Artesanatos Marizete', local: 'Ponta do Ubá', descricao: 'Artesanato local.', imagem: '', verificado: false },
];

const gastronomia = [
  { id: 'gas1', categoria: 'Café caiçara', nome: 'Café da manhã caiçara em Piaçaguera', local: 'Piaçaguera', descricao: 'Experiência tradicional oferecida aos visitantes que chegam à vila, inclusive em passeios de canoagem saindo de Paranaguá. Cardápios e valores na Rede Caiçara.', contato: CONTATO_REDE_CAICARA, imagem: '', verificado: true, fonte: 'Cartilha Portos do Paraná; Agência Estadual de Notícias' },
  { id: 'gas2', categoria: 'Frutos do mar', nome: 'Siri de São Miguel', local: 'Vila São Miguel', descricao: 'A carne de siri capturado pelos pescadores locais é a especialidade da vila. Os visitantes também podem participar do descasque do siri.', contato: CONTATO_REDE_CAICARA, imagem: '', verificado: true, fonte: 'Cartilha Portos do Paraná' },
  { id: 'gas3', categoria: 'Frutos do mar', nome: 'Restaurante Piaçai', local: 'Piaçaguera', descricao: 'Restaurante em Piaçaguera.', imagem: '', verificado: false },
  { id: 'gas4', categoria: 'Doces e salgados', nome: 'Janeh Bolos e Salgados', local: 'Piaçaguera', descricao: 'Bolos e salgados.', imagem: '', verificado: false },
  { id: 'gas5', categoria: 'Restaurante', nome: 'Restaurante do Seu Odair', local: 'Piaçaguera', descricao: 'Restaurante em Piaçaguera.', imagem: '', verificado: false },
  { id: 'gas6', categoria: 'Frutos do mar', nome: 'Quiosque da Enseada', local: 'Enseada do Cambará', descricao: 'Quiosque na Enseada do Cambará.', imagem: '', verificado: false },
];

const pontosTuristicos = [
  { id: 'pt1', categoria: 'História', nome: 'Igreja de Nossa Senhora da Imaculada Conceição', local: 'À esquerda do trapiche de Piaçaguera', descricao: 'Igreja católica construída sobre um sambaqui, um dos principais símbolos da vila. Os moradores contam a lenda de uma noiva que assombra a igreja.', imagem: 'igreja-sambaqui.jpg', alt: 'Igreja de Nossa Senhora da Imaculada Conceição, branca com porta azul, sobre um morrinho gramado em Piaçaguera', verificado: true, fonte: 'Cartilha Portos do Paraná; Band Paraná' },
  { id: 'pt2', categoria: 'Natureza', nome: 'Trilhas da vila de Piaçaguera', local: 'Piaçaguera', descricao: 'Caminhadas pelas trilhas da própria vila, indicadas na cartilha oficial das comunidades da Baía de Paranaguá.', imagem: 'trilha-vila-piacaguera.jpg', alt: 'Trilha de terra cercada de vegetação na vila de Piaçaguera', verificado: true, fonte: 'Cartilha Portos do Paraná' },
  { id: 'pt3', categoria: 'Natureza', nome: 'Morro do Careca', local: 'Vila São Miguel', descricao: 'Subida de dificuldade leve, com duração aproximada de 2 horas.', contato: CONTATO_REDE_CAICARA, imagem: '', verificado: true, fonte: 'Cartilha Portos do Paraná' },
  { id: 'pt4', categoria: 'Natureza', nome: 'Pôr do sol no trapiche de São Miguel', local: 'Vila São Miguel', descricao: 'O trapiche da comunidade é indicado para acompanhar o pôr do sol.', imagem: 'por-do-sol.jpg', alt: 'Pôr do sol sobre a baía, com barcos de pesca ancorados', verificado: true, fonte: 'Cartilha Portos do Paraná' },
  { id: 'pt5', categoria: 'Cultura', nome: 'Festas do Divino e do Senhor Bom Jesus', local: 'Vila São Miguel', descricao: 'Festas tradicionais da comunidade, realizadas entre julho e agosto. Confirme as datas antes de ir.', contato: CONTATO_REDE_CAICARA, imagem: '', verificado: true, fonte: 'Cartilha Portos do Paraná' },
  { id: 'pt6', categoria: 'Cultura', nome: 'Trilha Caiçara', local: 'Ponta do Ubá, São Miguel e Piaçaguera', descricao: 'Caminhada guiada de cerca de 12 km, que parte da Ponta do Ubá, passa pela Vila São Miguel e termina em Piaçaguera. Promovida pela Barcopar, em edições com data divulgada no calendário turístico.', imagem: 'trilha-tres-comunidades.jpg', alt: 'Vista aérea da orla e da mata no caminho entre as comunidades, com barcos na margem', verificado: true, fonte: 'Governo do Paraná; Bem Paraná' },
  { id: 'pt7', categoria: 'Cultura', nome: 'Festa Caiçara de Piaçaguera', local: 'Piaçaguera', descricao: 'Evento cultural da comunidade. Datas em confirmação.', imagem: '', verificado: false },
];

const hospedagens = [
  { id: 'hosp1', categoria: 'Pousada', nome: 'Pousada da Dona Deolinda', local: 'À direita do trapiche de Piaçaguera', descricao: 'Pousada em Piaçaguera.', imagem: '', verificado: false },
  { id: 'hosp2', categoria: 'Camping', nome: 'Camping Familiar da Ponta do Ubá', local: 'Ponta do Ubá', descricao: 'Área de camping na Ponta do Ubá.', imagem: '', verificado: false },
];

const estado = {
  artesanato: { busca: '', categoria: 'todas' },
  gastronomia: { busca: '', categoria: 'todas' },
  pontos: { busca: '', categoria: 'todas' },
  hospedagens: { busca: '', categoria: 'todas' },
};

function escapeHtml(texto) {
  return String(texto ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const ICONES = {
  'Cestaria': '\u{1F9FA}', 'Cerâmica': '\u{1F3FA}', 'Madeira': '\u{1FAB5}', 'Bordado': '\u{1F9F5}', 'Geral': '\u{1F3A8}',
  'Café caiçara': '\u{2615}', 'Frutos do mar': '\u{1F980}', 'Doces e salgados': '\u{1F370}', 'Restaurante': '\u{1F37D}\u{FE0F}',
  'Natureza': '\u{1F33F}', 'Cultura': '\u{1F3B6}', 'História': '\u{26EA}',
  'Pousada': '\u{1F6CF}\u{FE0F}', 'Camping': '\u{26FA}',
};

let MODO_EDICAO = false;
const imagensRemotas = {};

const REGEX_JPEG = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;

function fotoRemota(id) {
  const v = imagensRemotas[id];
  return typeof v === 'string' && REGEX_JPEG.test(v) ? v : null;
}

const PASTA_FOTOS = 'assets/fotos/';

function caminhoDaFoto(nome) {
  const n = String(nome || '').trim();
  if (!n) return '';
  if (/^(https?:|data:|\/|assets\/)/i.test(n)) return n;
  return PASTA_FOTOS + n;
}

function visualDoItem(item) {
  const icone = ICONES[item.categoria] || '📍';
  const previa = fotoRemota(item.id);
  const fonte = previa || caminhoDaFoto(item.imagem);
  if (fonte) {
    const src = previa ? previa : escapeHtml(fonte);
    return `<img src="${src}" alt="${escapeHtml(item.alt || item.nome)}" loading="lazy" onerror="this.replaceWith(document.createTextNode('${icone}'))">`;
  }
  return icone;
}

function hrefSeguro(url) {
  return /^(https?:|tel:|mailto:)/i.test(url || '') ? url : '';
}

function categoriasUnicas(lista) {
  return ['todas', ...new Set(lista.map((item) => item.categoria))];
}

function renderGrid(containerId, dados, chaveEstado, corClasse) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const { busca, categoria } = estado[chaveEstado];
  const termo = busca.trim().toLowerCase();

  const filtrados = dados.filter((item) => {
    const bateCategoria = categoria === 'todas' || item.categoria === categoria;
    const bateBusca = !termo || item.nome.toLowerCase().includes(termo) || item.descricao.toLowerCase().includes(termo);
    return bateCategoria && bateBusca;
  });

  if (filtrados.length === 0) {
    container.innerHTML = `
      <div class="sem-resultados">
        <strong>Nada encontrado por aqui</strong>
        Tente outro termo de busca ou escolha "todas" nos filtros de categoria.
      </div>`;
    return;
  }

  container.innerHTML = filtrados
    .map(
      (item) => `
    <div class="card-item revelar visivel" data-id="${item.id}" data-secao="${chaveEstado}" tabindex="0" role="button" aria-label="Ver detalhes de ${escapeHtml(item.nome)}">
      <div class="imagem-card ${corClasse}">${visualDoItem(item)}${MODO_EDICAO ? botoesEdicao(item) : ''}</div>
      <div class="conteudo-card">
        <div class="categoria-tag">${escapeHtml(item.categoria)}</div>
        <h4>${escapeHtml(item.nome)}</h4>
        <p class="local">📍 ${escapeHtml(item.local)}</p>
        <p class="desc-curta">${escapeHtml(item.descricao)}</p>
        ${item.verificado ? '' : '<span class="selo-confirmar">em confirmação</span>'}
      </div>
    </div>`
    )
    .join('');

  container.querySelectorAll('.card-item').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.botoes-edicao')) return;
      abrirModal(chaveEstado, card.dataset.id);
    });
    card.addEventListener('keydown', (e) => {
      if (e.target.closest('.botoes-edicao')) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        abrirModal(chaveEstado, card.dataset.id);
      }
    });
  });
}

function renderFiltros(chipsId, dados, chaveEstado, aoMudar) {
  const container = document.getElementById(chipsId);
  if (!container) return;
  const categorias = categoriasUnicas(dados);

  container.innerHTML = categorias
    .map(
      (cat) =>
        `<button type="button" class="chip-filtro ${cat === estado[chaveEstado].categoria ? 'ativo' : ''}" data-categoria="${escapeHtml(cat)}">${cat === 'todas' ? 'Todas' : escapeHtml(cat)}</button>`
    )
    .join('');

  container.querySelectorAll('.chip-filtro').forEach((chip) => {
    chip.addEventListener('click', () => {
      estado[chaveEstado].categoria = chip.dataset.categoria;
      container.querySelectorAll('.chip-filtro').forEach((c) => c.classList.toggle('ativo', c === chip));
      aoMudar();
    });
  });
}

function botoesEdicao(item) {
  const temPrevia = !!fotoRemota(item.id);
  return `<div class="botoes-edicao" style="flex-wrap:wrap;max-width:calc(100% - 16px)">
    <button type="button" class="btn-editar" data-acao="trocar" data-id="${item.id}">Foto</button>
    <button type="button" class="btn-editar" data-acao="texto" data-id="${item.id}">Texto</button>
    <button type="button" class="btn-editar" data-acao="apagar" data-id="${item.id}">Apagar</button>
    ${temPrevia ? `<button type="button" class="btn-editar" data-acao="restaurar" data-id="${item.id}">↺ Foto original</button>` : ''}
  </div>`;
}

function redimensionar(arquivo, max = 720, qualidade = 0.75) {
  return new Promise((resolve, reject) => {
    const leitor = new FileReader();
    leitor.onerror = reject;
    leitor.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const escala = Math.min(1, max / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * escala));
        canvas.height = Math.max(1, Math.round(img.height * escala));
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', qualidade));
      };
      img.src = leitor.result;
    };
    leitor.readAsDataURL(arquivo);
  });
}

const LIMITE_FOTO_ITEM = 140000;
async function prepararFotoItem(arquivo) {
  let lado = 720, q = 0.75;
  let url = await redimensionar(arquivo, lado, q);
  while (url.length > LIMITE_FOTO_ITEM && lado > 360) {
    lado = Math.round(lado * 0.85);
    q = Math.max(0.55, q - 0.05);
    url = await redimensionar(arquivo, lado, q);
  }
  if (url.length > LIMITE_FOTO_ITEM) throw new Error('foto-grande');
  return url;
}

function atualizarModalAberto() {
  const modal = document.getElementById('modal-detalhe');
  if (!modalAtual || !modal.classList.contains('aberto')) return;
  const item = bancoDados[modalAtual.secao].find((i) => i.id === modalAtual.id);
  if (item) document.getElementById('modal-imagem').innerHTML = visualDoItem(item) + (MODO_EDICAO ? botoesEdicao(item) : '');
}

function renderTodasAsGrids() {
  renderGrid('grid-artesanato', artesanato, 'artesanato', 'cor-artesanato');
  renderGrid('grid-gastronomia', gastronomia, 'gastronomia', 'cor-gastronomia');
  renderGrid('grid-pontos', pontosTuristicos, 'pontos', 'cor-pontos');
  renderGrid('grid-hospedagens', hospedagens, 'hospedagens', 'cor-hospedagem');
}

function atualizarAvisoAdmin() { atualizarBarrasAdmin(); }

function definirModoAdmin(ativo) {
  MODO_EDICAO = !!ativo;
  atualizarAvisoAdmin();
  renderTodasAsGrids();
  atualizarModalAberto();
}

function aplicarImagensRemotas(mapa) {
  Object.keys(imagensRemotas).forEach((k) => delete imagensRemotas[k]);
  Object.assign(imagensRemotas, mapa || {});
  renderTodasAsGrids();
  atualizarModalAberto();
}

function configurarModoEdicao() {
  const entrada = document.createElement('input');
  entrada.type = 'file';
  entrada.accept = 'image/jpeg,image/png,image/webp';
  entrada.hidden = true;
  document.body.appendChild(entrada);

  let itemAtual = null;

  document.addEventListener('click', async (e) => {
    const botao = e.target.closest('.btn-editar');
    if (!botao) return;
    e.preventDefault();
    e.stopPropagation();
    if (!MODO_EDICAO) return;
    if (botao.dataset.acao === 'trocar') {
      itemAtual = botao.dataset.id;
      entrada.value = '';
      entrada.click();
    } else if (botao.dataset.acao === 'restaurar') {
      if (!confirm('Voltar para a foto original deste item?')) return;
      try {
        await removerImagemItem(botao.dataset.id);
        delete imagensRemotas[botao.dataset.id];
        renderTodasAsGrids();
        atualizarModalAberto();
      } catch (err) {
        alert('Não foi possível restaurar a foto agora.');
      }
    }
  }, true);

  entrada.addEventListener('change', async () => {
    const arquivo = entrada.files[0];
    if (!arquivo || !itemAtual || !MODO_EDICAO) return;
    const id = itemAtual;
    try {
      document.body.style.cursor = 'progress';
      const dataUrl = await prepararFotoItem(arquivo);
      await salvarImagemItem(id, dataUrl);
      imagensRemotas[id] = dataUrl;
      renderTodasAsGrids();
      atualizarModalAberto();
    } catch (err) {
      alert(err && err.code === 'permission-denied'
        ? 'Sem permissão para salvar. Confirme que as regras novas foram publicadas no Firebase e que você está logado como administrador.'
        : 'Não foi possível usar essa foto (arquivo inválido ou grande demais). Tente outra.');
    } finally {
      document.body.style.cursor = '';
    }
  });
}

const bancoDados = { artesanato, gastronomia, pontos: pontosTuristicos, hospedagens };

let ultimoFoco = null;
let modalAtual = null;

function abrirModal(secao, id) {
  ultimoFoco = document.activeElement;
  const item = bancoDados[secao].find((i) => i.id === id);
  if (!item) return;

  const modal = document.getElementById('modal-detalhe');
  const corClasse = { artesanato: 'cor-artesanato', gastronomia: 'cor-gastronomia', pontos: 'cor-pontos', hospedagens: 'cor-hospedagem' }[secao];

  document.getElementById('modal-imagem').className = `modal-imagem ${corClasse}`;
  document.getElementById('modal-imagem').innerHTML = visualDoItem(item) + (MODO_EDICAO ? botoesEdicao(item) : '');
  modalAtual = { secao, id };
  document.getElementById('modal-categoria').textContent = item.categoria;
  document.getElementById('modal-nome').textContent = item.nome;
  document.getElementById('modal-local').textContent = `📍 ${item.local}`;
  document.getElementById('modal-descricao').textContent = item.descricao;

  const notaEl = document.getElementById('modal-nota');
  if (notaEl) {
    notaEl.textContent = item.verificado
      ? (item.fonte ? `Fonte: ${item.fonte}.` : '')
      : 'Informações em confirmação com a comunidade.';
  }

  const acoes = document.getElementById('modal-acoes');
  const href = hrefSeguro(item.contato);
  const externo = /^https?:/i.test(href);
  acoes.innerHTML = href
    ? `<a href="${escapeHtml(href)}" class="botao botao-contato"${externo ? ' target="_blank" rel="noopener"' : ''}>Entrar em contato</a>`
    : '';

  modal.classList.add('aberto');
  document.body.style.overflow = 'hidden';
  document.getElementById('fechar-modal').focus();
}

function fecharModal() {
  document.getElementById('modal-detalhe').classList.remove('aberto');
  document.body.style.overflow = '';
  if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
}

function renderTrilha() {
  const container = document.getElementById('lista-trilha');
  if (!container) return;

  container.innerHTML = trilhaPontos
    .map(
      (p, i) => `
    <div class="parada ${p.tipo}">
      <div class="marcador">${i + 1}</div>
      <div class="parada-card">
        <h4>${escapeHtml(p.nome)}</h4>
        <span class="km">${escapeHtml(p.km)} desde o início</span>
        <p class="desc">${escapeHtml(p.descricao)}</p>
      </div>
    </div>`
    )
    .join('');
}

function configurarMenuMobile() {
  const btn = document.getElementById('btn-menu-mobile');
  const menu = document.getElementById('menu-principal');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const aberto = menu.classList.toggle('aberto');
    btn.setAttribute('aria-expanded', aberto ? 'true' : 'false');
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => menu.classList.remove('aberto'));
  });
}

function configurarBotaoTopo() {
  const btn = document.getElementById('btn-topo');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visivel', window.scrollY > 500);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function configurarRevelacao() {
  const alvos = document.querySelectorAll('.revelar:not(.visivel)');
  if (!('IntersectionObserver' in window) || alvos.length === 0) {
    alvos.forEach((el) => el.classList.add('visivel'));
    return;
  }
  const observer = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visivel');
          observer.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  alvos.forEach((el) => observer.observe(el));
}

const PAGINAS = {
  trilha: 'Mapa da Trilha',
  artesanato: 'Artesanato Local',
  gastronomia: 'Gastronomia',
  pontos: 'Pontos Turísticos',
  hospedagens: 'Hospedagens',
  mural: 'Mural dos Momentos',
};
const TITULO_BASE = 'Descubra Piaçaguera — Conecta Caiçara';

function configurarPaginas() {
  document.body.classList.add('paginas');

  Object.keys(PAGINAS).forEach((id) => {
    const secao = document.getElementById(id);
    const container = secao && secao.querySelector('.container');
    if (!container) return;
    secao.classList.add('secao-pagina');

    const topo = document.createElement('nav');
    topo.className = 'pagina-topo';
    topo.setAttribute('aria-label', 'Voltar');
    topo.innerHTML = '<a href="#lobby" class="voltar-inicio">← Voltar ao início</a>';
    container.prepend(topo);

    const outras = Object.entries(PAGINAS)
      .filter(([chave]) => chave !== id)
      .map(([chave, nome]) => `<a href="#${chave}" class="chip-filtro">${nome}</a>`)
      .join('');
    const base = document.createElement('div');
    base.className = 'pagina-outras';
    base.innerHTML = `<h3>Continue descobrindo</h3><div class="filtros-categorias">${outras}</div>`;
    container.append(base);
  });

  function atualizar(rolar) {
    const id = decodeURIComponent(location.hash.slice(1));
    const ativa = PAGINAS[id] ? id : null;

    document.body.classList.toggle('pagina-interna', !!ativa);
    Object.keys(PAGINAS).forEach((chave) => {
      const secao = document.getElementById(chave);
      if (secao) secao.classList.toggle('ativa', chave === ativa);
    });
    document.querySelectorAll('#menu-principal a').forEach((link) => {
      link.classList.toggle('ativo', link.getAttribute('href') === '#' + ativa);
    });
    document.title = ativa ? `${PAGINAS[ativa]} — Descubra Piaçaguera` : TITULO_BASE;

    if (ativa) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (id === 'lobby') {
      const lobby = document.getElementById('lobby');
      if (lobby) lobby.scrollIntoView();
    } else if (rolar) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  window.addEventListener('hashchange', () => atualizar(true));
  atualizar(false);
}

document.addEventListener('DOMContentLoaded', () => {
  const anoEl = document.getElementById('ano-atual');
  if (anoEl) anoEl.textContent = new Date().getFullYear();

  renderTrilha();

  renderFiltros('filtros-artesanato', artesanato, 'artesanato', () => renderGrid('grid-artesanato', artesanato, 'artesanato', 'cor-artesanato'));
  renderFiltros('filtros-gastronomia', gastronomia, 'gastronomia', () => renderGrid('grid-gastronomia', gastronomia, 'gastronomia', 'cor-gastronomia'));
  renderFiltros('filtros-pontos', pontosTuristicos, 'pontos', () => renderGrid('grid-pontos', pontosTuristicos, 'pontos', 'cor-pontos'));
  renderFiltros('filtros-hospedagens', hospedagens, 'hospedagens', () => renderGrid('grid-hospedagens', hospedagens, 'hospedagens', 'cor-hospedagem'));

  renderGrid('grid-artesanato', artesanato, 'artesanato', 'cor-artesanato');
  renderGrid('grid-gastronomia', gastronomia, 'gastronomia', 'cor-gastronomia');
  renderGrid('grid-pontos', pontosTuristicos, 'pontos', 'cor-pontos');
  renderGrid('grid-hospedagens', hospedagens, 'hospedagens', 'cor-hospedagem');

  [
    ['busca-artesanato', 'artesanato', () => renderGrid('grid-artesanato', artesanato, 'artesanato', 'cor-artesanato')],
    ['busca-gastronomia', 'gastronomia', () => renderGrid('grid-gastronomia', gastronomia, 'gastronomia', 'cor-gastronomia')],
    ['busca-pontos', 'pontos', () => renderGrid('grid-pontos', pontosTuristicos, 'pontos', 'cor-pontos')],
    ['busca-hospedagens', 'hospedagens', () => renderGrid('grid-hospedagens', hospedagens, 'hospedagens', 'cor-hospedagem')],
  ].forEach(([inputId, chave, render]) => {
    const input = document.getElementById(inputId);
    if (!input) return;
    input.addEventListener('input', (e) => {
      estado[chave].busca = e.target.value;
      render();
    });
  });

  document.getElementById('fechar-modal').addEventListener('click', fecharModal);
  document.getElementById('modal-detalhe').addEventListener('click', (e) => {
    if (e.target.id === 'modal-detalhe') fecharModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') fecharModal();
  });

  configurarPaginas();
  configurarModoEdicao();
  configurarMenuMobile();
  configurarBotaoTopo();
  configurarRevelacao();
});

const CAMPOS_TEXTO = ['nome', 'categoria', 'local', 'descricao', 'contato', 'verificado', 'fonte'];
const SECOES = {
  artesanato: { nome: 'Artesanato', lista: artesanato, grid: 'grid-artesanato' },
  gastronomia: { nome: 'Gastronomia', lista: gastronomia, grid: 'grid-gastronomia' },
  pontos: { nome: 'Pontos turísticos', lista: pontosTuristicos, grid: 'grid-pontos' },
  hospedagens: { nome: 'Hospedagens', lista: hospedagens, grid: 'grid-hospedagens' },
};
const itensBase = {};
Object.keys(SECOES).forEach((s) => { itensBase[s] = [...SECOES[s].lista]; });
const textosRemotos = {};
const textosOriginais = {};
const itensExtras = {};
const idsOcultos = new Set();

function extrasDaSecao(s) {
  return Object.keys(itensExtras)
    .filter((id) => itensExtras[id].secao === s)
    .sort((a, b) => (itensExtras[a].ordem || 0) - (itensExtras[b].ordem || 0))
    .map((id) => {
      const d = itensExtras[id];
      return {
        id, imagem: '', extra: true, secao: s,
        nome: String(d.nome || ''), categoria: String(d.categoria || 'Geral'), local: String(d.local || ''),
        descricao: String(d.descricao || ''), contato: String(d.contato || ''),
        verificado: !!d.verificado, fonte: String(d.fonte || ''),
      };
    });
}

function todosOsItens() {
  const extras = Object.keys(SECOES).flatMap((s) => extrasDaSecao(s));
  return [...Object.values(itensBase).flat(), ...extras];
}

todosOsItens().forEach((item) => {
  textosOriginais[item.id] = {};
  CAMPOS_TEXTO.forEach((c) => { textosOriginais[item.id][c] = item[c]; });
});

function secaoDoItem(id) {
  return Object.keys(SECOES).find((s) => itensBase[s].some((i) => i.id === id) || (itensExtras[id] && itensExtras[id].secao === s));
}

function renderTodosOsFiltros() {
  Object.keys(SECOES).forEach((s) => {
    const dados = SECOES[s].lista;
    if (!categoriasUnicas(dados).includes(estado[s].categoria)) estado[s].categoria = 'todas';
    renderFiltros('filtros-' + s, dados, s, () => renderTodasAsGrids());
  });
}

function reabrirModalSeAberto() {
  const modal = document.getElementById('modal-detalhe');
  if (!modalAtual || !modal.classList.contains('aberto')) return;
  const foco = ultimoFoco;
  abrirModal(modalAtual.secao, modalAtual.id);
  ultimoFoco = foco;
}

function atualizarBarrasAdmin() {
  Object.keys(SECOES).forEach((s) => {
    const grid = document.getElementById(SECOES[s].grid);
    let barra = document.getElementById('adm-barra-' + s);
    if (!MODO_EDICAO || !grid) { if (barra) barra.remove(); return; }
    if (!barra) {
      barra = document.createElement('div');
      barra.id = 'adm-barra-' + s;
      barra.style.cssText = 'display:flex;flex-wrap:wrap;gap:10px;margin:0 0 18px';
      grid.parentNode.insertBefore(barra, grid);
    }
    const ocultos = itensBase[s].filter((i) => idsOcultos.has(i.id)).length;
    barra.innerHTML = `<button type="button" class="botao botao-primario" data-adm="novo" data-secao="${s}">➕ Adicionar card</button>`
      + (ocultos ? `<button type="button" class="botao botao-secundario" data-adm="ocultos" data-secao="${s}">👁 Ocultos (${ocultos})</button>` : '');
  });
}

function reconstruirListas() {
  Object.keys(SECOES).forEach((s) => {
    const lista = SECOES[s].lista;
    const visiveis = [...itensBase[s], ...extrasDaSecao(s)].filter((i) => !idsOcultos.has(i.id));
    lista.length = 0;
    lista.push(...visiveis);
  });
  renderTodosOsFiltros();
  renderTodasAsGrids();
  atualizarBarrasAdmin();
  reabrirModalSeAberto();
}

function aplicarTextosRemotos(mapa) {
  Object.keys(textosRemotos).forEach((k) => delete textosRemotos[k]);
  Object.assign(textosRemotos, mapa || {});
  Object.values(itensBase).flat().forEach((item) => {
    const base = textosOriginais[item.id];
    const extra = textosRemotos[item.id];
    CAMPOS_TEXTO.forEach((c) => {
      item[c] = extra && extra[c] !== undefined ? extra[c] : base[c];
    });
  });
  reconstruirListas();
}

function aplicarCatalogoRemoto(textos, extras, ocultos) {
  Object.keys(itensExtras).forEach((k) => delete itensExtras[k]);
  Object.assign(itensExtras, extras || {});
  idsOcultos.clear();
  (ocultos || []).forEach((id) => idsOcultos.add(id));
  aplicarTextosRemotos(textos);
}

function normalizarContato(texto) {
  const t = String(texto || '').trim();
  if (!t) return '';
  if (/^(https?:|tel:|mailto:)/i.test(t)) return t;
  const numeros = t.replace(/\D/g, '');
  if (/^[\d\s()+-]+$/.test(t) && numeros.length >= 10) {
    return 'tel:+' + (numeros.startsWith('55') && numeros.length >= 12 ? numeros : '55' + numeros);
  }
  return null;
}

function abrirEdicaoTexto(id, secaoNova) {
  const novo = !id;
  const item = novo
    ? { nome: '', categoria: '', local: '', descricao: '', contato: '', verificado: true, fonte: '' }
    : todosOsItens().find((i) => i.id === id);
  const dlg = document.getElementById('dlg-mural');
  if (!item || !dlg) return;
  const secao = novo ? secaoNova : secaoDoItem(id);
  const $ = (x) => document.getElementById(x);
  const campo = 'font:inherit;padding:10px 12px;border:1px solid #c9bfa8;border-radius:10px;background:#fff;width:100%;box-sizing:border-box';
  const categorias = secao ? categoriasUnicas(SECOES[secao].lista).filter((c) => c !== 'todas') : [];

  dlg.innerHTML = `<form id="f-texto" class="dlg-corpo">
    <h3>${novo ? 'Novo card em ' + escapeHtml(SECOES[secao].nome) : 'Editar texto do card'}</h3>
    <label>Nome<input type="text" id="tx-nome" maxlength="120" required style="${campo}" value="${escapeHtml(item.nome)}"></label>
    <label>Categoria (aparece acima do nome e nos filtros)<input type="text" id="tx-categoria" list="tx-cats" maxlength="40" required style="${campo}" value="${escapeHtml(item.categoria)}"></label>
    <datalist id="tx-cats">${categorias.map((c) => `<option value="${escapeHtml(c)}"></option>`).join('')}</datalist>
    <label>Local<input type="text" id="tx-local" maxlength="120" style="${campo}" value="${escapeHtml(item.local)}"></label>
    <label>Descrição<textarea id="tx-descricao" maxlength="1200" rows="6" required style="${campo};resize:vertical">${escapeHtml(item.descricao)}</textarea></label>
    <label>Contato (telefone com DDD, link https:// ou e-mail)<input type="text" id="tx-contato" maxlength="200" style="${campo}" value="${escapeHtml(String(item.contato || '').replace(/^tel:/i, ''))}"></label>
    <label>Fonte da informação (opcional)<input type="text" id="tx-fonte" maxlength="200" style="${campo}" value="${escapeHtml(item.fonte || '')}"></label>
    <label class="check"><input type="checkbox" id="tx-verificado" ${item.verificado ? 'checked' : ''}> Informação confirmada (desmarcado, o card mostra o selo "em confirmação")</label>
    <p class="dlg-erro" id="tx-erro" role="alert"></p>
    <div class="dlg-acoes">
      <button type="submit" class="botao botao-primario" id="tx-salvar">${novo ? 'Adicionar' : 'Salvar'}</button>
      ${!novo && !item.extra && textosRemotos[id] ? '<button type="button" class="botao botao-secundario" id="tx-original">Voltar ao texto original</button>' : ''}
      <button type="button" class="link-botao" id="tx-cancelar">Cancelar</button>
    </div></form>`;
  dlg.showModal();

  const erro = (t) => { $('tx-erro').textContent = t; };
  $('tx-cancelar').onclick = () => dlg.close();

  if ($('tx-original')) {
    $('tx-original').onclick = async () => {
      if (!confirm('Voltar este card ao texto original do código?')) return;
      try {
        await removerTextoItem(id);
        const mapa = { ...textosRemotos };
        delete mapa[id];
        aplicarTextosRemotos(mapa);
        dlg.close();
      } catch (err) { erro('Não foi possível restaurar agora.'); }
    };
  }

  $('f-texto').onsubmit = async (e) => {
    e.preventDefault();
    erro('');
    const contato = normalizarContato($('tx-contato').value);
    if (contato === null) { erro('Contato inválido. Use telefone com DDD, um link começando com https:// ou um e-mail.'); return; }
    const dados = {
      nome: $('tx-nome').value.trim(),
      categoria: $('tx-categoria').value.trim(),
      local: $('tx-local').value.trim(),
      descricao: $('tx-descricao').value.trim(),
      contato,
      verificado: $('tx-verificado').checked,
      fonte: $('tx-fonte').value.trim(),
    };
    if (!dados.nome || !dados.categoria || !dados.descricao) { erro('Preencha nome, categoria e descrição.'); return; }
    $('tx-salvar').disabled = true;
    try {
      if (novo) {
        const novoId = 'novo-' + Date.now().toString(36);
        const registro = { ...dados, secao, ordem: Date.now() };
        await criarItemExtra(novoId, registro);
        itensExtras[novoId] = registro;
        reconstruirListas();
      } else if (item.extra) {
        await atualizarItemExtra(id, dados);
        itensExtras[id] = { ...itensExtras[id], ...dados };
        reconstruirListas();
      } else {
        await salvarTextoItem(id, dados);
        aplicarTextosRemotos({ ...textosRemotos, [id]: dados });
      }
      dlg.close();
    } catch (err) {
      erro(err && err.code === 'permission-denied'
        ? 'Sem permissão para salvar. Confirme que as regras novas foram publicadas e que você está logado como administrador.'
        : 'Não foi possível salvar agora. Tente de novo.');
      $('tx-salvar').disabled = false;
    }
  };
}

async function apagarItem(id) {
  const item = todosOsItens().find((i) => i.id === id);
  if (!item) return;
  const extra = !!itensExtras[id];
  const aviso = extra
    ? `Apagar "${item.nome}" de vez? Não dá para desfazer.`
    : `Remover "${item.nome}" do site? Ele some para os visitantes, mas você pode trazê-lo de volta em "Ocultos".`;
  if (!confirm(aviso)) return;
  try {
    if (extra) {
      await apagarItemExtra(id);
      delete itensExtras[id];
      delete imagensRemotas[id];
    } else {
      await ocultarItem(id);
      idsOcultos.add(id);
    }
    if (modalAtual && modalAtual.id === id) fecharModal();
    reconstruirListas();
  } catch (err) {
    alert('Não foi possível apagar agora. Confirme que as regras novas foram publicadas.');
  }
}

function abrirOcultos(secao) {
  const dlg = document.getElementById('dlg-mural');
  const lista = itensBase[secao].filter((i) => idsOcultos.has(i.id));
  dlg.innerHTML = `<div class="dlg-corpo">
    <h3>Cards ocultos em ${escapeHtml(SECOES[secao].nome)}</h3>
    ${lista.length
      ? lista.map((i) => `<div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
          <span>${escapeHtml(i.nome)}</span>
          <button type="button" class="botao botao-secundario" data-mostrar="${i.id}">Mostrar de novo</button>
        </div>`).join('')
      : '<p>Nenhum card oculto.</p>'}
    <div class="dlg-acoes"><button type="button" class="link-botao" id="oc-fechar">Fechar</button></div>
  </div>`;
  if (!dlg.open) dlg.showModal();
  document.getElementById('oc-fechar').onclick = () => dlg.close();
  dlg.querySelectorAll('[data-mostrar]').forEach((b) => {
    b.onclick = async () => {
      try {
        await mostrarItem(b.dataset.mostrar);
        idsOcultos.delete(b.dataset.mostrar);
        reconstruirListas();
        if (itensBase[secao].some((i) => idsOcultos.has(i.id))) abrirOcultos(secao);
        else dlg.close();
      } catch (err) { alert('Não foi possível mostrar o card agora.'); }
    };
  });
}

document.addEventListener('click', (e) => {
  if (!MODO_EDICAO) return;
  const barra = e.target.closest('[data-adm]');
  if (barra) {
    if (barra.dataset.adm === 'novo') abrirEdicaoTexto(null, barra.dataset.secao);
    else abrirOcultos(barra.dataset.secao);
    return;
  }
  const botao = e.target.closest('.btn-editar[data-acao="texto"], .btn-editar[data-acao="apagar"]');
  if (!botao) return;
  if (botao.dataset.acao === 'texto') abrirEdicaoTexto(botao.dataset.id);
  else apagarItem(botao.dataset.id);
}, true);
