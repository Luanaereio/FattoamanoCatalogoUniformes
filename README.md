# Fatto a Mano · Uniformes Corporativos 2026

Catálogo digital folheável da Fatto a Mano para os uniformes corporativos, com a coleção feminina e a masculina. Mesmo motor do catálogo masculino (`Luanaereio/FattoamanoCatalogo`): no computador a página vira em 3D; no celular a folha vira como papel acompanhando o dedo e a página rola por dentro.

Site estático, sem build. Publicado pela Vercel.

## Páginas

1. Capa: só textos, "Uniformes corporativos / Coleção feminina e masculina 2026" e índice que leva a cada uma das 14 peças
2. Camisa social feminina
3. Colete e calça de alfaiataria
4. Calça de alfaiataria
5. Polo feminina
6. Conjunto de alfaiataria
7. Costume feminino
8. Divisória "Coleção masculina 2026"
9. Polo 95% algodão (2601102)
10. Polo poliamida com elastano (2601101)
11. Costume PV com elastano (2601105)
12. Camisa social algodão com elastano (2601200)
13. Camisa 100% algodão (2601201)
14. Camiseta básica (Preto e Azul Marinho; sem código e preço por enquanto, sai "Valores sob consulta")
15. Calça poliamida com elastano bolso faca (2601401)
16. Calça algodão com elastano bolso faca com ajuste (2601400)
17. Personalização (bordado, silk, sublimação, DTF)
18. Contato (WhatsApp e e-mail)

As peças femininas mostram "Valores sob consulta" e um botão "Pedir orçamento" que abre o WhatsApp com o nome da peça e a cor escolhida.

As peças masculinas (`colecao: 'masculina'` em `js/produtos.js`) vêm do catálogo de atacado (`Luanaereio/FattoamanoCatalogo`) com código, preço atacado por peça e tabela PACK; o WhatsApp leva também o código. Para mudar preço ou PACK, mexa em `js/produtos.js`. Uma peça masculina sem `preco` (hoje a camiseta básica) sai com o mesmo layout, mas "Valores sob consulta" e botão de orçamento; ao preencher `ref`, `preco` e `pack` ela passa a mostrar código, preço e PACK.

## Onde mexer

- **Textos, cores, contato:** `js/produtos.js` (`LOJA`, `PRODUTOS`, `CONSULTA`, `CAPA`, `DIVISORIA`, `PERSONALIZACAO`, `FINAL`).
- **Visual:** `css/estilo.css` (o fim do arquivo traz o que é próprio dos uniformes).
- **Fotos:** `fotos/grande/<id>-modelo|detalhe-1|detalhe-2.webp`, versões menores em `fotos/media/`, foto ampliada em `fotos/zoom/`, miniaturas da barra em `fotos/mini/u-pNN.webp`. As fotos saíram do PDF de atacado. Ao trocar uma foto, troque também o nome do arquivo (o `vercel.json` guarda `/fotos/` por uma semana no navegador).
