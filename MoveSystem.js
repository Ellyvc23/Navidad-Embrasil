'use strict';

const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const sky = ctx.createLinearGradient(0, 0, 0, 500);
sky.addColorStop(0, '#101b39');
sky.addColorStop(1, '#485778');
function rect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), w, h);
}

function polygon(points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.closePath();
  ctx.fill();
}

function circle(x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function giftSack() {
  polygon([[-27,24],[-32,19],[-32,9],[-28,1],[-22,-4],[-24,-9],[-15,-8],[-17,-3],[-11,3],[-8,13],[-11,22]], '#94533d');
  polygon([[-26,20],[-29,15],[-27,6],[-22,1],[-18,2],[-14,9],[-14,19]], '#c78957');
  rect(-23, -4, 8, 3, '#ffdc92');
  rect(-18, -2, 2, 5, '#e8ac63');
}

function reindeer(x, y, t, flight, lead) {
  ctx.save();
  ctx.translate(x, y);
  for (const [hip, phase, color] of [[-12,0,'#724333'],[8,1,'#724333'],[-8,2,'#a76b45'],[12,3,'#a76b45']]) {
    const swing = Math.sin(t * 14 + phase) * 8 * flight;
    polygon([[hip - 2,3],[hip + 3,3],[hip + swing + 2,17],[hip + swing - 2,17]], color);
    rect(hip + swing - 3, 16, 6, 3, '#352b34');
  }
  polygon([[-16,-8],[12,-8],[18,-4],[16,6],[-12,7],[-18,1]], '#b7794e');
  polygon([[12,-5],[24,-12],[22,-4],[15,1]], '#d49969');
  polygon([[-17,4],[-23,-1],[-24,-11],[-17,-15],[-11,-9],[-8,4]], '#ca8a5b');
  rect(-30, -9, 12, 7, '#d3996c');
  rect(-31, -9, 5, 5, lead ? '#ff636f' : '#51313b');
  rect(-23, -12, 3, 3, '#2b2132');
  rect(-16, -7, 3, 13, '#a82c4e');
  rect(-16, 2, 3, 3, '#ffd580');
  polygon([[-18,-14],[-22,-23],[-22,-29],[-19,-29],[-19,-24],[-16,-20],[-13,-23],[-13,-27],[-10,-27],[-10,-22],[-16,-14]], '#ecc58f');
  ctx.restore();
}

function sleigh(x, y, t, flight, comNoel = true, acenoPassageiras) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.beginPath();
  ctx.moveTo(-165, -4);
  ctx.lineTo(-26, -9);
  ctx.strokeStyle = '#f0bf79';
  ctx.lineWidth = 2;
  ctx.stroke();
  for (let i = 0; i < 3; i++) {
    reindeer(-64 - i * 49, -3 + Math.sin(t * 9 + i) * 3 * flight, t + i * .11, flight, i === 2);
  }
  ctx.save();
  if (acenoPassageiras !== undefined) {
    ctx.save();
    ctx.translate(17, -6);
    ctx.scale(.65, .65);
    pessoaEscritorio(ana, 0, 0, true, { aceno: acenoPassageiras });
    pessoaEscritorio(roseli, -60, 2, true, { aceno: -acenoPassageiras });
    ctx.restore();
  }
  ctx.translate(-6, -23);
  ctx.scale(-.74, .74);
  if (comNoel) santa(0, 0, 0);
  ctx.restore();
  polygon([[-38,-14],[-27,-9],[22,-9],[26,-29],[36,-29],[32,3],[23,10],[-22,10],[-32,3]], '#8d294a');
  polygon([[-34,-13],[-24,-7],[25,-7],[29,-26],[34,-26],[29,-2],[-26,1]], '#ec5763');
  rect(-24, 4, 51, 3, '#ffd27d');
  rect(-19, 9, 4, 9, '#bd8054');
  rect(16, 9, 4, 9, '#bd8054');
  polygon([[-41,9],[-37,9],[-31,16],[31,16],[31,19],[-33,19],[-39,15]], '#ffd27d');
  ctx.restore();
}

