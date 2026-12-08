'use strict';

const equipeTI = [
  { nome: 'Lucas', x: 83, y: 222, pele: '#a66c50', cabelo: 'tranças', roupa: '#000000' },
  { nome: 'Roner', x: 189, y: 222, pele: '#e4ac8d', cabelo: 'curto', roupa: '#000000', terno: true },
  { nome: 'Ellyson', x: 295, y: 222, pele: '#e4ac8d', cabelo: 'cacheado', roupa: '#407c69' },
  { nome: 'Gui', x: 129, y: 331, pele: '#cb9474', cabelo: 'curto', roupa: '#94702e' },
  { nome: 'Eduardo Cooper', x: 242, y: 331, pele: '#e4ac8d', cabelo: 'careca', roupa: '#a24e55', alto: true },
];

const ana = {
  nome: 'Ana Tizatto', x: 707, y: 349, pele: '#e5b397', cabelo: 'liso', corCabelo: '#35282b', roupa: '#37444d', oculos: 'fino',
};
const roseli = {
  nome: 'Roseli', x: 621, y: 349, pele: '#e9b394', cabelo: 'ondulado',
  corCabelo: '#29252d', roupa: '#e8edf1', calca: '#cf594f',
  oculos: 'arredondado', cracha: true, sorriso: true,
};

const eduardoColares = {
  nome: 'Eduardo Colares', x: 385, y: 264, pele: '#d9a488',
  cabelo: 'curto', corCabelo: '#191b25', roupa: '#e9eef3', social: true,
};

