/* ===== CONFIGURAÇÃO — aqui trocas os modelos 3D e as imagens =====
   Para usar um modelo teu: coloca o ficheiro .glb (ou .gltf) na mesma pasta com o nome indicado abaixo.
   Se o ficheiro existir, substitui automaticamente o modelo base desse diapositivo (é ajustado ao tamanho certo).
   Afinar um modelo: MODELS[0].scale=1.3 (tamanho) · .y=-0.5 (altura) · .rot=1.57 (rotação inicial, em radianos). */
const MODELS=["slide-00-capa-resumo","slide-01-coroa-ou-trono","slide-02-piramide-ordens","slide-03-globo","slide-04-tres-poderes","slide-05-grupos-sociais","slide-06-balanca-parlamento",
"slide-07-barris-e-caixas","slide-08-moedas-ouro-prata","slide-09-moldura-pintura","slide-10-espada-e-canhoes","slide-11-proveta-e-instrumentos","slide-12-moldura-descartes"]
.map(n=>({file:n+".glb",scale:1,y:0,rot:0}));
/* Imagens dentro das molduras (índice do diapositivo começa em 0) */
const IMAGES={
 9:["https://res.cloudinary.com/dpodm97yf/image/upload/v1797766827/images_zubhcp.jpg","pintura_barroca.jpg"],
 12:["https://res.cloudinary.com/dpodm97yf/image/upload/v1797766827/rene_bvmajv.jpg","descartes.jpg"]};
/* Cada imagem tem uma lista: tenta a primeira (Cloudinary) e, se falhar, a seguinte (ficheiro local nesta pasta). */