function rooftop(t, drawAction) {
  nightSky();
  for (let i = 0; i < 56; i++) {
    const x = random(i + 350) * 800;
    const y = random(i + 410) * 290;
    if (Math.hypot(x - 674, y - 74) < 51) continue;
    const size = random(i + 470) > .9 ? 2 : 1;
    rect(x, y, size, size, '#ffecd0b0');
  }
  snow(t, 355);

  ctx.save();
  ctx.translate(-100, 136);
  ctx.scale(1.25, 1.25);
  rect(105, 240, 586, 80, '#462736');
  chimneyTop();
  roof();
  drawAction();
  ctx.restore();
}

function chimneyTop() {
  rect(376, 163, 48, 54, '#795463');
  rect(383, 165, 34, 52, '#302e3e');
  for (let y = 174; y < 209; y += 11) {
    rect(376, y, 7, 1, '#b07b78');
    rect(417, y, 7, 1, '#b07b78');
  }
  rect(370, 155, 60, 11, '#c5d6e0');
  rect(370, 152, 60, 4, '#f5f2ec');
  rect(383, 152, 34, 4, '#27263a');
}

function nightSky() {
  rect(0, 0, 800, 500, sky);
  circle(674, 74, 47, '#e5ceb32b');
  circle(674, 74, 34, '#ffe5ae');
  circle(686, 81, 8, '#e9cda2');
}

function roof() {
  polygon([[98,233],[123,209],[660,209],[700,233],[693,244],[101,244]], '#462736');
  polygon([[98,233],[123,209],[660,209],[700,233],[675,232],[653,218],[128,218],[111,233]], '#dce8ed');
  rect(105, 233, 586, 8, '#72434c');
  for (let i = 0; i < 32; i++) {
    const x = 118 + i * 18;
    if (x >= 374 && x <= 425) continue;
    const color = ['#ffd18d', '#f88b89', '#8ce0b8'][i % 3];
    rect(x, 240, 3, 4, color);
  }

  rect(510, 173, 133, 36, '#402a3b');
  rect(514, 176, 125, 29, '#814650');
  rect(518, 179, 117, 23, '#5f3447');
  label('EMBRASIL', 576, 196, 16, '#ffe2ab');
}

function snow(t, height) {
  for (const [x, y, speed] of flakes) {
    rect((x + 800 - (t * speed / 3) % 800) % 800, (y + t * speed) % height, 2, 2, '#e0e9f0a0');
  }
}

function santa(x, y, t, direcao = 1) {
  const stride = Math.sin(t * 17) * 4;
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(direcao, 1);
  giftSack();
  rect(-7, 20, 8, 12 + Math.round(stride), '#832b43');
  rect(3, 20, 8, 12 - Math.round(stride), '#a33043');
  rect(-8, 30 + stride, 12, 5, '#141f31');
  rect(3, 30 - stride, 12, 5, '#141f31');
  rect(-9, 0, 23, 23, '#c8394f');
  rect(-6, 1, 17, 18, '#e34e58');
  rect(-9, 16, 23, 4, '#22263a');
  rect(2, 16, 6, 4, '#ffd37d');
  rect(-9, 21, 23, 3, '#fff0dc');
  rect(10, 6, 8, 7, '#ba3049');
  rect(16, 7, 4, 6, '#fff0dc');
  rect(20, 8, 4, 5, '#382b3c');
  rect(-5, -13, 20, 14, '#f5b591');
  rect(9, -8, 3, 3, '#202942');
  rect(14, -5, 4, 3, '#f7a284');
  rect(-5, -4, 11, 9, '#fff4e3');
  rect(1, -1, 14, 8, '#fff4e3');
  rect(3, 6, 8, 3, '#e0d4d2');
  polygon([[-11,-14],[-6,-24],[4,-27],[13,-23],[15,-12]], '#d73850');
  rect(-8, -17, 25, 5, '#fff4e3');
  rect(-14, -19, 6, 6, '#fff4e3');
  ctx.restore();
}


const random = i => (Math.sin(i * 127.1 + 13) * 43758.54 % 1 + 1) % 1;
const flakes = Array.from({length: 95}, (_, i) => [random(i) * 800, random(i + 100) * 265, 8 + random(i + 200) * 19]);
const ease = x => {
  const p = Math.max(0, Math.min(1, x));
  return p * p * (3 - 2 * p);
};

function label(text, x, y, size, color, align = 'center') {
  ctx.fillStyle = color;
  ctx.font = 'bold ' + size + 'px system-ui';
  ctx.textAlign = align;
  ctx.fillText(text, x, y);
}

