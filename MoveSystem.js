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

function sleigh(x, y, t, flight) {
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
  ctx.translate(-6, -23);
  ctx.scale(-.74, .74);
  santa(0, 0, 0);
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

function santa(x, y, t) {
  const stride = Math.sin(t * 17) * 4;
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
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

const duracao = 4.45;
const movimentoReduzido = matchMedia('(prefers-reduced-motion: reduce)');
let tempo = movimentoReduzido.matches ? duracao : 0;
let anterior;

function chegada(t) {
  rooftop(t, () => {
    const pouso = ease(t / duracao);
    const voo = 1 - ease((t - 3.8) / .65);
    const x = 1020 - 710 * pouso;
    const y = 25 + 165 * pouso * pouso + Math.sin(t * 7) * 3 * voo;
    sleigh(x, y, t, voo);
  });
}

function quadro(agora) {
  if (anterior !== undefined) {
    tempo = Math.min(duracao, tempo + Math.min((agora - anterior) / 1000, .05));
  }
  anterior = agora;
  chegada(tempo);

  if (tempo < duracao) {
    requestAnimationFrame(quadro);
  }
}

async function alternarTelaCheia() {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else if (document.fullscreenEnabled) {
      await document.documentElement.requestFullscreen();
    }
  } catch {
    const confirmou = controle?.buttons[1]?.pressed || controle?.buttons[2]?.pressed;
    if (confirmou) {
      console.log("teste");
    }
    else {
      alternarTelaCheia();
    }
  }
}

canvas.addEventListener('click', alternarTelaCheia);
canvas.addEventListener('keydown', evento => {
  if (evento.key === 'Enter' && !evento.repeat) alternarTelaCheia();
});

requestAnimationFrame(quadro);

