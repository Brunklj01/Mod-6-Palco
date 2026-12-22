# Módulo 6 — A Cultura do Palco (HCA)
Website-apresentação (HTML, CSS, JavaScript + Three.js r147): capa + 12 diapositivos barrocos com modelo 3D, notas orais e navegação por teclado, rato e toque. **Tudo está nesta pasta, sem subpastas.**

## Abrir
Abrir `index.html` no Chrome ou Edge (clicar para abrir o pano). Setas/espaço/pontos: navegar · N: notas · F: ecrã inteiro · arrastar: rodar o modelo.

## Ficheiros
- `index.html` página principal · `estilo_barroco.css` estilo
- `dados_diapositivos.js` textos e notas · `configuracao.js` modelos e imagens · `modelos_3d.js` modelos base · `navegacao.js` lógica
- `three.min.js`, `GLTFLoader.js` biblioteca 3D (incluída) · `notas_apresentacao.md` notas orais

## Os teus modelos 3D (.glb) — opcional
Coloca nesta pasta, com estes nomes, e substituem o modelo base: slide-00-capa-resumo.glb, slide-01-coroa-ou-trono.glb, slide-02-piramide-ordens.glb, slide-03-globo.glb, slide-04-tres-poderes.glb, slide-05-grupos-sociais.glb, slide-06-balanca-parlamento.glb, slide-07-barris-e-caixas.glb, slide-08-moedas-ouro-prata.glb, slide-09-moldura-pintura.glb, slide-10-espada-e-canhoes.glb, slide-11-proveta-e-instrumentos.glb, slide-12-moldura-descartes.glb.
Os .glb só carregam num servidor (GitHub Pages ou `python -m http.server`). Tamanho/altura/rotação: `configuracao.js`.

## Imagens das molduras
Usam os links do Cloudinary (precisam de internet). Para funcionar offline, guarda `pintura_barroca.jpg` e `descartes.jpg` nesta pasta.

## GitHub Pages
Enviar o conteúdo da pasta (index.html na raiz) → Settings → Pages → `main` / root.