const cena = document.querySelector('.cena');
const menu = document.querySelector('.menu');
const opcoes = [...menu.querySelectorAll('button')];
const voltar = document.querySelector('.voltar');
const interacao = document.querySelector('.interacao');
const acao = document.querySelector('.acao');
const ajuda = document.querySelector('.ajuda');
const automatico = document.querySelector('.automatico');
const estado = document.querySelector('.estado');
const dialogo = document.querySelector('.dialogo');
const movimentoReduzido = matchMedia('(prefers-reduced-motion: reduce)');

const duracaoVoo = 4.45;
const alturaTelhado = 209;
const pousoX = 280;
const saidaX = 335;
const chamineX = 400;
const entradaEscritorioX = 500;
const duracaoDescida = .85;
const duracaoRevelacao = .65;
const teclas = new Set();
let fase = 'menu';
let modo;
let tempo = 0;
let anterior;
let opcao = 0;
let noelX = saidaX;
let altura = 0;
let velocidadeVertical = 0;
let direcao = 1;
let passada = 0;
let botaoChamine = false;
let botaoPresente = false;
let presentesEntregues = 0;
let controleAnterior = {};


const fimSubida = 11.6;
const falasEncontro = [
  [1.1, 'Papai Noel', 'Ana e Roseli, querem vir comigo?'],
  [3.35, 'Ana', 'Quero sim!'],
  [5.5, 'Roseli', 'Eu também! Vamos!'],
];

function progressoEncontro(inicio, fim) {
  return movimentoReduzido.matches ? Number(tempo >= fim) : ease((tempo - inicio) / (fim - inicio));
}

function posicoesEncontro() {
  const aproximacao = progressoEncontro(7.5, 8.35);
  const caminhada = progressoEncontro(8.35, 10.3);
  const subida = progressoEncontro(10.3, 11.4);
  const noelInicio = noelX + (656 - noelX) * aproximacao;
  const anaInicio = ana.x + (688 - ana.x) * aproximacao;
  const roseliInicio = roseli.x + (721 - roseli.x) * aproximacao;
  return {
    noelX: noelInicio + (484 - noelInicio) * caminhada,
    anaX: anaInicio + (516 - anaInicio) * caminhada,
    anaY: ana.y + (428 - ana.y) * aproximacao - subida * 108,
    roseliX: roseliInicio + (548 - roseliInicio) * caminhada - subida * 42,
    roseliY: roseli.y + (428 - roseli.y) * aproximacao - subida * 99,
    noelY: 404 - subida * 108,
    juntos: tempo >= 8.35,
    surpresa: tempo < 1.1,
    passo: !movimentoReduzido.matches && tempo >= 8.35 && tempo < 10.3 ? tempo : 0,
  };
}

function mostrarFala() {
  const fala = tempo >= 7.5 ? undefined : falasEncontro.findLast(([inicio]) => tempo >= inicio);
  const texto = fala ? fala[1] + ' — ' + fala[2] : '';
  if (dialogo.textContent !== texto) dialogo.textContent = texto;
  dialogo.hidden = !texto;
}


const duracaoFinal = 7;
let anaTelhadoX = 469;
let passoAna = 0;
let sentidoAna = -1;
let roseliTelhadoX = 503;
let passoRoseli = 0;
let sentidoRoseli = -1;
let botaoEmbarque = false;

function seguirNoel(dt) {
  const distancia = noelX - anaTelhadoX;
  const passo = Math.min(108 * dt, Math.max(0, Math.abs(distancia) - 34));
  if (passo > .001) {
    sentidoAna = Math.sign(distancia);
    anaTelhadoX += sentidoAna * passo;
    passoAna += dt;
  } else {
    passoAna = 0;
  }
  const distanciaRoseli = anaTelhadoX - roseliTelhadoX;
  const passoSeguindo = Math.min(104 * dt, Math.max(0, Math.abs(distanciaRoseli) - 34));
  if (passoSeguindo > .001) {
    sentidoRoseli = Math.sign(distanciaRoseli);
    roseliTelhadoX += sentidoRoseli * passoSeguindo;
    passoRoseli += dt;
  } else {
    passoRoseli = 0;
  }
}

