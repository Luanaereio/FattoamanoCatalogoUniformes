// Fatto a Mano: dados do catalogo de UNIFORMES CORPORATIVOS 2026, com duas colecoes:
//   feminina: igual ao PDF de atacado dos uniformes, valores sob consulta;
//   masculina (colecao: 'masculina'): as 7 pecas do "Catalogo Atacado 2026", com codigo, preco e PACK,
//   mais a camiseta basica (sem ref, preco e pack: sai "sob consulta" ate virem os dados).
// Para trocar texto, cor ou preco, e so mexer aqui. Fotos de cada peca, pelo id:
//   fotos/grande/<id>-modelo.webp      foto grande da modelo
//   fotos/grande/<id>-detalhe-1.webp   detalhe de cima
//   fotos/grande/<id>-detalhe-2.webp   detalhe de baixo
//   fotos/media/  (mesmos nomes, menores, usados no celular)   fotos/zoom/<id>-modelo.webp (foto ampliada)
// As fotos ficam uma semana guardadas no navegador de quem ja abriu: ao trocar uma foto, troque tambem o NOME do arquivo.

window.LOJA = {
  nome: 'Fatto a Mano',
  assinatura: 'Alfaiataria contemporânea',
  whatsapp: '5511920526328',                     // so digitos, com 55 e DDD
  whatsappTexto: '+55 11 92052-6328',            // como aparece na pagina de contato
  email: 'fattoamanomarketplaces@gmail.com',
  mensagem: 'Olá! Vi o catálogo de uniformes da Fatto a Mano e tenho interesse na peça {peca}, cor {cor}. Gostaria de um orçamento.',
  mensagemComCodigo: 'Olá! Vi o catálogo de uniformes da Fatto a Mano e tenho interesse na peça {peca} (código {ref}), cor {cor}.',
  mensagemGeral:'Olá! Vi o catálogo de uniformes da Fatto a Mano e gostaria de um orçamento para a minha equipe.',
};

// Os tres atributos que aparecem em toda ficha (icones: broto, camadas, peca).
window.ATRIBUTOS = [
  { icone: 'broto',   texto: 'Conforto' },
  { icone: 'camadas', texto: 'Versatilidade' },
  { icone: 'peca',    texto: 'Caimento' },
];

// Os atributos das pecas masculinas, como no catalogo de atacado (icones: algodao, diamante, camiseta).
window.ATRIBUTOS_MASCULINOS = [
  { icone: 'algodao',  texto: 'Conforto natural' },
  { icone: 'diamante', texto: 'Alta durabilidade' },
  { icone: 'camiseta', texto: 'Caimento impecável' },
];

// Tabelas PACK das pecas masculinas: `rotuloColunas` e o texto da primeira celula do cabecalho, `colunas` os tamanhos,
// `linhas` as linhas abaixo (a que tiver `total` mostra o total na ultima coluna).
const PACK_POLO = {
  rotuloColunas: 'Sizes', colunas: ['P', 'M', 'G', 'GG', 'EXG'],
  linhas: [{ rotulo: 'Ratio', valores: [3, 4, 4, 3, 1], total: 15 }],
};
const PACK_CAMISA = {
  rotuloColunas: 'Sizes', colunas: ['2', '3', '4', '5', '6'],
  linhas: [{ rotulo: 'Ratio', valores: [2, 4, 4, 4, 2], total: 16 }],
};
const PACK_CALCA = {
  rotuloColunas: 'Sizes', colunas: ['38', '40', '42', '44', '46', '48', '50'],
  linhas: [{ rotulo: 'Pack', valores: [1, 2, 2, 3, 3, 3, 1], total: 15 }],
};

