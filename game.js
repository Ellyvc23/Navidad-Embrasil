'use strict';

const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const greeting = 'FELIZ NATAL EMBRASIL';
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

function santa(x, y, t) {
  const stride = Math.sin(t * 17) * 4;
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  rect(-20, 4, 19, 20, '#986754');
  rect(-16, 1, 12, 22, '#c58d60');
  rect(-12, 3, 9, 4, '#f0bb7a');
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


const team = [
  ['Roner', '#243453', '#f0bb98', '#322432', 'terno', 1],
  ['Ellyson', '#198d83', '#f2bf9e', '#402938', 'cachos', 1],
  ['Eduardo Cooper', '#bf5d63', '#f5c6a6', '#5a3a37', 'careca', 1.27],
  ['Guilherme', '#c78a32', '#efb894', '#342c36', 'curto', .78],
  ['Lucas', '#387fc0', '#ce9874', '#684038', 'trança', 1],
  ['Eduardo Colares', '#463852', '#edb595', '#302632', 'terno', 1]
];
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

function holidayLights(left, right, y, t) {
  const colors = ['#ffd589', '#ff7790', '#85ebae', '#8cceff'];
  const points = Array.from({length: 12}, (_, i) => {
    const progress = i / 11;
    return [left + (right - left) * progress, y + Math.sin(progress * Math.PI) * 10];
  });
  ctx.beginPath();
  points.forEach(([x, wireY], i) => i ? ctx.lineTo(x, wireY) : ctx.moveTo(x, wireY));
  ctx.strokeStyle = '#121f2c';
  ctx.lineWidth = 2;
  ctx.stroke();
  points.forEach(([x, wireY], i) => {
    const lit = Math.sin(t * 3.5 + i * 1.3) > -.32;
    const color = colors[i % colors.length];
    if (lit) circle(x, wireY + 4, 5, color + '38');
    rect(x - 1, wireY, 2, 3, '#63806f');
    rect(x - 2, wireY + 3, 4, 4, lit ? color : '#536576');
  });
}

function holidayDecor(t) {
  holidayLights(155, 368, 250, t);
  holidayLights(432, 528, 250, t);
  holidayLights(546, 648, 252, t);

  circle(315, 273, 13, '#173e35');
  circle(315, 273, 8, '#314254');
  for (let i = 0; i < 8; i++) {
    const angle = i * Math.PI / 4;
    circle(315 + Math.cos(angle) * 11, 273 + Math.sin(angle) * 11, 2, i % 2 ? '#508c62' : '#286747');
  }
  polygon([[315,262],[308,258],[308,265],[315,263],[322,265],[322,258]], '#e76071');
  rect(313, 260, 4, 5, '#ff8692');

  rect(622, 387, 7, 12, '#8b5d47');
  rect(616, 397, 19, 9, '#ad6555');
  for (let i = 0; i < 3; i++) {
    const top = 365 + i * 7;
    const spread = 10 + i * 3;
    polygon([[626, top], [626 - spread, top + 17], [626 + spread, top + 17]], i % 2 ? '#27624e' : '#33795a');
  }
  rect(625, 362, 3, 7, '#ffe394');
  rect(623, 364, 7, 3, '#ffe394');
  for (const [x, y, color] of [[623,377,'#ff8e97'],[630,380,'#ffdc8d'],[618,388,'#ffdc8d'],[633,392,'#8dd9fa']]) {
    rect(x, y, 3, 3, color);
  }
}

function building(t) {
  rect(0, 0, 800, 500, sky);
  circle(674, 74, 47, '#e5ceb32b');
  circle(674, 74, 34, '#ffe5ae');
  circle(686, 81, 8, '#e9cda2');
  polygon([[0,257],[106,159],[228,264],[337,182],[472,260],[594,169],[800,267],[800,500],[0,500]], '#263c55');
  polygon([[0,296],[102,224],[233,301],[370,237],[511,298],[650,221],[800,302],[800,500],[0,500]], '#314954');
  polygon([[0,390],[103,377],[232,417],[471,405],[628,388],[800,407],[800,500],[0,500]], '#8099ad');
  polygon([[0,430],[124,410],[253,459],[509,446],[670,423],[800,439],[800,500],[0,500]], '#b3c7d2');
  polygon([[252,500],[284,446],[638,446],[701,500]], '#839baa');
  for (const [x, y, size] of [[41,375,103],[99,390,65],[709,389,69],[765,404,119]]) {
    rect(x - 3, y - 13, 6, 16, '#594a4b');
    for (let layer = 0; layer < 3; layer++) {
      const top = y - size + layer * size * .23;
      const span = size * (.15 + layer * .055);
      polygon([[x,top],[x-span,top+size*.46],[x+span,top+size*.46]], '#22474a');
      polygon([[x,top],[x-span*.72,top+size*.33],[x-span*.1,top+size*.26],[x+span*.5,top+size*.28]], '#c3d5dd');
    }
  }
  ctx.save();
  ctx.shadowBlur = 15;
  ctx.shadowColor = '#ffbd6c';
  for (const x of [92, 711]) {
    rect(x, 415, 3, 40, '#343e4f');
    rect(x - 3, 413, 9, 10, '#ffdc9e');
    rect(x - 5, 410, 13, 3, '#4c5867');
  }
  ctx.restore();
  for (const [x, y, speed] of flakes) {
    rect((x + 800 - (t * speed / 3) % 800) % 800, (y + t * speed) % 265, 2, 2, '#e0e9f0a0');
  }

  rect(118, 240, 562, 219, '#66464d');
  for (let row = 0; row < 14; row++) {
    const y = 250 + row * 15;
    rect(118, y, 562, 1, '#88616a');
    for (let x = 123 + row % 2 * 14; x < 680; x += 28) rect(x, y, 1, 15, '#88616a');
  }
  rect(118, 451, 562, 10, '#483949');
  rect(115, 460, 568, 5, '#d5e3e8');

  // Cutaway follows the plan: recessed workbench wing and open entrance.
  polygon([[132,242],[668,242],[668,455],[268,455],[268,374],[132,374]], '#283750');
  polygon([[145,253],[655,253],[655,443],[274,443],[274,362],[145,362]], '#192c43');
  rect(145, 281, 135, 81, '#243e53');
  rect(274, 281, 259, 129, '#243e53');
  rect(274, 410, 259, 33, '#142438');
  for (let i = 0; i < 4; i++) rect(277, 418 + i * 6, 254, 1, '#34475a');

  rect(137, 254, 8, 120, '#738298');
  rect(137, 365, 143, 9, '#182539');
  rect(137, 365, 143, 3, '#738298');
  rect(268, 423, 9, 27, '#738298');
  rect(268, 443, 273, 8, '#182539');
  rect(268, 443, 273, 3, '#738298');
  polygon([[98,233],[123,209],[660,209],[700,233],[693,244],[101,244]], '#462736');
  polygon([[98,233],[123,209],[660,209],[700,233],[675,232],[653,218],[128,218],[111,233]], '#dce8ed');
  rect(105, 233, 586, 8, '#72434c');
  for (let i = 0; i < 32; i++) {
    const x = 118 + i * 18;
    if (x >= 374 && x <= 425) continue;
    const color = ['#ffd18d', '#f88b89', '#8ce0b8'][i % 3];
    rect(x, 240, 3, 4, color);
  }

  rect(145, 173, 133, 36, '#402a3b');
  rect(149, 176, 125, 29, '#814650');
  rect(153, 179, 117, 23, '#5f3447');
  label('EMBRASIL', 211, 196, 16, '#ffe2ab');
  rect(157, 258, 121, 25, '#11223a');
  label('BANCADA DA TI', 167, 275, 12, '#a8f1de', 'left');

  // Two rows of three laptops. The laptop at the vacant seat is off.
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const x = 150 + col * 43;
      const y = 289 + row * 37;
      const vacant = row === 1 && col === 2;
      rect(x + 12, y + 19, 15, 13, vacant ? '#385166' : '#16283e');
      rect(x, y + 13, 40, 10, '#846457');
      rect(x, y + 13, 40, 3, '#bc9272');
      rect(x + 7, y, 21, 13, '#112339');
      rect(x + 9, y + 2, 17, 9, vacant ? '#243747' : '#39717b');
      rect(x + 5, y + 13, 25, 3, '#a7b7c5');
      rect(x + 14, y + 14, 7, 1, '#53657a');
      if (!vacant) {
        rect(x + 11, y + 4, 10, 2, '#98d9cf');
        rect(x + 32, y + 9, 4, 5, '#e3bc88');
      }
      rect(x + 13, y + 26, 13, 5, vacant ? '#658098' : '#23435a');
    }
  }

  rect(538, 254, 117, 189, '#293a50');
  rect(545, 328, 110, 115, '#35465b');
  rect(532, 250, 9, 201, '#172336');
  rect(532, 250, 3, 196, '#738298');
  rect(655, 254, 8, 197, '#172336');
  rect(655, 254, 3, 197, '#738298');

  // The manager's doorway breaks the front wall, not the shared wall.
  rect(541, 443, 27, 8, '#182539');
  rect(631, 443, 32, 8, '#182539');
  rect(541, 443, 27, 3, '#738298');
  rect(631, 443, 32, 3, '#738298');
  rect(568, 443, 63, 4, '#566679');
  rect(550, 263, 94, 30, '#17283d');
  label('GERÊNCIA', 597, 277, 10, '#a8f1de');
  label('Eduardo Colares', 597, 288, 8, '#fff1d6');
  rect(589, 332, 18, 20, '#1a283d');
  rect(556, 350, 79, 10, '#c3936c');
  rect(558, 360, 75, 15, '#745348');
  rect(565, 336, 25, 14, '#101e32');
  rect(568, 338, 19, 9, '#407984');
  rect(609, 343, 14, 5, '#e0c8a0');
  rect(376, 163, 48, 157, '#795463');
  rect(383, 165, 34, 150, '#302e3e');
  for (let y = 174; y < 316; y += 11) {
    rect(376, y, 7, 1, '#b07b78');
    rect(417, y, 7, 1, '#b07b78');
  }
  rect(370, 155, 60, 11, '#c5d6e0');
  rect(370, 152, 60, 4, '#f5f2ec');
  rect(383, 152, 34, 4, '#27263a');
  holidayDecor(t);
}