function desenharDespedida(t) {
  const reduzido = movimentoReduzido.matches;
  const aceno = Math.sin(tempo * 11);
  if (!reduzido && tempo < .65) {
    const embarque = ease(tempo / .65);
    sleigh(pousoX, alturaTelhado - 19, t, 0, false);
    const anaX = anaTelhadoX + (pousoX + 17 - anaTelhadoX) * embarque;
    const anaY = alturaTelhado - 11 - Math.sin(embarque * Math.PI / 2) * 15;
    const roseliX = roseliTelhadoX + (pousoX - 22 - roseliTelhadoX) * embarque;
    pessoaEscritorio(roseli, roseliX, anaY, false, { sentido: -1, passo: tempo });
    pessoaEscritorio(ana, anaX, anaY, false, { sentido: -1, passo: tempo });
    santa(noelX + (pousoX - noelX) * embarque, alturaTelhado - 35 - Math.sin(embarque * Math.PI) * 28, 0, -1);
    return;
  }
  if (!reduzido && tempo < 3.05) {
    const voo = (tempo - .65) / 2.4;
    sleigh(pousoX - 390 * voo, alturaTelhado - 19 - 239 * ease(voo), t, 1, true, aceno);
    return;
  }

  const progresso = reduzido ? 1 : Math.min(1, (tempo - 3.05) / 3.75);
  const x = -225 + 1050 * progresso;
  const limite = x - 30;
  ctx.save();
  ctx.beginPath();
  ctx.rect(75, -58, Math.max(0, limite - 75), 115);
  ctx.clip();
  const brilho = ctx.createLinearGradient(0, -32, 0, 37);
  brilho.addColorStop(0, '#fff5cf');
  brilho.addColorStop(1, '#ffc476');
  label('Feliz Natal', 400, 28, 62, '#664b61');
  label('Feliz Natal', 400, 24, 62, brilho);
  for (let i = 0; i < 42; i++) {
    const estrelaX = 214 + random(i + 710) * 372;
    const estrelaY = -44 + random(i + 761) * 90;
    const tamanho = random(i + 821) > .76 ? 5 : 2;
    rect(estrelaX, estrelaY, tamanho, 2, i % 2 ? '#ffc476' : '#fff1be');
    if (tamanho > 2) rect(estrelaX + 2, estrelaY - 2, 1, 6, '#fff1be');
  }
  ctx.restore();
  if (!reduzido && progresso < 1) {
    ctx.save();
    ctx.translate(x, -22 + Math.sin(progresso * Math.PI) * 8);
    ctx.scale(-.76, .76);
    sleigh(0, 0, t, 1, true, aceno);
    ctx.restore();
  }
}

function selecionar(indice, focar = true) {
  opcao = (indice + opcoes.length) % opcoes.length;
  opcoes.forEach((botao, i) => botao.classList.toggle('selecionado', i === opcao));
  if (focar) opcoes[opcao].focus();
}

function atualizarInterface() {
  const noMenu = fase === 'menu';
  const manual = modo === 'manual';
  const noTreno = fase === 'pousado';
  const noEscritorio = fase === 'escritorio';
  if (fase !== 'encontro') { dialogo.hidden = true; dialogo.textContent = ''; }
  const mostrarAcao = manual && (noTreno || botaoChamine || botaoPresente || botaoEmbarque);
  menu.hidden = !noMenu;
  voltar.hidden = noMenu;
  interacao.hidden = !mostrarAcao;
  ajuda.hidden = !manual || (fase !== 'telhado' && fase !== 'escritorio' && fase !== 'retorno');
  automatico.hidden = modo !== 'auto' || fase === 'descendo';
  canvas.setAttribute('aria-label', (fase === 'escritorio' || fase === 'encontro')
    ? 'Escritório da Embrasil. Lucas, Roner, Ellyson, Gui e Eduardo Cooper trabalham nos computadores. Eduardo Colares está ao lado da equipe de TI. Ana e Roseli, do Financeiro, aguardam no canto. Há uma mesa para seis presentes.'
    : 'O telhado nevado da Embrasil, com Papai Noel, seu trenó e três renas.');

  interacao.classList.toggle('chamine', botaoChamine);
  interacao.classList.toggle('presente', noEscritorio);
  interacao.style.setProperty('--posicao', (noTreno || botaoEmbarque) ? '31.25%' : noEscritorio ? '84%' : '50%');
  acao.textContent = botaoEmbarque ? 'Entrar no trenó' : noTreno ? 'Descer do trenó' : noEscritorio ? `Deixar presente (${presentesEntregues}/${totalPresentes})` : 'Descer pela chaminé';
  if (!mostrarAcao && document.activeElement === acao) cena.focus();
}

