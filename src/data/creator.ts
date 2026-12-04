// ════════════════════════════════════════════════════════════════════════════
//  SEU PORTFÓLIO
//  Este é o único arquivo que você precisa mudar para personalizar o site.
//
//  Regrinhas para não quebrar nada:
//  • Texto fica sempre entre aspas: 'assim'. Se o texto tiver aspas simples
//    dentro (ex.: d'água), use aspas duplas por fora: "pão d'água".
//  • Toda linha de campo termina com vírgula.
//  • true = sim, false = não (sem aspas).
//  • Para esconder uma seção inteira, mude `mostrar` para false.
//  • Seção opcional com a lista vazia [] some sozinha do site.
//
//  Se algo estiver errado, o build mostra uma mensagem em português dizendo
//  onde está o problema (ex.: "Faltou o nome do arquivo do vídeo 3").
// ════════════════════════════════════════════════════════════════════════════
import { defineCreator } from '../lib/schema';

export default defineCreator({
  // ── AJUSTES GERAIS ─────────────────────────────────────────────────────────

  // true mostra uma faixa no topo avisando que o portfólio é de demonstração,
  // com pessoa, marcas e números fictícios. Só serve para o modelo: antes de
  // publicar com o seu nome, tire o que sobrou de exemplo e mude para false
  // (o build não publica o site com o seu nome e esta faixa ligada).
  modoExemplo: false,

  // Endereço do site, ex.: 'https://portfolio-ugc.seunome.workers.dev' ou, com domínio
  // próprio, 'https://www.seunome.com.br'. Aparece na Cloudflare, na página do projeto.
  // Sem ele, a prévia do link no WhatsApp fica sem foto.
  endereco: 'https://portfolio-ugc.helena-abdalla-ugc.workers.dev',

  // Onde ficam os vídeos e as capas:
  //   'local' → na pasta public/videos, junto com o site. Não precisa de cartão nem de
  //             bucket. Limite: cada vídeo com até 24 MB (o "npm run comprimir" já cuida disso).
  //   'r2'    → num bucket do Cloudflare R2. Sem limite de tamanho por vídeo e o site fica
  //             mais leve no GitHub. Precisa ativar o R2 (pede cartão) e preencher urlDosVideos.
  modoDosVideos: 'local',

  // Só no modo 'r2': endereço público do seu bucket no Cloudflare R2.
  // Aparece no painel da Cloudflare em R2 > seu bucket > Settings > Public Development URL.
  // Ex.: 'https://pub-1234567890abcdef.r2.dev'
  urlDosVideos: 'https://pub-SEU-BUCKET.r2.dev',

  // Visual do site. Para comparar, a faixa de demonstração no topo do site tem links para os 5.
  // Opções:
  //   'revista'   → creme e preto, ar de revista impressa
  //   'noite'     → quase preto com rosa-blush, ar de revista de moda
  //   'rosa'      → tons de rosa com ameixa
  //   'terra'     → linho, marrom e verde-oliva, ar natural
  //   'alviverde' → verde e branco de time de futebol, topo verde com fio dourado
  //   'helena'    → paleta da Helena: creme, preto, verde profundo, rosa antigo e sálvia
  tema: 'helena',

  // Opcional: troca as cores do tema. Use o formato '#RRGGBB'.
  // O build confere se o texto continua fácil de ler (contraste) e avisa se não estiver.
  // Ex.: cores: { destaque: '#8A2BE2' },
  cores: {},

  // ── FAIXA DE AVISO ─────────────────────────────────────────────────────────
  // Faixa no alto do site, acima do cabeçalho. Para esconder depois do Natal: mostrar: false.
  aviso: {
    mostrar: true,
    texto: 'Agenda aberta para o Natal',
    botao: 'Reservar minha data',
    mensagem: 'Oi! Vim do seu portfólio e quero reservar uma data para uma campanha de Natal.',
    // 'natal' coloca azevinho, bolas e estrela; 'nenhum' deixa a faixa lisa.
    enfeite: 'natal',
  },

  // ── DÚVIDAS ────────────────────────────────────────────────────────────────
  // Botão com o robô no canto da tela. Abre uma conversa com perguntas prontas;
  // a marca toca na pergunta e vê a resposta. Para pular linha numa resposta, use \n.
  duvidas: {
    mostrar: true,
    botao: 'Dúvidas',
    titulo: 'Dúvidas frequentes',
    mensagem: 'Oi! Tenho uma dúvida sobre o seu serviço UGC.',
    perguntas: [
      {
        pergunta: 'O que é UGC?',
        resposta:
          'UGC (User Generated Content) é conteúdo com cara de "gente de verdade" usando o produto, não de propaganda tradicional. Eu crio vídeos e fotos mostrando a experiência real com a sua marca, e a marca usa esse material nos próprios canais: redes sociais, anúncios, site e e-commerce.',
      },
      {
        pergunta: 'Qual a diferença entre UGC e publi de influenciador?',
        resposta:
          'Na publi, o conteúdo é postado no perfil do influenciador para alcançar o público dele. No UGC, eu produzo e entrego o conteúdo para a marca, que publica onde quiser. Você paga pela produção e pelo direito de uso, não pelo alcance. Se tiver interesse, também posso fazer collab.',
      },
      {
        pergunta: 'Preciso enviar o produto para a gravação?',
        resposta:
          'Sim. A marca precisa enviar o produto ou liberar o acesso ao serviço para que o conteúdo seja gravado com a experiência real. O frete de envio fica por conta da marca.',
      },
      {
        pergunta: 'Preciso mandar um roteiro pronto?',
        resposta:
          'Não é obrigatório. Se a marca já tiver um briefing, eu sigo. Se não tiver, faço um diagnóstico de marketing da marca para definir o formato e os ganchos que fazem mais sentido para o seu objetivo, e envio o roteiro para você aprovar antes da gravação.',
      },
      {
        pergunta: 'Quais formatos de conteúdo você entrega?',
        resposta:
          'Vídeos verticais (Reels, TikTok e Stories) ou YouTube Ads e fotos.\nOs formatos variam de acordo com nosso alinhamento, podendo ser unboxing, review, tutorial, depoimento, "antes e depois" e storytelling. Também posso entregar variações de gancho do mesmo vídeo e CTAs, para você testar o que performa melhor nos anúncios.',
      },
      {
        pergunta: 'Qual é o prazo de entrega?',
        resposta:
          'O prazo é de até 8 dias úteis a partir do recebimento do produto e da aprovação do roteiro. Se você tiver uma data de campanha, me avise no início que conversamos para eu me organizar.',
      },
      {
        pergunta: 'O vídeo vem editado? E se eu quiser ajustes?',
        resposta:
          'Sim, o conteúdo é entregue editado, com cortes, legendas e trilha quando for o caso. Também posso enviar o material bruto, se preferir. Cada entrega inclui até 2 rodadas de ajustes, desde que estejam dentro do briefing aprovado.',
      },
      {
        pergunta: 'Posso usar o conteúdo em anúncios pagos?',
        resposta:
          'Pode! O uso em anúncios (tráfego pago) e o tempo de uso de imagem são combinados no orçamento, por exemplo 3, 6 ou 12 meses. Assim você fica com tudo certinho e sem risco de usar o conteúdo fora do combinado.',
      },
      {
        pergunta: 'Teremos um contrato específico?',
        resposta:
          'Se a marca já trabalha com esse tipo de parceria, podemos usar o contrato de vocês. Se não tiver, eu envio um contrato meu para formalizar as entregas, os prazos e o uso de imagem.',
      },
      {
        pergunta: 'Qual é a forma de pagamento?',
        resposta: 'O pagamento pode ser feito via PIX ou com nota fiscal emitida pelo meu CNPJ.',
      },
    ],
  },

  // ── TOPO ───────────────────────────────────────────────────────────────────
  topo: {
    nome: 'Helena Abdalla',
    // Nome do arquivo da sua foto. A foto vai na pasta src/imagens.
    // Uma foto vertical (em pé) fica melhor. JPG, PNG ou WEBP.
    foto: 'minha-foto.jpeg',
    // Descreva a foto em poucas palavras. É lido em voz alta para pessoas cegas.
    fotoDescricao: 'Helena Abdalla levemente sorrindo, olhando para a câmera',
    // Seu nicho em uma linha. Aparece em letras pequenas acima do nome.
    nicho: 'Tech, Beleza, Moda, Pets e Experiências',
    // Bio curta: 2 ou 3 frases sobre o que você cria.
    bio: 'Criação de vídeos e fotos UGC para transformar seu produto em conteúdos fáceis de assistir. Meu objetivo é levar conversas criativas e sinceras que unam marcas e pessoas.',
    // O que aparece depois do nome, em letras pequenas.
    cargo: 'UGC Creator & Influencer',
    // Frase grande do topo. Cada item é uma linha.
    frase: ['Sua marca.', 'Meu olhar.', 'Conteúdo que conecta.'],
    // Texto logo abaixo da frase. Se ficar vazio, aparece a bio.
    subtitulo: 'Histórias pensadas nos mínimos detalhes para o seu público se ver, se encantar e escolher você.',
    // Nichos da linha "Explore" do cabeçalho. Quando houver vídeos com o mesmo nicho,
    // o link leva direto para eles.
    nichosDoMenu: ['Pet', 'Beleza', 'Moda', 'Tecnologia', 'Experiência', 'Gastronomia'],
    botao: {
      // Texto do botão principal.
      texto: 'Quero um orçamento',
      // Para onde o botão leva: 'whatsapp', 'email' ou 'instagram'.
      // Precisa estar preenchido lá embaixo, em CONTATO.
      abre: 'whatsapp',
    },
  },

  // ── SOBRE MIM ──────────────────────────────────────────────────────────────
  // Logo abaixo do topo: texto à esquerda e um vídeo vertical à direita.
  sobreMim: {
    mostrar: true,
    // Título grande da seção.
    titulo: 'Sobre mim',
    // Opcional: frase pequena acima do título (ex.: 'Prazer, Helena.').
    rotulo: '',
    // Um item por parágrafo.
    paragrafos: [
      'Crio conteúdos UGC e também atuo como influencer. Tenho especialização em Direção de Arte, pela Belas Artes, e MBA em Marketing, pela USP. Minha formação e paixão por criação trazem aos meus vídeos um olhar sensível, crítico e assertivo.',
      'Gosto de explorar como os seus concorrentes se posicionam no mercado, e entender o que tem viralizado e chamado a atenção das pessoas. Criar vídeos e fotos é mais do que um trabalho: é uma paixão unida de diversão.',
    ],
    // Bloco abaixo da linha: um título curto e um texto.
    destaqueTitulo: 'Por que investir em UGC?',
    destaqueTexto: 'As pessoas valorizam experiências que ajudam a tomar decisões. É nesse cenário que o UGC ganha força: por meio de conteúdos criativos e estratégicos, apresento produtos de forma estética e visual, destaco os diferenciais e desperto no consumidor a vontade de conhecer e experimentar.',
    // Vídeo ao lado do texto (arquivo gerado pelo "npm run comprimir", na pasta public/videos).
    video: {
      arquivo: 'criadora-ugc.mp4',
      capa: 'criadora-ugc.jpg',
      descricao: 'Helena Abdalla lendo um livro na frente de uma estante',
    },
  },

  // ── CASES ──────────────────────────────────────────────────────────────────
  // Trabalhos em destaque, com vídeo, prints de métricas e números de resultado.
  // Use só números reais, que você consegue provar (os prints ajudam nisso).
  cases: {
    mostrar: true,
    lista: [
      {
        marca: 'Netflix',
        // Logo em src/imagens (opcional).
        logo: 'netflix-logo.jpg',
        // Use \n para quebrar a linha do título onde quiser.
        titulo: 'Você conhece a\nhistória do brinco?',
        texto: 'A Netflix me convidou para divulgar a série "O lado bom de ser traída". No vídeo, um gancho prende a atenção logo de cara e as cenas conectam histórias de traição do dia a dia, criando identificação com quem assiste.',
        video: {
          arquivo: 'netflix-serie.mp4',
          capa: 'netflix-serie.jpg',
          duracao: '0:42',
          legenda: 'Vídeo · TikTok',
          descricao: 'Vídeo de Helena Abdalla para a série O lado bom de ser traída, da Netflix',
        },
        // Prints de métricas (arquivos em src/imagens).
        imagens: [
          { imagem: 'netflix-1.jpeg', legenda: 'Métricas · TikTok Studio', descricao: 'Print do TikTok Studio com 3,7 milhões de visualizações e 23 mil curtidas' },
          { imagem: 'netflix-2.jpeg', legenda: 'Publicação · TikTok', descricao: 'Print da publicação no TikTok, marcada como parceria paga, com 23,7 mil curtidas' },
        ],
        // Números em destaque, em letra grande.
        metricas: [
          { valor: '+3,7M', legenda: 'de views' },
          { valor: '+23 mil', legenda: 'likes' },
        ],
      },
      {
        marca: 'Zespri',
        logo: 'zespri-logo.jpg',
        // true para logo quadrado com fundo claro: aparece num quadradinho branco.
        logoQuadrado: true,
        titulo: 'Parece doce,\nmas é fruta.',
        texto: 'A Zespri me desafiou a contar a história de quem só lembra da vitamina C quando fica resfriado. O vídeo foi escolhido como entrega destaque pela Pikko Creators, e a marca levou prata no Effie Latam com seus conteúdos.',
        video: {
          arquivo: 'zespri-kiwi.mp4',
          capa: 'zespri-kiwi.jpg',
          duracao: '0:56',
          legenda: 'Vídeo · Kiwi Zespri Vita SunGold',
          descricao: 'Vídeo de Helena Abdalla para o Kiwi Zespri Vita SunGold',
        },
        imagens: [
          { imagem: 'zespri-1.jpeg', legenda: 'Destaque · Pikko Creators', descricao: 'Post da Pikko Creators comemorando a prata da Zespri no Effie Latam, com o vídeo de @lenaabdalla' },
          { imagem: 'feedback-zespri.jpeg', legenda: 'Feedback · 5 estrelas', descricao: 'Avaliação de 5 estrelas da missão, elogiando a narrativa autêntica e a demonstração do produto' },
        ],
        // Título acima dos destaques (se ficar vazio, aparece "Resultados").
        metricasTitulo: 'Reconhecimento',
        metricas: [
          { valor: 'Destaque', legenda: 'entrega escolhida pela Pikko Creators' },
          { valor: 'Prata', legenda: 'para a Zespri no Effie Latam' },
        ],
      },
    ],
  },

  // ── VÍDEOS ─────────────────────────────────────────────────────────────────
  // Para adicionar um vídeo: coloque o arquivo original na pasta videos-originais e rode
  // "npm run comprimir". No modo 'local' ele já salva em public/videos; no modo 'r2', envie
  // os arquivos de videos-prontos para o bucket. Depois copie um bloco { ... } abaixo.
  // A ordem aqui é a ordem no site.
  videos: {
    mostrar: true,
    titulo: 'Vídeos',
    // Opcional: uma frase antes dos vídeos.
    texto: 'Vídeos curtos para anúncio e redes sociais, separados por nicho.',
    // true: os vídeos tocam sem som enquanto aparecem na tela (a marca toca para ouvir).
    // false: ficam parados mostrando a capa até alguém tocar.
    // (Na seção por nicho, os vídeos ficam parados na capa, com o botão de play, até alguém tocar.)
    previaAutomatica: false,
    // Para adicionar: coloque o vídeo original na pasta videos-originais e peça para comprimir.
    // Modelo de bloco:
    // {
    //   arquivo: 'nome-do-video.mp4',
    //   capa: 'nome-do-video.jpg',
    //   marca: 'Nome da marca ou produto',
    //   formato: 'Unboxing',
    //   nicho: 'Beleza',
    //   duracao: '0:15',
    //   autoral: false, // true = gravado sem contrato com a marca
    // },
    // Os nichos aparecem na ordem do menu "Explore" do topo. Um mesmo vídeo pode entrar em
    // mais de um nicho (repita o bloco trocando o nicho).
    lista: [
      // Beleza
      { arquivo: 'beleza-youshine.mp4', marca: 'YouShine', nicho: 'Beleza', duracao: '0:58', autoral: false },
      { arquivo: 'beleza-pele-dove.mp4', marca: 'Dove', nicho: 'Beleza', duracao: '0:52', autoral: false },
      { arquivo: 'beleza-eudora.mp4', marca: 'Eudora', formato: 'Review', nicho: 'Beleza', duracao: '0:40', autoral: false },
      { arquivo: 'beleza-mac-rimel.mp4', marca: 'MAC', nicho: 'Beleza', duracao: '0:54', autoral: false },
      { arquivo: 'beleza-eurora-cabelo-unboxing.mp4', marca: 'Eudora', formato: 'Unboxing', nicho: 'Beleza', duracao: '0:41', autoral: false },
      { arquivo: 'beleza-maquiagem-sheglam.mp4', marca: 'Sheglam', nicho: 'Beleza', duracao: '0:39', autoral: false },
      { arquivo: 'beleza-garnier-skincare.mp4', marca: 'Garnier', nicho: 'Beleza', duracao: '0:43', autoral: false },
      { arquivo: 'beleza-dermachen.mp4', marca: 'Dermachen', nicho: 'Beleza', duracao: '0:46', autoral: false },
      // Moda
      { arquivo: 'moda-roupa-salvatore.mp4', marca: 'Salvatore', nicho: 'Moda', duracao: '0:29', autoral: false },
      { arquivo: 'moda-acessorios-renner.mp4', marca: 'Renner', nicho: 'Moda', duracao: '0:42', autoral: false },
      { arquivo: 'moda-shein-oculos.mp4', marca: 'Shein', formato: 'Óculos', nicho: 'Moda', duracao: '0:33', autoral: false },
      { arquivo: 'moda-shein-fitness.mp4', marca: 'Shein', formato: 'Fitness', nicho: 'Moda', duracao: '0:49', autoral: false },
      { arquivo: 'moda-shein-calcados.mp4', marca: 'Shein', formato: 'Calçados', nicho: 'Moda', duracao: '0:47', autoral: false },
      { arquivo: 'moda-shein.mp4', marca: 'Shein', nicho: 'Moda', duracao: '0:36', autoral: false },
      { arquivo: 'moda-shein-dia-dos-namorados.mp4', marca: 'Shein', formato: 'Dia dos Namorados', nicho: 'Moda', duracao: '0:59', autoral: false },
      // Tecnologia
      { arquivo: 'tecnologia-forest.mp4', marca: 'Forest', nicho: 'Tecnologia', duracao: '0:40', autoral: false },
      { arquivo: 'tecnologia-sem-parar.mp4', marca: 'Sem Parar', nicho: 'Tecnologia', duracao: '0:30', autoral: false },
      { arquivo: 'pet-circulo-pet.mp4', marca: 'Círculo Pet', nicho: 'Tecnologia', duracao: '0:45', autoral: false },
      { arquivo: 'moda-acessorios-renner.mp4', marca: 'Renner', nicho: 'Tecnologia', duracao: '0:42', autoral: false },
      { arquivo: 'experiencia-fk-partners.mp4', marca: 'FK Partners', nicho: 'Tecnologia', duracao: '0:54', autoral: false },
      // Pet
      { arquivo: 'pet-circulo-pet.mp4', marca: 'Círculo Pet', nicho: 'Pet', duracao: '0:45', autoral: false },
      { arquivo: 'pet-pov-ifood.mp4', marca: 'iFood', nicho: 'Pet', duracao: '0:37', autoral: false },
      { arquivo: 'pet-solidarizando.mp4', marca: 'Solidarizando', nicho: 'Pet', duracao: '0:53', autoral: false },
      { arquivo: 'pet-racao-premier-pet.mp4', marca: 'Premier Pet', nicho: 'Pet', duracao: '0:31', autoral: false },
      // Experiência
      { arquivo: 'experiencia-mais-shopping.mp4', marca: 'Mais Shopping', nicho: 'Experiência', duracao: '1:09', autoral: false },
      { arquivo: 'experiencia-party-games.mp4', marca: 'Party Games', nicho: 'Experiência', duracao: '0:58', autoral: false },
      { arquivo: 'experiencia-party-games-segue-o-fluxo.mp4', marca: 'Party Games', formato: 'Segue o fluxo', nicho: 'Experiência', duracao: '0:49', autoral: false },
      { arquivo: 'experiencia-fk-partners.mp4', marca: 'FK Partners', nicho: 'Experiência', duracao: '0:54', autoral: false },
      // Gastronomia (mesmo vídeo do case Zespri)
      { arquivo: 'zespri-kiwi.mp4', marca: 'Zespri', nicho: 'Gastronomia', duracao: '0:56', autoral: false },
      { arquivo: 'gastronomia-naturallis.mp4', marca: 'Naturallis', nicho: 'Gastronomia', duracao: '0:46', autoral: false },
    ],
  },

  // ── MEUS PETS ──────────────────────────────────────────────────────────────
  // Aparecem dentro da seção de vídeos do nicho indicado, para a marca escolher o pet.
  pets: {
    nicho: 'Pet',
    titulo: 'Conheça meus pets',
    lista: [
      { foto: 'pet-gris.jpg', nome: 'Gris', idade: '2 anos', raca: 'SRD' },
      { foto: 'pet-noir.jpg', nome: 'Noir', idade: '8 meses', raca: 'SRD' },
      { foto: 'pet-bento.jpg', nome: 'Bento', idade: '1,5 ano', raca: 'Lhasa Apso' },
      { foto: 'pet-toddy.jpg', nome: 'Toddy', idade: '10 anos', raca: 'Vira-lata' },
    ],
  },

  // ── FOTOS UGC ──────────────────────────────────────────────────────────────
  // Depois dos vídeos, numa faixa rosa clarinho: duas linhas de fotos andando em carrossel.
  // Metade das fotos vai na linha de cima e metade na de baixo (as linhas andam em sentidos opostos).
  fotosUgc: {
    mostrar: true,
    titulo: 'Fotos UGC',
    subtitulo: 'Fotos com estética, prontas para o seu feed, site e anúncio.',
    // As 12 primeiras vão na linha de cima e as 12 seguintes na de baixo. Fotos da mesma sessão
    // (mesma roupa ou mesmo produto) ficam na mesma linha, separadas, para não parecer repetição.
    fotos: [
      // Linha de cima
      { imagem: 'Foto - 21.jpeg', descricao: 'Helena com um hidratante e um sérum Dove' },
      { imagem: 'Foto - 6.jpeg', descricao: 'Helena com um pincel de maquiagem' },
      { imagem: 'Foto - 11.jpeg', descricao: 'Helena de top rosa segurando um batom' },
      { imagem: 'Foto - 7.jpeg', descricao: 'Frasco de óleo de rosa mosqueta Dermachen' },
      { imagem: 'Foto - 13.jpeg', descricao: 'Helena de conjunto estampado ao lado de um carro antigo' },
      { imagem: 'Foto - 25.JPG', descricao: 'Helena guardando um produto na geladeira' },
      { imagem: 'Foto - 9.jpeg', descricao: 'Helena com um lápis de maquiagem' },
      { imagem: 'Foto - 15.jpeg', descricao: 'Bolsa marrom no ombro' },
      { imagem: 'Foto - 8.jpeg', descricao: 'Helena segurando um sérum Dermachen' },
      { imagem: 'Foto - 1.PNG', descricao: 'Helena de blusa vinho mostrando colares' },
      { imagem: 'Foto - 10.jpeg', descricao: 'Helena de óculos escuros com um café gelado' },
      { imagem: 'Foto - 2.PNG', descricao: 'Helena mostrando anéis nas mãos' },
      { imagem: 'Foto -5.jpeg', descricao: 'Helena segurando um frasco de óleo capilar' },
      // Linha de baixo
      { imagem: 'Foto - 22.jpg', descricao: 'Helena segurando a caixa vermelha de um produto' },
      { imagem: 'Foto - 17.jpeg', descricao: 'Bolsa creme franzida na mão' },
      { imagem: 'Foto - 3.jpeg', descricao: 'Helena segurando um pote de creme no banheiro' },
      { imagem: 'Foto - 14.jpeg', descricao: "Helena segurando frascos de L'Oréal Elseve" },
      { imagem: 'Foto - 23.jpg', descricao: 'Helena mostrando a caixa vermelha de um produto' },
      { imagem: 'Foto - 18.jpeg', descricao: 'Bolsa creme franzida em um café' },
      { imagem: 'Foto - 12.jpeg', descricao: 'Mão com anéis azuis' },
      { imagem: 'Foto-26.JPG', descricao: 'Gato em um arranhador ao lado de um celular com um app pet' },
      { imagem: 'Foto - 4.jpeg', descricao: 'Helena mostrando um pote de creme azul' },
      { imagem: 'Foto - 24.jpg', descricao: 'Helena segurando um pote de creme e a caixa vermelha dele' },
      { imagem: 'Foto - 19.jpeg', descricao: 'Helena em um café com a bolsa creme' },
      { imagem: 'Foto - 16.jpeg', descricao: 'Frasco de Elseve na mão, ao ar livre' },
      { imagem: 'Foto - 20.jpeg', descricao: 'Helena de botas rosa com a bolsa' },
    ],
  },

  // ── CAMPANHA SAZONAL ───────────────────────────────────────────────────────
  // Bloco de destaque logo abaixo do topo, com os vídeos marcados com
  // `campanha: 'Black Friday'` (ou o nome que estiver em `nome`).
  // Troque o nome para 'Natal', 'Dia das Mães' etc. Para esconder: mostrar: false.
  // Enquanto estiver ligada, aparece uma faixa no alto do site; nos temas 'revista', 'terra' e 'alviverde', o topo
  // inteiro também fica na cor da campanha (preto, ou a cor escolhida em `cor`).
  campanha: {
    mostrar: false,
    nome: 'Black Friday',
    chamada: 'Agenda aberta para Black Friday',
    texto: 'Ainda tenho datas para gravar conteúdos de Black Friday. Feche agora e receba os vídeos antes da semana da oferta.',
    // Texto do botão (abre o WhatsApp já falando da campanha).
    botao: 'Reservar minha data',
    // Opcional: mensagem que já vem escrita no WhatsApp quando a marca toca no botão.
    // Se não preencher: "Oi! Vi seu portfólio e quero falar sobre Black Friday."
    // mensagemWhatsapp: '',
    // Opcional: cor de fundo do bloco, no formato '#RRGGBB'. Se não preencher, fica preto
    // (combina com Black Friday). Ex.: Natal → cor: '#1F4D36', Dia das Mães → cor: '#7A2E4D'.
    // cor: '',
  },

  // ── DIFERENCIAIS ───────────────────────────────────────────────────────────
  // De 3 a 5 itens curtos.
  diferenciais: {
    mostrar: true,
    titulo: 'Por que trabalhar comigo',
    lista: [
      { titulo: 'Roteiro antes de gravar', texto: 'Mando o roteiro com gancho, demonstração e chamada para a marca aprovar.' },
      { titulo: 'Luz e som caprichados', texto: 'Gravo com luz natural e microfone de lapela. Nada de áudio abafado.' },
      { titulo: 'Duas rodadas de ajuste', texto: 'Ajusto corte, legenda e texto até ficar com a cara da marca.' },
      { titulo: 'Entrega no prazo', texto: 'Combinou, cumpriu. Aviso na hora se algo atrasar do lado de cá.' },
    ],
  },

  // ── MARCAS COM QUEM JÁ TRABALHEI ───────────────────────────────────────────
  // Opcional. Só coloque marcas com quem você realmente trabalhou.
  // Logo é opcional: coloque o arquivo (PNG com fundo transparente fica melhor) em
  // src/imagens e escreva o nome, ex.: logo: 'logo-lumi.png'. Com logo, as marcas aparecem
  // em cartões brancos; sem logo, aparece o nome.
  marcas: {
    mostrar: true,
    titulo: 'Marcas e avaliações',
    destaqueNumero: '+100',
    destaqueTexto: 'marcas trabalhadas.',
    // Os logos aparecem em círculos, andando em carrossel. Para cada um:
    //   fundo: cor do círculo (a mesma do fundo do logo; sem fundo = branco)
    //   ajuste: 'cobrir' para logos redondos ou quadrados coloridos; 'conter' (padrão) para o resto
    //   zoom: aumenta o logo dentro do círculo (1 = normal)
    lista: [
      { nome: 'Netflix', logo: 'marca-1.jpg', fundo: '#000000', zoom: 1.3 },
      { nome: 'Zespri', logo: 'marca-2.jpg' },
      { nome: 'Domidona', logo: 'marca-3.jpg', fundo: '#000000', ajuste: 'cobrir' },
      { nome: 'Solidarizando', logo: 'marca-4.jpg' },
      { nome: 'Naturallis', logo: 'marca-5.jpg', fundo: '#7FB277', zoom: 1.15 },
      { nome: 'Prime Video', logo: 'marca-6.jpg' },
      { nome: 'CCXP', logo: 'marca-7.jpg' },
      { nome: 'Nestlé', logo: 'marca-8.jpg' },
      { nome: 'Shein', logo: 'marca-9.jpg', ajuste: 'cobrir', zoom: 1.35 },
      { nome: 'Sheglam', logo: 'marca-10.jpg', ajuste: 'cobrir', zoom: 1.08 },
      { nome: "L'Oréal Paris Elseve", logo: 'marca-10.png', fundo: '#000000', zoom: 1.15 },
      { nome: 'Garnier', logo: 'marca-11.jpg', zoom: 1.25 },
      { nome: 'Dove', logo: 'marca-12.png' },
      { nome: 'Nivea', logo: 'marca-13.png', ajuste: 'cobrir', zoom: 1.04 },
      { nome: 'G Mais Shopping', logo: 'marca-14.png' },
      { nome: 'Party Games', logo: 'marca-15.jpg' },
      { nome: 'Círculo Pet', logo: 'marca-16.jpg' },
      { nome: 'iFood', logo: 'marca-17.png', fundo: '#FF001B', ajuste: 'cobrir' },
      { nome: 'Salvatore', logo: 'marca-18.jpg', fundo: '#F1EDE2', ajuste: 'cobrir' },
      { nome: 'FK Partners', logo: 'marca-19.jpg', fundo: '#032C6E', ajuste: 'cobrir' },
      { nome: 'YouShine', logo: 'marca-20.jpg', ajuste: 'cobrir', zoom: 1.25 },
      { nome: 'JW Pei', logo: 'marca-21.png' },
      { nome: 'Mercado Livre', logo: 'marca-23.jpg', zoom: 1.35 },
    ],
    // Feedbacks das marcas, abaixo da linha de logos. Para cada um:
    //   marca, texto (opcional), estrelas (1 a 5, opcional), logo (src/imagens) e fundoLogo (cor do círculo)
    // coluna: em qual coluna do mural o cartão fica no computador (1, 2 ou 3). Dentro da coluna, vale a ordem daqui.
    avaliacoes: [
      {
        marca: 'Zespri',
        coluna: 1,
        logo: 'marca-2.jpg',
        estrelas: 5,
        texto: 'Parabéns pelo vídeo! Você construiu uma narrativa excelente, começando com um problema muito real e relatable que prende a atenção na hora. A forma como você apresentou o Kiwi Zespri™ Vita SunGold™ como uma descoberta pessoal foi perfeita e alinhada com a missão, soando autêntica e não como uma propaganda. A demonstração do produto, mostrando o corte, a cor e sua reação ao sabor doce, foi muito eficaz. Você cumpriu todos os objetivos com naturalidade e o resultado foi um conteúdo de alta qualidade, persuasivo e com grande potencial de conexão com o público. Ótimo trabalho!',
      },
      {
        marca: 'Mais Shopping',
        coluna: 2,
        logo: 'marca-14.png',
        estrelas: 5,
        texto: 'Gostamos muito do conteúdo entregue pela Helena. Ela compreendeu com clareza o briefing da campanha e conseguiu traduzi-lo em um material bem alinhado à proposta. Ela também trouxe sugestões que complementaram o conteúdo, além de ter sido pontual com a entrega e acessível para correções. A comunicação foi leve, autêntica e compatível com o público-alvo da campanha.',
      },
      {
        marca: 'YouShine',
        coluna: 2,
        logo: 'marca-20.jpg',
        estrelas: 5,
        texto: 'Muito boa a entrega. Criativa, boa edição e ótimo roteiro. Recomendo!',
      },
      {
        marca: 'Mercado Livre',
        coluna: 3,
        logo: 'marca-23.jpg',
        zoomLogo: 1.45,
        texto: 'A novidade é que o Mercado Livre quer renovar a campanha com você para o mês de Dezembro! O que me diz? Vamos com tudo? Você mandou muito bem nos conteúdos, seguiu o cronograma e prazos certinhos, entendeu o briefing e pegou o jeito rápido! Creio que dessa vez será mais fácil.',
      },
      { marca: 'CCXP', coluna: 3, logo: 'marca-7.jpg', texto: 'Entregou demais com essas fotos!! Amei 😍' },
      { marca: 'Naturallis', coluna: 3, logo: 'marca-5.jpg', fundoLogo: '#7FB277', texto: 'Oii Helena, boa noite!! Ficou ótimo, aprovado :)' },
      { marca: 'Solidarizando', coluna: 2, logo: 'marca-4.jpg', texto: 'Ficou muito bom!!!!' },
      { marca: 'Salvatore', coluna: 1, logo: 'marca-18.jpg', fundoLogo: '#F1EDE2', zoomLogo: 1.3, estrelas: 5 },
    ],
  },

  // ── RESULTADOS ─────────────────────────────────────────────────────────────
  // Opcional. Use só números e depoimentos reais, que você consegue provar.
  // Cada lista pode ficar vazia [] e aquela parte some.
  resultados: {
    mostrar: true,
    titulo: 'O que os vídeos entregaram',
    numeros: [],
    // Prints de métricas: o arquivo vai em src/imagens.
    prints: [],
    depoimentos: [],
  },

  // ── COMO EU TRABALHO ───────────────────────────────────────────────────────
  comoTrabalho: {
    mostrar: true,
    titulo: 'Como eu trabalho',
    prazo: '5 a 7 dias úteis depois de receber o produto',
    incluso: [
      'Roteiro aprovado antes da gravação',
      'Vídeo vertical 9:16 editado, com legenda',
      'Duas rodadas de ajuste',
      'Arquivo sem legenda, se a marca pedir',
    ],
    direitosDeUso: 'Uso orgânico vitalício nas redes da marca. Uso em anúncios pagos por até 4 meses, sem custo extra.',
    // Opcional: uma observação no fim da seção.
    observacao: 'Exclusividade, arquivos brutos e urgência são combinados à parte.',
  },

  // ── VALORES ────────────────────────────────────────────────────────────────
  // Pacotes com preço: a marca decide mais rápido quando já sabe quanto custa.
  // Cada pacote tem um botão que abre o WhatsApp já falando daquele pacote.
  valores: {
    mostrar: true,
    // Frase pequena acima do título.
    rotulo: 'Escolha o seu formato',
    // Use \n para quebrar a linha do título.
    titulo: 'Pacotes &\ninvestimento.',
    // Frase ao lado do título.
    texto: 'Transparência desde o primeiro contato. Não achou o formato ideal? A gente cria junto.',
    // nome: o que a marca recebe. detalhe: um complemento curto (opcional).
    // preco: se ficar vazio, aparece "Sob consulta".
    // Cada pacote aparece como "Pacote 01", "Pacote 02"... na ordem desta lista.
    pacotes: [
      { nome: '1 vídeo', detalhe: '+ 2 fotos', preco: 'R$ 350,00' },
      { nome: '2 vídeos', detalhe: '+ 3 fotos', preco: 'R$ 650,00' },
      { nome: '3 vídeos', detalhe: '+ 5 fotos', preco: 'R$ 950,00' },
    ],
    // Mensagem que abre no WhatsApp quando a marca clica no botão do pacote.
    mensagemPacote: 'Oi! Vim do seu portfólio e quero conversar mais sobre o {pacote}.',
    // Itens vendidos separados.
    tituloAvulsos: 'Outros formatos',
    avulsos: [
      { nome: '1 foto', preco: 'R$ 60,00' },
      { nome: '1 vídeo', preco: 'R$ 300,00' },
    ],
    // Publicações nos seus perfis.
    perfil: {
      titulo: 'No meu perfil',
      itens: [
        { nome: '1 story (até 2 telas) · @helenaabdalla.ugc', preco: 'R$ 150,00' },
        { nome: '1 story (até 2 telas) · @lenaabdalla', preco: 'R$ 400,00' },
        { nome: 'Carrossel com fotos e mini vídeos · @helenaabdalla.ugc', preco: 'R$ 400,00' },
        { nome: 'Collab · @helenaabdalla.ugc', preco: '+ R$ 100,00 no pacote' },
        { nome: 'Collab · @lenaabdalla', preco: '+ R$ 600,00 no pacote' },
      ],
    },
    // Texto do botão de cada pacote.
    botao: 'Quero este pacote',
    // Opcional: uma observação no fim da seção.
    observacao: '',
  },

  // ── CONTATO────────────────────────────────────────────────────────────────
  // Deixe vazio ('') o que você não quiser mostrar.
  contato: {
    // Frase pequena acima do título.
    rotulo: 'Do briefing ao play',
    // Use \n para quebrar a linha do título.
    titulo: 'Vamos dar voz\nà sua marca?',
    // Vídeos curtos (7 segundos, sem som, em loop) espalhados ao lado do texto. Só no computador.
    // A ordem é: esquerda, meio, direita.
    mosaico: [
      { video: 'mosaico-mais-shopping.mp4', capa: 'experiencia-mais-shopping.jpg' },
      { video: 'mosaico-zespri.mp4', capa: 'zespri-kiwi.jpg' },
      { video: 'mosaico-youshine.mp4', capa: 'beleza-youshine.jpg' },
    ],
    texto: 'Conte o que a sua marca precisa e eu transformo em vídeo e foto com estética, estratégia e verdade.',
    whatsapp: {
      // 55 + DDD + número. Pode escrever com espaço ou traço.
      numero: '55 11 94515-2700',
      // Mensagem que já aparece escrita quando a marca abre o WhatsApp.
      mensagem: 'Oi! Vi seu portfólio e quero conversar sobre um conteúdo',
    },
    email: 'helena.abdalla.ugc@gmail.com',
    // Só o perfil, com ou sem @.
    instagram: '@helenaabdalla.ugc',
    tiktok: '@abdallahelena',
    // Opcional: link do mídia kit (https://...) ou um PDF colocado na pasta public (ex.: 'midia-kit.pdf').
    midiaKit: '',
  },

  // ── GOOGLE E COMPARTILHAMENTO ──────────────────────────────────────────────
  // Opcional. Se ficar vazio, o título vira "Nome · Creator UGC de nicho" e a descrição usa a bio.
  seo: {
    titulo: '',
    descricao: '',
  },
});
