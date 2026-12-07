/**
 * Gera dist/index.html: o jogo inteiro num único arquivo HTML, sem servidor.
 * Uso: npm run build:web
 * Fontes e a bandeira entram como data: URIs, para a página abrir em qualquer lugar.
 */
import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const raiz = path.resolve(import.meta.dirname, '..');
const dist = path.join(raiz, 'dist');
mkdirSync(dist, { recursive: true });

const b64 = (arquivo) => readFileSync(path.join(raiz, arquivo)).toString('base64');

// 1. JavaScript
const js = await build({
  entryPoints: [path.join(raiz, 'web/main.tsx')],
  bundle: true,
  minify: true,
  write: false,
  format: 'iife',
  jsx: 'automatic',
  target: 'es2020',
  alias: { '@': path.join(raiz, 'src') },
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'warning',
});
let codigo = js.outputFiles[0].text;
for (const arq of ['portela.jpg', 'beija-flor.jpg']) {
  codigo = codigo.replaceAll(`/flags/${arq}`, `data:image/jpeg;base64,${b64(`public/flags/${arq}`)}`);
}

// 2. CSS (Tailwind)
const cssSaida = path.join(dist, 'web.css');
execFileSync(path.join(raiz, 'node_modules/.bin/tailwindcss'), ['-i', path.join(raiz, 'web/web.css'), '-o', cssSaida, '--minify'], {
  cwd: raiz,
  stdio: 'inherit',
});
const css = readFileSync(cssSaida, 'utf8');

// 3. Fontes
const fonte = (familia, arquivo, peso) =>
  `@font-face{font-family:"${familia}";font-style:normal;font-display:swap;font-weight:${peso};src:url(data:font/woff2;base64,${b64(arquivo)}) format("woff2")}`;
const fontes = [
  fonte('Bricolage Grotesque Variable', 'node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2', '200 800'),
  fonte('Atkinson Hyperlegible', 'node_modules/@fontsource/atkinson-hyperlegible/files/atkinson-hyperlegible-latin-400-normal.woff2', 400),
  fonte('Atkinson Hyperlegible', 'node_modules/@fontsource/atkinson-hyperlegible/files/atkinson-hyperlegible-latin-700-normal.woff2', 700),
].join('');

// 4. HTML
const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Carnaval Manager</title>
<meta name="claude:search" content="Jogo de cartas no estilo roguelike em que você preside uma escola de samba durante a temporada de carnaval. Cada semana é um combate contra um problema da escola, resolvido com cartas antes que o prazo acabe, num mapa até a final do samba. Visual escuro com dourado, parecido com Slay the Spire.">
<style>${fontes}${css}</style>
</head>
<body class="antialiased">
<div id="jogo"></div>
<script>${codigo.replaceAll('</script', '<\\/script')}</script>
</body>
</html>
`;
writeFileSync(path.join(dist, 'index.html'), html);
console.log(`dist/index.html: ${(html.length / 1024).toFixed(0)} KB`);