function mudarFase(novaFase) {
  fase = novaFase;
  tempo = 0;
  botaoChamine = false;
  botaoEmbarque = false;
  botaoPresente = false;
  atualizarInterface();
  if (fase === 'pousado' && modo === 'manual') {
    estado.textContent = 'O trenó pousou. Desça do trenó para andar no telhado.';
    acao.focus();
  } else if (fase === 'telhado' && modo === 'manual') {
    estado.textContent = 'Use as setas para andar e a seta para cima para pular.';
    cena.focus();
  }
}

function iniciar(novoModo) {
  modo = novoModo;
  presentesEntregues = 0;
  noelX = saidaX;
  altura = 0;
  velocidadeVertical = 0;
  direcao = 1;
  passada = 0;
  estado.textContent = '';
  mudarFase('voo');
  cena.focus();
}

function abrirMenu() {
  modo = undefined;
  estado.textContent = '';
  teclas.clear();
  mudarFase('menu');
  selecionar(opcao);
}

function interagir() {
  if (fase === 'pousado') {
    mudarFase('saindo');
    cena.focus();
  } else if (fase === 'telhado' && (botaoChamine || modo === 'auto')) {
    estado.textContent = 'Papai Noel está descendo pela chaminé.';
    mudarFase('descendo');
    cena.focus();
  } else if (fase === 'retorno' && (botaoEmbarque || modo === 'auto')) {
    estado.textContent = 'Papai Noel, Ana e Roseli embarcaram. As duas acenam de dentro do trenó.';
    mudarFase('despedida');
    cena.focus();
  } else if (botaoPresente) {
    entregarPresente();
  }
}

function entregarPresente() {
  if (presentesEntregues >= totalPresentes) return;
  presentesEntregues++;
  if (presentesEntregues === totalPresentes) {
    estado.textContent = 'Ana e Roseli viram o Papai Noel.';
    mudarFase('encontro');
    cena.focus();
    return;
  }
  estado.textContent = `${presentesEntregues} de ${totalPresentes} presentes deixados na mesa.`;
  atualizarInterface();
}

function lerControle() {
  const controle = Array.from(navigator.getGamepads?.() ?? []).find(gamepad => gamepad?.connected);
  const pressionado = indice => Boolean(controle?.buttons[indice]?.pressed);
  const eixoX = controle?.axes[0] ?? 0;
  const eixoY = controle?.axes[1] ?? 0;
  const atual = {
    esquerda: pressionado(14) || eixoX < -.4,
    direita: pressionado(15) || eixoX > .4,
    cima: pressionado(12) || eixoY < -.55,
    baixo: pressionado(13) || eixoY > .55,
    confirmar: pressionado(0),
    interagir: pressionado(2),
    voltar: pressionado(9),
  };
  const novo = comando => atual[comando] && !controleAnterior[comando];

  if (fase === 'menu') {
    if (novo('cima') || novo('esquerda')) selecionar(opcao - 1);
    if (novo('baixo') || novo('direita')) selecionar(opcao + 1);
    if (novo('confirmar')) iniciar(opcoes[opcao].dataset.mode);
  } else if (novo('voltar')) {
    abrirMenu();
  } else if (modo === 'manual') {
    if (novo('confirmar') && (fase === 'pousado' || botaoChamine || botaoPresente || botaoEmbarque)) interagir();
    else if (novo('confirmar') || novo('cima')) pular();
    if (novo('interagir')) interagir();
  }
  controleAnterior = atual;
  return Number(atual.direita) - Number(atual.esquerda);
}

function pular() {
  if ((fase === 'telhado' || fase === 'escritorio' || fase === 'retorno') && altura === 0) velocidadeVertical = 270;
}

function andar(dt, movimento) {
  if (movimento) {
    direcao = Math.sign(movimento);
    const noEscritorio = fase === 'escritorio';
    const limiteEsquerdo = noEscritorio ? 62 : 130;
    const limiteDireito = noEscritorio ? 746 : 651;
    const destino = Math.max(limiteEsquerdo, Math.min(limiteDireito, noelX + movimento * 115 * dt));
    passada = destino === noelX ? 0 : passada + dt;
    noelX = destino;
  } else {
    passada = 0;
  }
  if (altura > 0 || velocidadeVertical > 0) {
    altura = Math.max(0, altura + velocidadeVertical * dt);
    velocidadeVertical = altura > 0 ? velocidadeVertical - 760 * dt : 0;
  }
}

