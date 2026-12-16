// Vetoriza a logo (PNG em tinta sobre transparente) em contornos SVG para a animação de desenho.
// Uso: node scripts/vetorizar-logo.mjs <png-achatado-em-branco> > src/data/logo-tracos.json
import potrace from 'potrace';

const entrada = process.argv[2];
potrace.trace(entrada, { threshold: 150, turdSize: 18, optTolerance: 0.4, alphaMax: 1 }, (erro, svg) => {
  if (erro) throw erro;
  const d = svg.match(/ d="([^"]+)"/)[1];
  // separa os subcaminhos (cada contorno começa com M)
  const partes = d.split(/(?=M)/).map((p) => p.trim()).filter(Boolean);
  const caixa = (p) => {
    const n = p.match(/-?\d+(\.\d+)?/g).map(Number);
    const xs = n.filter((_, i) => i % 2 === 0), ys = n.filter((_, i) => i % 2 === 1);
    return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
  };
  const tracos = partes.map((p) => ({ d: p, ...caixa(p) }));
  // ordem de desenho: de cima para baixo, como a mão faria (coroa, M, fita, flor)
  tracos.sort((a, b) => (a.y + a.h / 2) - (b.y + b.h / 2));
  process.stdout.write(JSON.stringify({ largura: 715, altura: 850, tracos: tracos.map(({ d, w, h }) => ({ d, tam: Math.round(w + h) })) }));
});