function pessoaEscritorio(pessoa, x, y, sentado, { sentido = 1, passo = 0, aceno } = {}) {
  const { pele, cabelo, roupa, alto, terno, oculos, social, cracha, sorriso, calca = '#303853', corCabelo = '#382931' } = pessoa;
  const liso = cabelo === 'liso';
  const ondulado = cabelo === 'ondulado';
  const cabeca = alto ? -58 : liso ? -45 : ondulado ? -50 : -47;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sentido, 1);

  if (sentado) {
    rect(-19, -34, 36, 32, '#182739');
    rect(-20, -31, 4, 29, '#547181');
  } else {
    rect(-11, -11, 22, 19, calca);
    const passada = Math.sin(passo * 17) * 4;
    rect(-14 + passada, 6, 13, 5, '#192135');
    rect(3 - passada, 6, 13, 5, '#192135');
  }

  if (liso) rect(-12, cabeca + 22, 25, 23, roupa);
  else if (ondulado) {
    rect(-16, cabeca + 22, 33, 24, roupa);
    rect(-11, -5, 22, 3, '#90473d');
  } else rect(-15, cabeca + 22, 30, 25, roupa);
  rect(-17, -17, 7, 10, pele);
  if (aceno === undefined) {
    rect(11, -17, 7, 10, pele);
  } else {
    const maoX = 25 + aceno * 5;
    polygon([[10,-21],[15,-24],[maoX,-35],[maoX - 4,-40],[11,-29]], roupa);
    rect(maoX - 5, -42, 7, 7, pele);
  }
  if (terno) {
    polygon([[-7,-25],[8,-25],[0,-8]], '#f6e9d9');
    polygon([[0,-23],[3,-19],[0,-11],[-2,-19]], '#bd495c');
  }
  if (liso) {
    polygon([[-7,cabeca - 4],[8,cabeca - 3],[13,cabeca + 4],[13,-13],
      [8,-17],[-13,-9],[-14,cabeca + 3]], corCabelo);
    rect(-12, cabeca + 9, 2, 23, '#69504a');
  }
  if (ondulado) {
    polygon([[-9,cabeca - 6],[9,cabeca - 6],[16,cabeca + 1],[18,cabeca + 17],
      [14,cabeca + 26],[-14,cabeca + 28],[-18,cabeca + 19],[-17,cabeca + 3]], corCabelo);
    for (const [dx, dy] of [[-15,15],[-14,22],[-10,27],[15,12],[16,19],[12,25]]) {
      circle(dx, cabeca + dy, 4, corCabelo);
      rect(dx - 1, cabeca + dy - 2, 2, 3, '#594448');
    }
  }
  if (cabelo === 'tranças') rect(-13, cabeca, 26, 23, '#35252c');

  if (liso) {
    polygon([[-8,cabeca + 3],[9,cabeca + 1],[11,cabeca + 13],[7,cabeca + 21],
      [-3,cabeca + 21],[-8,cabeca + 17]], pele);
    polygon([[-13,cabeca + 11],[-12,cabeca - 1],[-5,cabeca - 4],[8,cabeca - 2],
      [11,cabeca + 1],[0,cabeca + 3],[-7,cabeca + 7]], corCabelo);
    rect(-9, cabeca + 15, 2, 3, '#f0cf93');
    rect(2, cabeca + 17, 5, 1, '#ac695d');
  } else if (ondulado) {
    polygon([[-10,cabeca + 5],[-5,cabeca + 2],[0,cabeca + 4],[7,cabeca + 1],
      [11,cabeca + 5],[12,cabeca + 15],[8,cabeca + 22],[-6,cabeca + 22],
      [-11,cabeca + 17]], pele);
  } else {
    rect(-10, cabeca + 2, 21, 20, pele);
    rect(-7, cabeca, 15, 4, pele);
  }
  if (cabelo === 'curto') {
    rect(-12, cabeca - 1, 25, 7, corCabelo);
    rect(-12, cabeca + 6, 5, 7, corCabelo);
  }
  if (cabelo === 'tranças') {
    for (let i = 0; i < 4; i++) {
      rect(-11 + i * 6, cabeca - 2, 4, 8, '#231d29');
      rect(-14, cabeca + 5 + i * 5, 5, 4, i % 2 ? '#624535' : '#35252c');
    }
  }
  if (cabelo === 'cacheado') {
    for (const [dx, dy] of [[-10,3],[-5,-2],[2,-3],[8,-1],[12,4]]) {
      circle(dx, cabeca + dy, 5, '#392731');
      rect(dx - 1, cabeca + dy - 2, 3, 2, '#68505a');
    }
  }
  rect(-4, cabeca + 11, 2, 2, '#302634');
  rect(5, cabeca + 11, 2, 2, '#302634');
  if (oculos === 'fino') {
    ctx.strokeStyle = '#6c575d';
    ctx.lineWidth = 1;
    ctx.strokeRect(-8, cabeca + 8, 7, 6);
    ctx.strokeRect(2, cabeca + 8, 7, 6);
    rect(-1, cabeca + 10, 3, 1, '#423343');
  }
  if (oculos === 'arredondado') {
    ctx.strokeStyle = '#41292f';
    ctx.lineWidth = 1.7;
    for (const lente of [-10, 2]) {
      ctx.beginPath();
      ctx.roundRect(lente, cabeca + 7, 10, 8, 3);
      ctx.stroke();
    }
    rect(-1, cabeca + 9, 4, 1, '#41292f');
  }
  if (cracha) {
    polygon([[-6,-25],[-3,-25],[1,-12],[5,-25],[7,-25],[2,-10],[-1,-10]], '#403439');
    rect(-1, -11, 4, 6, '#e3c383');
  }
  if (sorriso) {
    rect(-3, cabeca + 16, 10, 4, '#965847');
    rect(-2, cabeca + 16, 8, 2, '#fff0dc');
  }
  if (social) {
    polygon([[-7,-25],[0,-21],[-4,-17]], '#a3b2c2');
    polygon([[7,-25],[0,-21],[4,-17]], '#a3b2c2');
    rect(0, -20, 1, 15, '#a3b2c2');
  }
  ctx.restore();
}

function estacaoTI(pessoa, t, indice) {
  const { x, y, nome } = pessoa;
  rect(x - 51, y - 30, 102, 76, '#172b39');
  rect(x - 49, y - 29, 98, 47, '#284350');
  pessoaEscritorio(pessoa, x - 21, y, true);
  rect(x - 47, y - 3, 94, 15, '#d19a71');
  rect(x - 47, y + 6, 94, 10, '#925e53');
  rect(x + 4, y - 33, 37, 25, '#111f31');
  rect(x + 7, y - 30, 31, 19, '#286578');
  rect(x + 10, y - 27, 18, 2, '#a4e3d5');
  rect(x + 10, y - 22, 23, 2, '#59aeb1');
  rect(x + 10, y - 17, 13, 2, '#79c0ad');
  if (Math.floor(t * 3 + indice) % 2 === 0) rect(x + 24, y - 17, 3, 2, '#d8e69b');
  rect(x + 20, y - 8, 5, 5, '#131f30');
  rect(x + 11, y - 2, 23, 3, '#e6c8a0');
  label(nome, x, y + 33, 13, '#fcdfb5');
}