function atualizar(dt, movimentoControle) {
  tempo += dt;
  if (fase === 'voo' && (tempo >= duracaoVoo || movimentoReduzido.matches)) mudarFase('pousado');
  else if (fase === 'pousado' && modo === 'auto' && tempo >= 1) interagir();
  else if (fase === 'saindo' && (tempo >= .55 || movimentoReduzido.matches)) mudarFase('telhado');

  if (fase === 'descendo' && (tempo >= duracaoDescida || movimentoReduzido.matches)) {
    noelX = entradaEscritorioX;
    altura = 0;
    velocidadeVertical = 0;
    passada = 0;
    direcao = 1;
    mudarFase('escritorio');
    estado.textContent = 'Papai Noel chegou ao escritório. Deixe os seis presentes na mesa à direita.';
  }

  if (fase === 'encontro') {
    mostrarFala();
    if (tempo >= fimSubida) {
      noelX = 435;
      anaTelhadoX = 469;
      roseliTelhadoX = 503;
      passoRoseli = 0;
      sentidoRoseli = -1;
      passoAna = 0;
      sentidoAna = -1;
      direcao = -1;
      altura = 0;
      velocidadeVertical = 0;
      passada = 0;
      mudarFase('retorno');
      estado.textContent = 'Papai Noel, Ana e Roseli chegaram ao telhado. Leve o Noel até o trenó.';
    }
    return;
  }
  if (fase === 'despedida') {
    if (tempo >= duracaoFinal && tempo - dt < duracaoFinal) estado.textContent = 'Feliz Natal!';
    if (modo === 'auto' && tempo >= duracaoFinal + 3) iniciar('auto');
    return;
  }
  if (fase === 'retorno') {
    if (tempo < duracaoRevelacao && !movimentoReduzido.matches) return;
    const teclado = Number(teclas.has('ArrowRight')) - Number(teclas.has('ArrowLeft'));
    const rumo = modo === 'auto' ? -1 : teclado || movimentoControle;
    andar(dt, rumo);
    seguirNoel(dt);
    const perto = Math.abs(noelX - pousoX) <= 42 && altura <= 15;
    if (modo === 'auto' && perto) interagir();
    else if (perto !== botaoEmbarque) {
      botaoEmbarque = perto;
      estado.textContent = perto ? 'Entrar no trenó. Pressione Enter ou B.' : '';
      atualizarInterface();
    }
    return;
  }
  if (fase !== 'telhado' && fase !== 'escritorio') return;
  if (modo === 'auto') {
    if (fase === 'telhado') {
      if (tempo >= .15 && noelX < 360 && altura === 0) pular();
      andar(dt, noelX < chamineX - 4 ? 1 : 0);
      if (tempo >= 1.3 && altura === 0) interagir();
    } else {
      andar(dt, tempo > 1 && noelX < mesaPresenteX - 25 ? 1 : 0);
      if (noelX >= mesaPresenteX - 25 && tempo >= 2.5 + presentesEntregues * .55) entregarPresente();

    }
    return;
  }

  if (fase === 'escritorio' && tempo < duracaoRevelacao && !movimentoReduzido.matches) return;
  const movimentoTeclado = Number(teclas.has('ArrowRight')) - Number(teclas.has('ArrowLeft'));
  andar(dt, movimentoTeclado || movimentoControle);
  if (fase === 'escritorio') {
    const pertoDaMesa = presentesEntregues < totalPresentes && Math.abs(noelX - mesaPresenteX) <= 37 && altura <= 15;
    if (pertoDaMesa !== botaoPresente) {
      botaoPresente = pertoDaMesa;
      estado.textContent = pertoDaMesa ? 'Deixar presente. Pressione Enter ou B.' : '';
      atualizarInterface();
    }
    return;
  }

  const perto = Math.abs(noelX - chamineX) <= 30;
  if (perto !== botaoChamine) {
    botaoChamine = perto;
    estado.textContent = perto ? 'Descer pela chaminé. Pressione Enter ou B.' : '';
    atualizarInterface();
  }
}

function escurecerTela(opacidade) {
  ctx.save();
  ctx.globalAlpha = opacidade;
  rect(0, 0, canvas.width, canvas.height, '#000');
  ctx.restore();
}