// As pecas, na ordem do PDF. `id` e o comeco do nome dos arquivos de foto.
window.PRODUTOS = [
  {
    id: 'camisa-social',
    nome: 'Camisa social feminina',
    linhas: ['Camisa social', 'feminina'],
    descricao: 'Camisa de manga longa, gola clássica e fechamento frontal. Uma opção versátil para a rotina corporativa.',
    cores: [
      { id: 'preto',      nome: 'Preto',      hex: '#151515' },
      { id: 'azul-claro', nome: 'Azul claro', hex: '#b8d4ec' },
      { id: 'vinho',      nome: 'Vinho',      hex: '#6c1a2b' },
      { id: 'branco',     nome: 'Branco',     hex: '#f5f4f1' },
      { id: 'marinho',    nome: 'Marinho',    hex: '#1c2a4e' },
    ],
    fotos: { modelo: 'Camisa social branca com calça preta na modelo', detalhe1: 'Gola e botões da camisa social branca', detalhe2: 'Cintura da camisa com a calça de alfaiataria' },
  },
  {
    id: 'colete-calca',
    nome: 'Colete e calça de alfaiataria',
    linhas: ['Colete e calça', 'de alfaiataria'],
    descricao: 'Conjunto com colete alongado e calça de pernas amplas. Visual alinhado para equipes de atendimento.',
    cores: [
      { id: 'preto',   nome: 'Preto',   hex: '#151515' },
      { id: 'caqui',   nome: 'Caqui',   hex: '#b9a685' },
      { id: 'marinho', nome: 'Marinho', hex: '#1c2a4e' },
    ],
    fotos: { modelo: 'Colete alongado e calça de alfaiataria pretos na modelo', detalhe1: 'Lapela e botões do colete preto', detalhe2: 'Bolso e caimento do colete' },
  },
  {
    id: 'calca-alfaiataria',
    nome: 'Calça de alfaiataria',
    linhas: ['Calça de', 'alfaiataria'],
    descricao: 'Calça feminina de cintura alta e pernas amplas. Silhueta elegante para diferentes combinações.',
    cores: [
      { id: 'caqui',   nome: 'Caqui',   hex: '#b9a685' },
      { id: 'preto',   nome: 'Preto',   hex: '#151515' },
      { id: 'marinho', nome: 'Marinho', hex: '#1c2a4e' },
    ],
    fotos: { modelo: 'Calça de alfaiataria caqui com camisa preta na modelo', detalhe1: 'Cintura alta e passantes da calça caqui', detalhe2: 'Pernas amplas da calça caqui' },
  },
  {
    id: 'polo',
    nome: 'Polo feminina',
    linhas: ['Polo', 'feminina'],
    descricao: 'Polo de manga curta e gola clássica. Uma proposta prática para uniformes corporativos.',
    cores: [
      { id: 'marinho',       nome: 'Marinho',       hex: '#1c2a4e' },
      { id: 'caqui',         nome: 'Caqui',         hex: '#b9a685' },
      { id: 'branco',        nome: 'Branco',        hex: '#f5f4f1' },
      { id: 'vinho',         nome: 'Vinho',         hex: '#6c1a2b' },
      { id: 'verde-militar', nome: 'Verde militar', hex: '#4c5a25' },
      { id: 'vermelho',      nome: 'Vermelho',      hex: '#b01f2a' },
      { id: 'azul-claro',    nome: 'Azul claro',    hex: '#b8d4ec' },
      { id: 'preto',         nome: 'Preto',         hex: '#151515' },
    ],
    fotos: { modelo: 'Polo branca com calça preta na modelo', detalhe1: 'Gola e abotoamento da polo branca', detalhe2: 'Barra da polo com a calça preta' },
  },
  {
    id: 'conjunto-alfaiataria',
    nome: 'Conjunto de alfaiataria',
    linhas: ['Conjunto de', 'alfaiataria'],
    descricao: 'Blazer e calça em proposta coordenada, com visual contemporâneo para ambientes profissionais.',
    cores: [
      { id: 'off-white',   nome: 'Off-white',   hex: '#ece6da' },
      { id: 'azul-claro',  nome: 'Azul claro',  hex: '#b8d4ec' },
      { id: 'marrom',      nome: 'Marrom',      hex: '#8b5234' },
      { id: 'verde-oliva', nome: 'Verde oliva', hex: '#6a7235' },
    ],
    fotos: { modelo: 'Conjunto de blazer e calça off-white na modelo', detalhe1: 'Lapela e botão do blazer off-white', detalhe2: 'Cintura e pregas da calça off-white' },
  },
  {
    id: 'costume',
    nome: 'Costume feminino',
    linhas: ['Costume', 'feminino'],
    descricao: 'Blazer estruturado e calça de alfaiataria. Uma composição clássica para a apresentação profissional.',
    cores: [
      { id: 'marinho', nome: 'Marinho', hex: '#1c2a4e' },
      { id: 'preto',   nome: 'Preto',   hex: '#151515' },
      { id: 'bordo',   nome: 'Bordô',   hex: '#6a1925' },
    ],
    fotos: { modelo: 'Costume marinho com camisa branca na modelo', detalhe1: 'Lapela do blazer marinho', detalhe2: 'Bolso e caimento do costume marinho' },
  },

  // ---------- colecao masculina: igual ao "Catalogo Atacado 2026"; `id` = codigo ----------
  {
    id: '2601102', ref: '2601102', colecao: 'masculina',
    nome: 'Polo 95% algodão',
    linhas: ['Polo 95%', 'algodão'],
    descricao: 'Malha 95% algodão de alta qualidade, toque macio e caimento slim perfeito. Elegância e conforto do dia a dia.',
    preco: 99.90,
    cores: [
      { id: 'marrom',       nome: 'Marrom',       hex: '#8a5a3b' },
      { id: 'azul-marinho', nome: 'Azul Marinho', hex: '#1b2a4b' },
      { id: 'cinza-mescla', nome: 'Cinza Mescla', hex: '#c5c4c2' },
      { id: 'branco',       nome: 'Branco',       hex: '#f7f6f3' },
      { id: 'preto',        nome: 'Preto',        hex: '#171717' },
    ],
    pack: PACK_POLO,
    fotos: { modelo: 'Polo marrom no modelo', detalhe1: 'Gola e botões da polo cinza mescla', detalhe2: 'Manga da polo marrom' },
  },
  {
    id: '2601101', ref: '2601101', colecao: 'masculina',
    nome: 'Polo poliamida com elastano',
    linhas: ['Polo poliamida', 'com elastano'],
    descricao: 'Poliamida com elastano de alta qualidade, toque macio e caimento slim perfeito. Elegância e conforto do dia a dia.',
    preco: 89.90,
    cores: [
      { id: 'preto',        nome: 'Preto',        hex: '#171a1f' },
      { id: 'azul-marinho', nome: 'Azul Marinho', hex: '#1f2a3d' },
    ],
    pack: PACK_POLO,
    fotos: { modelo: 'Polo azul-marinho no modelo', detalhe1: 'Gola da polo preta com a etiqueta Fatto a Mano', detalhe2: 'Botão gravado Fatto a Mano' },
  },
  {
    id: '2601105', ref: '2601105', colecao: 'masculina',
    nome: 'Costume PV com elastano',
    linhas: ['Costume PV', 'com elastano'],
    descricao: 'Tecido PV com elastano de alta qualidade, toque macio e caimento slim perfeito. Elegância e conforto do dia a dia.',
    preco: 489.90,
    cores: [
      { id: 'preto', nome: 'Preto', hex: '#15181d' },
      { id: 'azul',  nome: 'Azul',  hex: '#1d2f4f' },
      { id: 'cinza', nome: 'Cinza', hex: '#5b5e64' },
    ],
    pack: {
      rotuloColunas: 'Costume', colunas: ['46', '48', '50', '52', '54', '56', '58'],
      linhas: [
        { rotulo: 'Calça', valores: ['40', '42', '44', '46', '48', '52', '54'] },
        { rotulo: 'Pack',  valores: [1, 2, 3, 3, 3, 2, 1], total: 15 },
      ],
    },
    fotos: { modelo: 'Costume azul no modelo', detalhe1: 'Lapela e forro do paletó cinza', detalhe2: 'Botões da manga do paletó azul' },
  },
  {
    id: '2601200', ref: '2601200', colecao: 'masculina',
    nome: 'Camisa social algodão com elastano',
    linhas: ['Camisa social', 'algodão com', 'elastano'],
    descricao: 'Algodão com elastano de alta qualidade, toque macio e caimento slim perfeito. Elegância e conforto do dia a dia.',
    preco: 139.90,
    cores: [
      { id: 'branco',       nome: 'Branco',       hex: '#f7f6f3' },
      { id: 'preto',        nome: 'Preto',        hex: '#171717' },
      { id: 'azul-marinho', nome: 'Azul Marinho', hex: '#1b2a4b' },
      { id: 'cinza',        nome: 'Cinza',        hex: '#6a6762' },
      { id: 'bege',         nome: 'Bege',         hex: '#d9bb9a' },
      { id: 'azul-medio',   nome: 'Azul Médio',   hex: '#c8dcf4' },
    ],
    pack: PACK_CAMISA,
    fotos: { modelo: 'Camisa social azul médio no modelo', detalhe1: 'Colarinho da camisa azul médio', detalhe2: 'Punho da camisa branca' },
  },
  {
    id: '2601201', ref: '2601201', colecao: 'masculina',
    nome: 'Camisa 100% algodão',
    linhas: ['Camisa', '100% algodão'],
    descricao: 'Algodão 100% de alta qualidade, toque macio e caimento slim perfeito. Elegância e conforto do dia a dia.',
    preco: 149.90,
    cores: [
      { id: 'branco',       nome: 'Branco',       hex: '#f3f2f1' },
      { id: 'azul-marinho', nome: 'Azul Marinho', hex: '#1b2a4b' },
      { id: 'bege',         nome: 'Bege',         hex: '#d8c3a4' },
      { id: 'cinza-escuro', nome: 'Cinza Escuro', hex: '#6b655b' },
      { id: 'azul-escuro',  nome: 'Azul Escuro',  hex: '#23396d' },
      { id: 'vinho',        nome: 'Vinho',        hex: '#7b1414' },
    ],
    pack: PACK_CAMISA,
    fotos: { modelo: 'Camisa azul-marinho no modelo', detalhe1: 'Punho da camisa branca com botões gravados', detalhe2: 'Punho da camisa bege no modelo' },
  },
  {
    id: 'camiseta-basica', colecao: 'masculina',   // sem ref, preco e pack: sai "sob consulta"
    nome: 'Camiseta básica',
    linhas: ['Camiseta', 'básica'],
    descricao: 'Malha de alta qualidade, gola redonda e caimento slim perfeito. Elegância e conforto do dia a dia.',
    cores: [
      { id: 'preto',        nome: 'Preto',        hex: '#171717' },
      { id: 'azul-marinho', nome: 'Azul Marinho', hex: '#1b2a4b' },
    ],
    fotos: { modelo: 'Camiseta básica preta com calça bege no modelo', detalhe1: 'Gola redonda da camiseta básica preta', detalhe2: 'Manga da camiseta básica preta' },
  },
  {
    id: '2601401', ref: '2601401', colecao: 'masculina',
    nome: 'Calça poliamida com elastano bolso faca',
    linhas: ['Calça poliamida', 'com elastano', 'bolso faca'],
    descricao: 'Poliamida com elastano de alta qualidade, bolso faca e caimento slim perfeito. Elegância e conforto do dia a dia.',
    preco: 159.90,
    cores: [
      { id: 'preto',        nome: 'Preto',        hex: '#171717' },
      { id: 'areia',        nome: 'Areia',        hex: '#d9d3c5' },
      { id: 'cinza-escuro', nome: 'Cinza Escuro', hex: '#4b4f5a' },
    ],
    pack: PACK_CALCA,
    fotos: { modelo: 'Calça areia com polo branca no modelo', detalhe1: 'Botão gravado Fatto a Mano na calça preta', detalhe2: 'Bolso faca da calça cinza escuro' },
  },
  {
    id: '2601400', ref: '2601400', colecao: 'masculina',
    nome: 'Calça algodão com elastano bolso faca com ajuste',
    linhas: ['Calça algodão', 'com elastano', 'bolso faca', 'com ajuste'],
    descricao: 'Algodão com elastano de alta qualidade, ajuste lateral e caimento slim perfeito. Elegância e conforto do dia a dia.',
    preco: 169.90,
    cores: [
      { id: 'preto',        nome: 'Preto',        hex: '#171717' },
      { id: 'azul-marinho', nome: 'Azul Marinho', hex: '#1b2a4b' },
      { id: 'kaki',         nome: 'Kaki',         hex: '#dccbb3' },
    ],
    pack: PACK_CALCA,
    fotos: { modelo: 'Calça preta com camisa branca no modelo', detalhe1: 'Botão gravado Fatto a Mano na calça kaki', detalhe2: 'Ajuste lateral da calça azul-marinho' },
  },
];