function arvoreEscritorio(x, y) {
  rect(x - 12, y - 3, 24, 13, '#ab6555');
  for (let i = 0; i < 3; i++) {
    const largura = 13 + i * 7;
    polygon([[x, y - 66 + i * 15], [x - largura, y - 34 + i * 15], [x + largura, y - 34 + i * 15]], i % 2 ? '#387963' : '#2a6153');
  }
  rect(x - 2, y - 71, 4, 12, '#ffda93');
  rect(x - 6, y - 67, 12, 4, '#ffda93');
  for (const [dx, dy, cor] of [[-4,-45,'#f59793'],[10,-34,'#f5cd86'],[-13,-21,'#f5cd86'],[5,-15,'#94d7be'],[15,-9,'#f59793']]) {
    rect(x + dx, y + dy, 4, 4, cor);
  }
}


const mesaPresenteX = 675;
const totalPresentes = 6;
const coresPresentes = ['#b73a53', '#297964', '#526bb1', '#9c416e', '#3c908f', '#b66936'];

function mesaDoPresente(quantidade) {
  const x = mesaPresenteX;
  rect(x - 49, 407, 8, 35, '#51383b');
  rect(x + 42, 407, 8, 35, '#51383b');
  polygon([[x - 44,394],[x + 44,394],[x + 54,405],[x - 54,405]], '#c08865');
  rect(x - 54, 405, 108, 9, '#865445');
  rect(x - 21, 399, 42, 6, '#862f4c');
  rect(x - 19, 405, 38, 10, '#862f4c');
  rect(x - 19, 413, 38, 2, '#e3ae7d');
  for (let i = 0; i < quantidade; i++) {
    const cx = x - 37 + i * 15;
    const y = 383 - (i % 2) * 5;
    rect(cx - 6, y + 3, 12, 14, coresPresentes[i]);
    rect(cx - 7, y, 14, 4, coresPresentes[i]);
    rect(cx - 1, y, 3, 17, '#ffda92');
    rect(cx - 4, y - 3, 3, 3, '#ffda92');
    rect(cx + 2, y - 3, 3, 3, '#ffda92');
  }
}

function arquivoDaChamine() {
  ctx.save();
  ctx.translate(-31, 0);
  rect(465, 408, 60, 36, '#513d43');
  polygon([[465,408],[473,400],[518,400],[525,408]], '#a0705d');
  rect(470, 412, 50, 11, '#76534c');
  rect(470, 426, 50, 12, '#76534c');
  rect(490, 415, 10, 3, '#c2a486');
  rect(490, 429, 10, 3, '#c2a486');
  rect(475, 393, 16, 7, '#c3a77e');
  rect(476, 392, 17, 2, '#e0c49a');
  ctx.restore();
}

function maosDadas(x, y) {
  rect(x - 9, y - 1, 18, 5, '#e5b397');
  rect(x - 4, y - 2, 8, 7, '#f1c8a7');
}