function desenhar(t) {
  if (fase === 'encontro') {
    desenharEscritorio(t, noelX, 0, 0, 1, presentesEntregues, posicoesEncontro());
    if (tempo >= 10.8) escurecerTela(movimentoReduzido.matches ? 1 : ease((tempo - 10.8) / .65));
    return;
  }
  if (fase === 'escritorio') {
    desenharEscritorio(t, noelX, altura, passada, direcao, presentesEntregues);
    if (!movimentoReduzido.matches && tempo < duracaoRevelacao) {
      escurecerTela(1 - ease(tempo / duracaoRevelacao));
    }
    return;
  }
  rooftop(t, () => {
    if (fase === 'menu') {
      sleigh(681, 107 + (movimentoReduzido.matches ? 0 : Math.sin(t * 2) * 5), t, movimentoReduzido.matches ? 0 : .45);
      return;
    }
    if (fase === 'retorno') {
      sleigh(pousoX, alturaTelhado - 19, t, 0, false);
      santa(noelX, alturaTelhado - 35 - altura, passada, direcao);
      pessoaEscritorio(ana, anaTelhadoX, alturaTelhado - 11, false, { sentido: sentidoAna, passo: passoAna });
      pessoaEscritorio(roseli, roseliTelhadoX, alturaTelhado - 11, false, { sentido: sentidoRoseli, passo: passoRoseli });

      return;
    }
    if (fase === 'despedida') {
      desenharDespedida(t);
      return;
    }
    const voo = fase === 'voo';
    const progresso = voo ? ease(tempo / duracaoVoo) : 1;
    const x = 1020 + (pousoX - 1020) * progresso;
    const y = 25 + (alturaTelhado - 19 - 25) * progresso ** 2;
    const galope = voo ? 1 - ease((tempo - 3.8) / .65) : 0;
    sleigh(x, y, t, galope, voo || fase === 'pousado');
    if (fase === 'saindo') {
      const passo = ease(tempo / .55);
      santa(pousoX + (saidaX - pousoX) * passo, alturaTelhado - 35 - Math.sin(passo * Math.PI) * 26, 0);
    } else if (fase === 'descendo') {
      const salto = ease(tempo / .38);
      const descida = ease((tempo - .38) / .38);
      const xNoel = noelX + (chamineX - noelX) * salto;
      const yNoel = (alturaTelhado - altura) * (1 - salto) + 152 * salto - 35 + 50 * descida;
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, 800, descida > 0 ? 152 : 300);
      ctx.clip();
      santa(xNoel, yNoel, 0, direcao);
      ctx.restore();
    } else if (fase === 'telhado') {
      santa(noelX, alturaTelhado - 35 - altura, passada, direcao);
    }
  });
  if (fase === 'descendo') escurecerTela(ease((tempo - .32) / .4));
  if (fase === 'retorno' && !movimentoReduzido.matches && tempo < duracaoRevelacao) {
    escurecerTela(1 - ease(tempo / duracaoRevelacao));
  }
}

for (const [indice, botao] of opcoes.entries()) {
  botao.addEventListener('focus', () => selecionar(indice, false));
  botao.addEventListener('click', () => iniciar(botao.dataset.mode));
}
voltar.addEventListener('click', abrirMenu);
acao.addEventListener('click', interagir);

window.addEventListener('keydown', evento => {
  const { key } = evento;
  if (key === 'Escape' && fase !== 'menu') abrirMenu();
  if (key.startsWith('Arrow')) evento.preventDefault();
  if (fase === 'menu') {
    if (key === 'ArrowUp' || key === 'ArrowLeft') selecionar(opcao - 1);
    if (key === 'ArrowDown' || key === 'ArrowRight') selecionar(opcao + 1);
    return;
  }
  if (modo !== 'manual') return;
  teclas.add(key);
  if (evento.repeat) return;
  if (key === 'ArrowUp') pular();
  if (key === 'Enter' && evento.target !== acao && evento.target !== voltar) interagir();
});
window.addEventListener('keyup', evento => teclas.delete(evento.key));
window.addEventListener('blur', () => teclas.clear());

function quadro(agora) {
  const dt = anterior === undefined ? 0 : Math.min((agora - anterior) / 1000, .05);
  anterior = agora;
  atualizar(dt, lerControle());
  desenhar(movimentoReduzido.matches ? 0 : agora / 1000);
  requestAnimationFrame(quadro);
}

selecionar(0, false);
requestAnimationFrame(quadro);