function present(x, y, opening) {
  rect(x - 14, y, 28, 21, '#b82c51');
  rect(x - 11, y + 5, 3, 12, '#e65b76');
  rect(x - 3, y, 6, 21, '#ffcb73');
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-opening * .65);
  rect(-16, -4 - opening * 31, 32, 6, '#ec526d');
  rect(-3, -4 - opening * 31, 6, 6, '#ffe2a1');
  rect(-7, -7 - opening * 31, 14, 3, '#ffe2a1');
  ctx.restore();
}

function person(member, position, t) {
  const [name, shirt, skin, hair, style, height] = member;
  const [x, floor] = position;
  const direction = x < 400 ? 1 : -1;
  const reach = ease((t - 8.7) / .55) * (1 - ease((t - 10) / .4));
  const cheer = ease((t - 9.7) / .6);
  const bounce = cheer * Math.abs(Math.sin(t * 6 + x * .035)) * 9;
  ctx.save();
  ctx.translate(0, floor - bounce);
  ctx.scale(1, height);
  const y = -36;
  rect(x - 9, y + 18, 7, 16, '#101e32');
  rect(x + 2, y + 18, 7, 16, '#101e32');
  rect(x - 12, y + 32, 11, 4, '#090f20');
  rect(x + 1, y + 32, 11, 4, '#090f20');
  rect(x - 12, y, 24, 22, shirt);
  if (style === 'terno') {
    polygon([[x - 7, y], [x + 7, y], [x, y + 15]], '#fff1dc');
    polygon([[x - 2, y + 2], [x + 2, y + 2], [x + 2, y + 11], [x, y + 15], [x - 2, y + 11]], '#e96e71');
    rect(x - 1, y + 17, 2, 2, '#e3c08c');
  }
  rect(x - 4, y - 4, 8, 6, skin);
  rect(x - 10, y - 20, 20, 17, skin);
  if (style === 'careca') {
    rect(x - 7, y - 23, 14, 5, skin);
    rect(x - 5, y - 22, 7, 2, '#ffd2ad');
  } else {
    rect(x - 11, y - 23, 22, 8, hair);
    rect(x - direction * 8 - 2, y - 18, 4, 7, hair);
    if (style === 'cachos') {
      for (const [dx, dy] of [[-10,-22],[-6,-26],[0,-25],[6,-26],[10,-22],[-11,-17],[10,-16]]) {
        circle(x + dx, y + dy, 4, hair);
        rect(x + dx - 1, y + dy - 2, 2, 2, '#795367');
      }
    }
    if (style === 'trança') {
      for (let i = 0; i < 5; i++) {
        rect(x + 8 + i % 2 * 2, y - 15 + i * 4, 5, 5, i % 2 ? '#805547' : hair);
      }
      rect(x + 9, y + 5, 5, 2, '#f2c87d');
    }
  }
  rect(x + direction * 4, y - 13, 2, 2, '#1d2334');
  if (name === 'Eduardo Cooper' || name === 'Eduardo Colares') rect(x - 8, y - 14, 16, 2, '#3d353b');
  for (const side of [-1, 1]) {
    const lift = 19 * cheer + (side === direction ? 11 * reach : 0);
    const armX = x + side * (13 + reach * 4);
    rect(armX - 3, y + 3 - lift / 2, 6, 11, shirt);
    rect(armX - 3, y + 13 - lift, 6, 6, skin);
  }
  ctx.restore();

}