function desenharEscritorio(t, x, altura, passada, direcao, presentesEntregues, encontro) {
  rect(0, 0, 800, 500, '#122333');
  rect(24, 72, 752, 309, '#294653');
  rect(24, 74, 752, 19, '#34535d');
  rect(24, 370, 752, 11, '#1a3442');
  rect(24, 381, 752, 78, '#805b55');
  rect(24, 381, 752, 4, '#bd8a6b');

  for (let y = 397; y < 459; y += 18) {
    rect(24, y, 752, 1, '#a47764');
    for (let x = 50 + (y % 4) * 13; x < 769; x += 96) rect(x, y - 12, 1, 12, '#724e4d');
  }

  rect(32, 110, 314, 28, '#1a3544');
  label('SUPORTE DE TI', 189, 129, 15, '#c6e6dc');
  rect(653, 110, 108, 28, '#1a3544');
  label('FINANCEIRO', 707, 129, 14, '#c6e6dc');

  // Coluna da chaminé que liga o telhado ao escritório.
  rect(476, 72, 51, 301, '#6d4b4b');
  rect(482, 77, 39, 296, '#3c323e');
  for (let y = 94; y < 365; y += 17) {
    rect(476, y, 6, 1, '#a27669');
    rect(521, y, 6, 1, '#a27669');
  }
  rect(472, 369, 59, 9, '#a27669');
  rect(484, 372, 35, 6, '#111c2c');

  // Luzes de Natal penduradas ao longo da parede.
  ctx.beginPath();
  ctx.moveTo(40, 73);
  ctx.quadraticCurveTo(400, 124, 760, 73);
  ctx.strokeStyle = '#142835';
  ctx.lineWidth = 2;
  ctx.stroke();
  const cores = ['#ffd589', '#e87f88', '#8fdcba', '#86cbe7'];
  for (let i = 0; i < 25; i++) {
    const proporcao = i / 24;
    const lx = 40 + 720 * proporcao;
    const ly = 76 + 102 * proporcao * (1 - proporcao);
    circle(lx, ly, 7, cores[i % 4] + '25');
    rect(lx - 2, ly - 2, 5, 5, cores[i % 4]);
  }

  equipeTI.forEach((pessoa, indice) => estacaoTI(pessoa, t, indice));
  pessoaEscritorio(eduardoColares, eduardoColares.x, eduardoColares.y, false);
  label(eduardoColares.nome, eduardoColares.x, 291, 13, '#fcdfb5');
  rect(579, 162, 167, 84, '#193542');
  rect(585, 168, 155, 72, '#203747');
  rect(661, 168, 4, 72, '#52717b');
  circle(707, 192, 12, '#e8d5a8');
  for (let i = 0; i < 16; i++) {
    rect(589 + random(i + 600) * 147, 169 + (random(i + 650) * 65 + t * 5) % 65, 2, 2, '#b6d9e5');
  }
  rect(575, 241, 175, 5, '#63808a');

  rect(586, 322, 162, 33, '#384254');
  rect(581, 351, 171, 13, '#514b63');
  rect(585, 364, 5, 10, '#243747');
  rect(743, 364, 5, 10, '#243747');
  if (!encontro) pessoaEscritorio(roseli, roseli.x, roseli.y, false);
  if (!encontro || encontro.surpresa) label(roseli.nome, roseli.x, 286, 14, '#fcdfb5');
  if (!encontro) pessoaEscritorio(ana, ana.x, ana.y, false);
  if (!encontro || encontro.surpresa) label(ana.nome, ana.x, 286, 14, '#fcdfb5');
  if (encontro?.surpresa) {
    for (const pessoa of [ana, roseli]) {
      rect(pessoa.x - 9, 254, 18, 24, '#182739');
      rect(pessoa.x - 1, 258, 3, 10, '#ffda92');
      rect(pessoa.x - 1, 271, 3, 3, '#ffda92');
    }
  }
  arvoreEscritorio(390, 377);

  mesaDoPresente(presentesEntregues);
  if (encontro) {
    pessoaEscritorio(roseli, encontro.roseliX, encontro.roseliY, false, { passo: encontro.passo });
    pessoaEscritorio(ana, encontro.anaX, encontro.anaY, false, { passo: encontro.passo });
    santa(encontro.noelX, encontro.noelY, encontro.passo, encontro.juntos ? -1 : 1);
    if (encontro.juntos) {
      maosDadas((encontro.noelX + encontro.anaX) / 2, encontro.noelY + 11);
      maosDadas((encontro.anaX + encontro.roseliX) / 2, (encontro.anaY + encontro.roseliY) / 2 - 13);
    }
  } else {
    ctx.save();
    ctx.globalAlpha = .22;
    circle(x, 441, 15, '#171824');
    ctx.restore();
    santa(x, 439 - 35 - altura, passada, direcao);
  }
  arquivoDaChamine();
}
