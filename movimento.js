/* A história do topo do site (desenho 16A). A rolagem diz em que ato estamos; a luz, o barco e o trem andam com o relógio.
   Atos: 0 filme em tela cheia, 1 tela da TV, 2 iPhone, 3 canais, 4 a luz do farol vira a página dos planos.
   Por quadro só mudam transform, opacity e o recorte (clip-path). Medidas de texto só em arruma(), nunca no quadro. */
(function () {
  'use strict';
  var raiz = document.documentElement; if (!window.CSS || !CSS.supports('height', '1svh')) return;
  function $(i) { return document.getElementById(i); }
  function todos(s, e) { return [].slice.call((e || document).querySelectorAll(s)); }
  var calmo = matchMedia('(prefers-reduced-motion: reduce)'), INC = 438 / 1024; // INC: a inclinação do corte do logo
  function cl(x, a, b) { a = a === undefined ? 0 : a; b = b === undefined ? 1 : b; return Math.min(b, Math.max(a, x)); }
  function lp(a, b, k) { return a + (b - a) * k; }
  function suave(x) { return x * x * (3 - 2 * x); }
  function solta(x) { return 1 - Math.pow(1 - x, 3); }
  function sg(t, a, b) { return solta(cl((t - a) / (b - a))); }
  function mix(A, B, k) { return A.map(function (a, i) { return lp(a, B[i], k); }); }
  function mostra(e, o) { o = o < .002 ? 0 : o; if (e._o !== o) { e._o = o; e.style.opacity = o; e.style.visibility = o ? 'visible' : 'hidden'; } }
  // Só grava no elemento o que mudou desde o quadro anterior.
  function anda(e, v) { if (e._t !== v) { e._t = v; e.style.transform = v; } }
  function recorta(e, v) { if (e._c !== v) { e._c = v; e.style.clipPath = e.style.webkitClipPath = v; } }
  function leva(e, x, y, sx, sy) { anda(e, 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + sx + ',' + (sy === undefined ? sx : sy) + ')'); }
  function tam(e, w, h, r) { e.style.width = w + 'px'; e.style.height = h + 'px'; if (r !== undefined) e.style.borderRadius = r + 'px'; }

  var hist = $('historia'), palco = $('palco'), filme = $('filme'), atos = [0, 1, 2, 3].map(function (i) {
    var a = $('a' + i); return { h: a.querySelector('.frase'), pal: todos('.p > span', a), p: a.querySelector('p'), b: a.querySelector('.botao'), k: -1, s: -1 };
  });
  var ilha = $('ilha'), luzE = ilha.querySelector('.luz-e'), luzD = ilha.querySelector('.luz-d'), brilho = ilha.querySelector('.brilho'), barco = ilha.querySelector('.barco');
  var t1 = $('t1'), t2 = $('t2'), c1 = t1.firstElementChild, c2 = t2.firstElementChild, foguete = c1.querySelector('.foguete'), comboio = c2.querySelector('.comboio');
  var cartoes = todos('.cartao').map(function (c) { return { capa: c.querySelector('.capa'), cru: c.querySelector('.cru'), b: c.querySelector('b'), s: c.querySelector('b + span'), k: -1 }; });
  var linhas = todos('.linha'), G = null;

  // Quanto da rolagem cada ato ocupa: [posição na história, ato]. Os trechos iguais são pausas para ler.
  var ROTA = [[0, 0], [.04, 0], [.17, 1], [.36, 1], [.49, 2], [.57, 2], [.67, 3], [.83, 3], [.91, 4], [1, 4]];
  function noRoteiro(q) { for (var i = 1; i < ROTA.length; i++) if (q <= ROTA[i][0]) { var a = ROTA[i - 1], b = ROTA[i]; return lp(a[1], b[1], (q - a[0]) / (b[0] - a[0])); } return 4; }

  // Como a arte de 1600x900 cobre um retângulo, com o ponto fx dela na fração ax da largura. Devolve [x, y, escala].
  function cobre(r, fx, ax) { var s = Math.max(r[2] / 1600, r[3] / 900); return [r[0] + cl(r[2] * ax - fx * s, r[2] - 1600 * s, 0), r[1] + (r[3] - 900 * s) / 2, s]; }

  function poe(e, x, y, w, f) { e.style.width = w + 'px'; e.style.fontSize = f + 'px'; e._x = x; e._y = y; e.style.transform = 'translate(' + x + 'px,' + y + 'px)'; return y + e.offsetHeight; }

  function arruma() {
    var W = palco.clientWidth, LH = palco.clientHeight, H = Math.min(innerHeight, LH), m = W < 760 || W < H * .95, g, u, y, r = {};
    if (m) {
      u = cl(Math.min(W / 390, H / 690), .8, 1.6); g = Math.max(22, W * .056); var L = W - 2 * g, topo = 84 * Math.max(1, u * .92), fim = H - 20;
      var fh = cl(L / 6.65, 40, 86), f2 = cl(L / 8.2, 34, 72), fs = cl(18 * u, 17, 24), folga = 18 * u;
      y = poe(atos[0].h, g, topo, L, fh); y = poe(atos[0].p, g, y + 14, Math.min(L, 520), fs); r.lamp = y; poe(atos[0].b, g, y + 20, 168, 18);
      var fimTexto = [1, 2, 3].map(function (i) { var yy = poe(atos[i].h, g, topo, L, f2); return poe(atos[i].p, g, yy + 10, Math.min(L, 560), fs) + folga; });
      var esc = .8 * Math.max(u, LH / 900);
      r.A0 = [W * .76 - 1120 * esc, Math.min(r.lamp + 62, LH - 330 * esc) - 240 * esc, esc];
      var h1 = Math.min(450 * u, fim - fimTexto[0] - 6); r.TV1 = [g, fimTexto[0] + 6, h1 * 16 / 9, h1];
      if (r.TV1[2] < L) { r.TV1[2] = L; r.TV1[3] = L * 9 / 16; }
      var a2 = fimTexto[1], ph = Math.min(430 * u, (fim - a2) * .86), pw = ph * .49, tw = Math.min(L * .84, (fim - ph * .5 - a2) * 16 / 9);
      r.TV2 = [g, a2 + 4, tw, tw * 9 / 16]; r.PH = [W - g - pw, Math.min(fim - ph, a2 + tw * 9 / 16 * .62 + 10), pw, ph]; r.b = 6; r.raioP = pw * .15;
      var lh = cl((fim - fimTexto[2]) * .17, 50, 84), lg = 8, av = fim - fimTexto[2] - 3 * lh - 2 * lg - 18, pv = Math.min(L * 9 / 16, av);
      r.CV = [g, fimTexto[2] + 4, L, pv]; r.LN = [g, r.CV[1] + pv + 18, L, lh, lh + lg]; r.li = [12, Math.min(84, lh * 1.2), cl(lh * .27, 16, 24), cl(lh * .2, 13, 18)];
      r.TV = 6; r.rt = 12; r.letra = Math.min(15 * u, (Math.min(r.PH[0], r.TV2[0] + r.TV2[2]) - r.TV2[0] - 16) / 10); // cabe no pedaço da TV que o iPhone não cobre
    } else {
      g = parseFloat(getComputedStyle(document.querySelector('#planos .miolo')).paddingLeft); var util = W - 2 * g, k = Math.min(util / 1260, H / 930, 1.6), oy = Math.max((H - 900 * k) / 2, 104 - 118 * k), s = Math.max(16, 21 * k);
      // e: medido da esquerda | d: medido da direita (o desenho tem 1440 de largura com margem de 90)
      var e = function (x, yy, w, h) { return [g + (x - 90) * k, oy + yy * k, w * k, h * k]; }, d = function (x, yy, w, h) { return [W - g - (1350 - x) * k, oy + yy * k, w * k, h * k]; };
      y = poe(atos[0].h, g, oy + 170 * k, 860 * k, 106 * k); y = poe(atos[0].p, g, y + 18 * k, Math.max(300, 330 * k), s); poe(atos[0].b, g, y + 24 * k, 176, 20);
      poe(atos[1].h, g, oy + 140 * k, 900 * k, 64 * k); poe(atos[1].p, d(970)[0], oy + 142 * k, 380 * k, s);
      y = poe(atos[2].h, g, oy + 118 * k, 800 * k, 76 * k); poe(atos[2].p, g, y + 6 * k, 740 * k, s);
      poe(atos[3].h, g, oy + 118 * k, 760 * k, 64 * k); poe(atos[3].p, d(890)[0], oy + 122 * k, 460 * k, s);
      r.A0 = null; r.TV1 = [(W - 1060 * k) / 2, oy + 258 * k, 1060 * k, 596 * k]; r.TV2 = e(90, 398, 700, 394); r.PH = d(1010, 146, 316, 656); r.b = 9 * k; r.raioP = 46 * k;
      r.CV = d(590, 312, 760, 428); r.LN = [g, oy + 312 * k, r.CV[0] - g - 40 * k, 118 * k, 155 * k]; r.li = [20 * k, 128 * k, Math.max(15, 24 * k), Math.max(12, 18 * k)];
      r.TV = 12 * k; r.rt = 20 * k; r.letra = 22 * k;
    }
    r.F0 = [0, 0, W, LH]; r.W = W; r.LH = LH; r.m = m;
    if (!r.A0) r.A0 = cobre(r.F0, 800, .5);
    var b = r.b; r.PF = [r.PH[0] + b, r.PH[1] + b, r.PH[2] - 2 * b, (r.PH[3] - 2 * b) * .52];
    r.A1 = cobre(r.TV1, 1120, .7); r.A2 = cobre(r.PF, 1120, .5); r.A3 = cobre(r.CV, 1120, .7);
    raiz.style.setProperty('--margem', m ? g + 'px' : ''); atos.forEach(function (a) { a.k = a.s = -1; });

    // Cada camada nasce no maior tamanho em que vai aparecer: assim só encolhe, e nunca fica borrada.
    r.sb = Math.max(r.A0[2], r.A1[2], r.A2[2], r.A3[2]); tam(ilha, 1600 * r.sb, 900 * r.sb);
    r.s1 = r.A3[2]; [c1, c2].forEach(function (c) { tam(c, 1600 * r.s1, 900 * r.s1); });
    var a = r.TV, tv = $('tv'); tam(tv, r.TV1[2] + 2 * a, r.TV1[3] + 2 * a, r.rt); tv.style.setProperty('--aro', a + 'px');
    var ps = $('pausada'); tam(ps, r.TV1[2], r.TV1[3], r.rt / 2); ps.style.setProperty('--letra', r.letra * r.TV1[2] / r.TV2[2] + 'px'); ps.lastElementChild.style.paddingRight = Math.max(0, r.TV2[0] + r.TV2[2] - r.PH[0]) * r.TV1[2] / r.TV2[2] + 'px';
    var te = $('tela'); tam(te, r.TV1[2], r.TV1[3], r.rt / 2); te.style.setProperty('--u', r.TV1[2] / 1920 + 'px');
    var fo = $('fone'); tam(fo, r.PH[2], r.PH[3], r.raioP); fo.style.setProperty('--aro', b + 'px');
    var fi = $('ficha'), mg = r.PF[2] * .07; fi.style.fontSize = r.PF[2] / 18.5 + 'px'; fi.style.width = r.PF[2] - 2 * mg + 'px'; r.FI = [r.PF[0] + mg, r.PF[1] + r.PF[3] + mg];
    var sobra = r.PH[1] + r.PH[3] - b - r.FI[1] - 12; fi.querySelector('.mini').style.display = ''; fi.querySelector('p').style.display = '';
    if (fi.offsetHeight > sobra) fi.querySelector('.mini').style.display = 'none'; if (fi.offsetHeight > sobra) fi.querySelector('p').style.display = 'none';
    var ca = $('canais'); tam(ca, r.LN[2], r.LN[4] * 3); $('anel').style.height = r.LN[3] + 'px';
    linhas.forEach(function (l, i) { l.style.cssText = 'top:' + i * r.LN[4] + 'px;height:' + r.LN[3] + 'px;padding:0 ' + r.li[0] + 'px;gap:' + r.li[0] * .9 + 'px'; l.querySelector('img').style.cssText = 'width:' + r.li[1] + 'px;height:' + r.li[1] * .5625 + 'px'; l.querySelector('b').style.fontSize = r.li[2] + 'px'; l.querySelector('span').style.fontSize = r.li[3] + 'px'; });
    G = r;
  }

  // As palavras sobem de dentro da linha e saem por cima.
  function fala(a, k, s) {
    if (a.k === k && a.s === s) return; a.k = k; a.s = s; var n = a.pal.length;
    a.pal.forEach(function (p, i) { p.style.transform = 'translateY(' + ((1 - sg(k * (1 + n * .09) - i * .09, 0, 1)) * 125 - s * 145) + '%)'; });
  }
  function texto(i, k, s, kp) {
    var a = atos[i]; fala(a, calmo.matches ? (k > .5 ? 1 : 0) : k, calmo.matches ? (s > .5 ? 1 : 0) : s); mostra(a.p, kp);
    if (a.b) { mostra(a.b, kp); }
  }
  function poligono(e, X, inverte, LH) { // corte na diagonal do logo, passando em X no meio da janela
    var y0 = G.CV[1] + G.CV[3] / 2, a = X + y0 * INC, c = X - (LH - y0) * INC;
    recorta(e, inverte ? 'polygon(' + a + 'px 0,9999px 0,9999px 100%,' + c + 'px 100%)' : 'polygon(-9999px 0,' + a + 'px 0,' + c + 'px 100%,-9999px 100%)');
  }

  var foco = 0, alvo = 0, desde = 0, antes = 0, inicio = performance.now(), segundos = -1;
  function desenha(p, q, t) {
    var r = G, k1 = suave(cl(p)), k2 = suave(cl(p - 1)), k3 = suave(cl(p - 2)), k4 = cl(p - 3), W = r.W, LH = r.LH, vivo = !calmo.matches;
    // O filme: um retângulo só, que viaja de tela em tela.
    var ret = k3 > 0 ? mix(r.PF, r.CV, k3) : k2 > 0 ? mix(r.TV1, r.PF, k2) : mix(r.F0, r.TV1, k1), arte = k3 > 0 ? mix(r.A2, r.A3, k3) : k2 > 0 ? mix(r.A1, r.A2, k2) : mix(r.A0, r.A1, k1);
    if (k2 > 0 && k3 === 0) { var salto = Math.sin(k2 * Math.PI) * (r.m ? 24 : 60); ret[1] -= salto; arte[1] -= salto; }
    var raio = k3 > 0 ? lp(r.raioP * .8, 18, k3) : k2 > 0 ? lp(r.rt / 2, r.raioP * .8, k2) : r.rt / 2 * k1;
    recorta(filme, 'inset(' + ret[1] + 'px ' + (W - ret[0] - ret[2]) + 'px ' + (LH - ret[1] - ret[3]) + 'px ' + ret[0] + 'px round ' + raio + 'px)');
    leva(ilha, arte[0], arte[1], arte[2] / r.sb); mostra($('sombra'), 1 - k1);
    var tv = k2 > 0 ? mix(r.TV1, r.TV2, k2) : ret, ex = tv[2] / r.TV1[2], ey = tv[3] / r.TV1[3], some = 1 - cl(k3 * 1.6);
    leva($('tv'), tv[0] - r.TV * ex, tv[1] - r.TV * ey, ex, ey); mostra($('tv'), cl((p - .45) / .4) * some);
    leva($('pausada'), tv[0], tv[1], ex, ey); mostra($('pausada'), k2 > 0 ? some : 0);
    leva($('tela'), tv[0], tv[1], ex, ey); mostra($('tela'), sg(p, .6, .97) * (1 - sg(p, 1.02, 1.25)));
    // Os nomes da lista viram capas durante a pausa do ato 1.
    var h1 = cl((q - .155) / .155);
    cartoes.forEach(function (c, i) {
      var k = calmo.matches ? (p > .5 ? 1 : 0) : cl((h1 - i * .2) / .36); if (c.k === k) return; c.k = k; var x = k * 165;
      c.capa.style.clipPath = c.capa.style.webkitClipPath = k >= 1 ? 'none' : 'polygon(0 0,' + x + '% 0,' + (x - 48) + '% 100%,0 100%)'; c.cru.style.visibility = k >= 1 ? 'hidden' : 'visible'; c.b.style.opacity = c.s.style.opacity = cl(k * 2 - 1);
    });
    var kf = sg(p, 1.2, 1.85) * some; leva($('fone'), r.PH[0], r.PH[1] + (1 - sg(p, 1.2, 1.85)) * 60, 1); mostra($('fone'), kf);
    var kt = sg(p, 1.78, 2) * (1 - sg(p, 2.02, 2.25)); leva($('ficha'), r.FI[0], r.FI[1], 1); mostra($('ficha'), kt);
    if (kt > 0 && vivo) { if (!desde) desde = t; var n = 3912 + Math.floor(t - desde); if (n !== segundos && n < 6120) { segundos = n; $('relogio').textContent = Math.floor(n / 3600) + ':' + ('0' + Math.floor(n / 60) % 60).slice(-2) + ':' + ('0' + n % 60).slice(-2) + ' de 1:42:00'; $('ponto').style.transform = 'scaleX(' + n / 6120 + ')'; } }

    // Canais: a rolagem escolhe a linha, a janela troca com o corte.
    alvo = q < .72 ? 0 : q < .775 ? 1 : 2; foco = calmo.matches ? alvo : foco + (alvo - foco) * (1 - Math.exp(-cl(t - antes, 0, .1) * 9)); antes = t; if (Math.abs(alvo - foco) < .002) foco = alvo;
    var kc = sg(p, 2.6, 2.98) * (1 - cl(k4 / .3)); leva($('canais'), r.LN[0], r.LN[1] + (1 - kc) * (k4 > 0 ? 0 : 24), 1); mostra($('canais'), kc);
    anda($('anel'), 'translateY(' + alvo * r.LN[4] + 'px)'); linhas.forEach(function (l, i) { if (l._f !== (i === alvo)) { l._f = i === alvo; l.classList.toggle('foco', l._f); } });
    var ent = sg(p, 2.45, 2.95), de = ret[0] - ret[3] * INC / 2 - 4, ate = ret[0] + ret[2] + ret[3] * INC / 2 + 4, f1 = cl(foco), f2 = cl(foco - 1);
    var v1 = ent > 0 && foco < 1, v2 = foco > 0 && foco < 2;
    mostra(t1, v1 ? 1 : 0); mostra(t2, v2 ? 1 : 0);
    if (v1 || v2) { var s = Math.max(ret[2] / 1600, ret[3] / 900), z = cobre(ret, 1000, .6), y2 = cobre(ret, 800, .5); leva(c1, z[0], z[1], s / r.s1); leva(c2, y2[0], y2[1], s / r.s1); }
    if (v1) poligono(t1, lp(de, ate, ent), false, LH);
    if (v2) { if (f2 > 0) poligono(t2, lp(de, ate, f2), true, LH); else poligono(t2, lp(de, ate, f1), false, LH); }

    // Vida: só no que está à vista.
    if (vivo && !economia) {
      if (!v1 || ent < 1) if (!(v2 && foco === 1)) { var c = Math.abs(Math.cos(t * 1.05)), u = arte[2] / r.sb; luzE.style.transform = luzD.style.transform = 'scaleX(' + (.06 + .94 * c) + ')'; var f = Math.pow(1 - c, 3); brilho.style.opacity = .55 + .45 * f; brilho.style.transform = 'scale(' + (.75 + .5 * f) + ')';
        barco.style.transform = 'translate(' + 34 * r.sb * Math.sin(t * .11) + 'px,' + 3 * r.sb * Math.sin(t * 1.6) + 'px)'; }
      if (v1) foguete.style.transform = 'translate(' + 5 * r.s1 * Math.sin(t * .7) + 'px,' + 16 * r.s1 * Math.sin(t * .9) + 'px)';
      if (v2) { if (!t2._ini) t2._ini = t; comboio.style.transform = 'translateX(' + (((t - t2._ini) * 150 + 1000) % 3000 - 1300) * r.s1 + 'px)'; } else t2._ini = 0;
    }

    // Textos
    var ini = vivo ? t : 9; texto(0, cl((ini - .3) / 1.1), suave(cl(p / .45)), sg(ini, .9, 1.5) * (1 - cl(p / .3)));
    if (vivo && !economia && !r.m && p < .5) { var bp = 100 - ((t * .28 + .1) % 1) * 130; atos[0].pal.forEach(function (e, i) { e.style.backgroundPosition = bp + i * 4 + '% 0'; }); }
    texto(1, cl((p - .55) / .45), suave(cl((p - 1) / .35)), sg(p, .75, 1) * (1 - cl((p - 1) / .25)));
    texto(2, cl((p - 1.55) / .45), suave(cl((p - 2) / .35)), sg(p, 1.75, 2) * (1 - cl((p - 2) / .25)));
    texto(3, cl((p - 2.55) / .45), suave(cl((p - 3) / .35)), sg(p, 2.75, 3) * (1 - cl((p - 3) / .25)));

    // A luz do farol cresce até virar a página dos planos.
    var kl = cl((k4 - .08) / .87), claro = kl > .5, g = $('clarao'), lx = r.A3[0] + 1120 * r.A3[2], ly = r.A3[1] + 240 * r.A3[2];
    g.style.visibility = kl > 0 ? 'visible' : 'hidden'; if (kl > 0) g.style.transform = 'translate3d(' + lx + 'px,' + ly + 'px,0) scale(' + kl * kl * Math.sqrt(W * W + LH * LH) * 2.2 / 200 + ')';
    var cheio = kl >= .78; g.style.opacity = 1 - cl((kl - .78) / .2); mostra(filme, cheio ? 0 : 1); // tela tomada: o brilho assenta no âmbar liso dos planos
    palco.style.background = cheio ? '#FFC531' : ''; if (palco._claro !== claro) { palco._claro = claro; $('topo').style.color = claro ? '#1A1300' : ''; raiz.style.setProperty('--dir', claro ? '#1A1300' : '#FFC531'); }
  }

  // Aparelho que não dá conta: depois de uns 40 quadros lentos, param a luz, o barco e o trem, e fica só o que a rolagem move.
  var pos = -1, rodando = false, ato = -1, economia = false, lentos = 0;
  function onde() { var r = hist.getBoundingClientRect(); return cl(-r.top / Math.max(1, r.height - palco.clientHeight)); }
  function passo(agora) {
    rodando = false; if (document.hidden || !raiz.classList.contains('anima')) return; var r = hist.getBoundingClientRect(); if (r.bottom < -50) { pos = 1; return; }
    var q = onde(), t = (agora - inicio) / 1000;
    if (calmo.matches) { var p = Math.round(noRoteiro(q)); q = [0, .36, .55, q, 1][p]; if (p !== ato) { if (ato < 0) desenha(p, q, t); else { palco.style.opacity = 0; setTimeout(function () { desenha(ato, onde(), t); palco.style.opacity = 1; }, 180); } ato = p; } else if (p === 3) desenha(p, q, t); return; }
    var dt = t - antes; if (dt > .03 && dt < 1) { if (++lentos > 40) economia = true; } else if (lentos > 0) lentos -= .5;
    // O filme acompanha a rolagem com um pouco de peso. Num pulo grande (clique no menu), vai direto.
    if (pos < 0 || Math.abs(q - pos) > .3) pos = q; else pos += (q - pos) * (1 - Math.exp(-cl(t - antes, 0, .1) * 10)); if (Math.abs(q - pos) < .0001) pos = q;
    desenha(noRoteiro(pos), pos, t); pede();
  }
  function pede() { if (!rodando) { rodando = true; requestAnimationFrame(passo); } }

  var larg = 0, alt = 0;
  function mede() { // no celular a barra do navegador some e volta: só isso não refaz a conta
    if (innerWidth === larg && Math.abs(innerHeight - alt) < 130 && innerWidth < 1000) return; larg = innerWidth; alt = innerHeight;
    // Celular deitado não tem altura para a história: fica a versão simples, e ela volta quando a pessoa desvira.
    if (innerHeight < 520 && innerWidth > innerHeight) { raiz.classList.remove('anima'); raiz.style.cssText = ''; todos('.ato *').concat(palco, $('topo')).forEach(function (e) { e.removeAttribute('style'); e._o = e._t = undefined; }); palco._claro = undefined; return; }
    raiz.classList.add('anima'); arruma(); var q = onde(); pos = q; ato = Math.round(noRoteiro(q));
    desenha(calmo.matches ? ato : noRoteiro(q), q, (performance.now() - inicio) / 1000); raiz.classList.add('pronto'); pede();
  }
  mede(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { larg = 0; mede(); });
  addEventListener('resize', mede); addEventListener('scroll', pede, { passive: true }); document.addEventListener('visibilitychange', pede); if (calmo.addEventListener) calmo.addEventListener('change', function () { ato = -1; pos = -1; pede(); });

  // Depois da história, cada bloco entra uma vez.
  var ver = todos('.ver');
  if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (l) { l.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('visto'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -12% 0px' }); ver.forEach(function (e) { io.observe(e); }); } else ver.forEach(function (e) { e.classList.add('visto'); });
  todos('.ver.frase').forEach(function (h) { todos('.p > span', h).forEach(function (p, i) { p.style.transitionDelay = i * .06 + 's'; }); });
  document.querySelector('.menu nav').addEventListener('click', function () { document.querySelector('.menu').open = false; });
  window.nottv = { desenha: desenha, roteiro: noRoteiro, para: function () { pede = function () {}; } }; // usado para fotografar o site
})();