const positions = [[354, 353], [451, 353], [325, 401], [480, 399], [363, 419], [442, 419]];
const nameTags = [[342, 287], [459, 287], [318, 415], [491, 415], [363, 440], [447, 440]];

function draw(t) {
  building(t);
  const x = 290 + 76 * ease(t / 3.2);
  const wave = t >= 10 ? Math.sin(t * 13) * 3 : 0;
  santa(x, 176 + wave, t < 3.2 ? t : 0);

  team.slice(0, 2).forEach((member, i) => person(member, positions[i], t));

  rect(368, 376, 7, 30, '#795140');
  rect(425, 376, 7, 30, '#795140');
  rect(362, 368, 76, 10, '#a26a49');
  rect(362, 368, 76, 4, '#dfaa72');

  const opening = ease((t - 9.1) / .6);
  if (t >= 3.25) {
    const throwProgress = ease((t - 3.25) / .55);
    const drop = Math.max(0, Math.min(1, (t - 3.8) / 2.25));
    const boxX = 382 + 18 * throwProgress;
    const y = t < 3.8 ? 171 - Math.sin(throwProgress * Math.PI / 2) * 32 : 139 + 208 * drop * drop;
    present(boxX, y, opening);
  }
  team.slice(2).forEach((member, i) => person(member, positions[i + 2], t));
  team.forEach(([name], i) => {
    const [x, y] = nameTags[i];
    label(name, x, y, 9, '#fff1d6');
  });

  if (opening > 0) {
    const age = t - 9.1;
    for (let i = 0; i < 62; i++) {
      const life = age - random(i + 170) * 1.4;
      if (life < 0 || life > 2.7) continue;
      rect(400 + (random(i + 90) - .5) * 212 * life, 336 - random(i + 20) * life * 166 + 42 * life * life,
        3, 3, ['#ffd585', '#f48b9e', '#87efcb'][i % 3]);
    }
  }
  if (t >= 10) {
    rect(310, 76, 302, 46, '#111e37');
    rect(306, 72, 302, 46, '#fff1d6');
    polygon([[355, 114], [374, 114], [357, 139]], '#fff1d6');
    label(greeting, 457, 101, 20, '#922745');
  }
}