// Pagina divisoria que abre a colecao masculina (entra antes da primeira peca com colecao: 'masculina')
window.DIVISORIA = {
  rotulo: 'Uniformes corporativos',
  titulo: ['Coleção', 'masculina'],
  ano: '2026',
  texto: 'Alfaiataria masculina com preço de atacado por peça.',
};

// O que aparece em toda ficha no lugar do preco
window.CONSULTA = {
  selo: 'Sob consulta',
  titulo: 'Valores sob consulta',
  texto: 'Projetos desenvolvidos conforme a escolha de tecido, personalização e volume do pedido.',
};

// Capa (abre o catalogo): foto do conjunto off-white e painel creme
window.CAPA = {
  foto: 'capa-conjunto',                 // o conjunto sem a faixa esticada da lateral
  alt: 'Modelo com conjunto de alfaiataria off-white',
  rotulo: 'Uniformes corporativos',
  titulo: ['Coleção feminina', 'e masculina'],
  ano: '2026',
  texto: 'Alfaiataria contemporânea para equipes que se apresentam bem todos os dias.',
  rodape: 'Catálogo de atacado',
};

// Penultima pagina, igual ao PDF
window.PERSONALIZACAO = {
  rotulo: 'Uniformes corporativos',
  titulo: 'Personalização',
  tecnicas: [
    { titulo: 'Bordado',    texto: 'Acabamento elegante e resistente para polos e uniformes corporativos.' },
    { titulo: 'Silk',       texto: 'Estampa de cores vivas, indicada para grandes tiragens.' },
    { titulo: 'Sublimação', texto: 'Personalização colorida para tecidos compatíveis e ações promocionais.' },
    { titulo: 'DTF',        texto: 'Aplicação de logotipos detalhados em tecidos compatíveis.' },
  ],
};

// Ultima pagina, contato
window.FINAL = {
  titulo: 'Vista a sua equipe com a Fatto a Mano',
  texto: 'Conte o tecido, a personalização e o volume do pedido.',
};
