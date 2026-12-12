# Magnificat

Catálogo de bordado, crochê e aquarela — Clara Maria, Maria Cecíliia e Laura.
Plano completo: [docs/PLANO.md](docs/PLANO.md).

## Stack
Astro 7 + TypeScript (strict) · React 19 nas ilhas · Three.js via React Three Fiber 9 + drei · Motion · Blender para GLB.

## Comandos
| Comando | Ação |
|---|---|
| `npm run dev` | Servidor local em `localhost:4321` |
| `npm run build` | Build estático em `dist/` |
| `npm run preview` | Prévia do build |

## Estrutura
- `src/pages` — rotas · `src/layouts` — layout base · `src/styles` — tokens e estilos globais
- `src/components/ilhas` — componentes React interativos (3D, fio, rolagem)
- `src/components/catalogo` — componentes Astro estáticos do acervo
- `src/data/pecas.ts` — dados tipados das peças
- `fotos/originais` — originais intactos · `fotos/derivadas` — versões tratadas
- `public/pecas` — imagens servidas · `public/modelos` — GLB · `blender/` — arquivos .blend