let elapsed = 0;
let previous;
let playing = true;
let voice = false;
let lastSpoken = -1;
const duration = 16;

function frame(now) {
  if (previous !== undefined && playing) elapsed += Math.min((now - previous) / 1000, .05);
  previous = now;
  const t = elapsed % duration;
  const cycle = Math.floor(elapsed / duration);
  draw(t);
  if (voice && playing && t >= 10 && lastSpoken !== cycle) {
    lastSpoken = cycle;
    const line = new SpeechSynthesisUtterance('Feliz Natal, Embrasil!');
    line.lang = 'pt-BR';
    line.rate = .92;
    line.pitch = .8;
    speechSynthesis.speak(line);
  }
  requestAnimationFrame(frame);
}

async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (document.fullscreenEnabled) await document.documentElement.requestFullscreen();
  } catch {
    // The scene remains visible if fullscreen is unavailable.
  }
}

function toggleVoice() {
  if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) return;
  voice = !voice;
  if (voice) {
    const line = new SpeechSynthesisUtterance('Ho, ho, ho!');
    line.lang = 'pt-BR';
    speechSynthesis.speak(line);
  } else {
    speechSynthesis.cancel();
  }
}

canvas.addEventListener('click', toggleFullscreen);
document.addEventListener('keydown', event => {
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key === 'Enter') toggleFullscreen();
  if (event.key.toLowerCase() === 'v') toggleVoice();
  if (event.code === 'Space') {
    event.preventDefault();
    playing = !playing;
    if (!playing && voice) speechSynthesis.cancel();
  }
});
requestAnimationFrame(frame);


