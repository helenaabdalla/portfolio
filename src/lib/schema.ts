// Regras do arquivo src/data/creator.ts. Tudo o que estiver errado lá vira uma mensagem
// em português no build, dizendo onde está o problema e como resolver.
import { z } from 'astro/zod';
import type { ImageMetadata } from 'astro';
import { existsSync } from 'node:fs';
import { TEMAS } from './temas';

// ── Imagens da pasta src/imagens (procuradas pelo nome, sem diferenciar maiúsculas) ──
const arquivosDeImagem = import.meta.glob<{ default: ImageMetadata }>(
  '/src/imagens/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true },
);
const imagens = new Map(
  Object.entries(arquivosDeImagem).map(([caminho, modulo]) => [caminho.replace('/src/imagens/', '').toLowerCase(), modulo.default]),
);
/** Caminho do arquivo no projeto (ex.: /src/imagens/foto.jpg), para quem precisa ler o arquivo. */
export const caminhoDaImagem = (nome: string) =>
  Object.keys(arquivosDeImagem).find((caminho) => caminho.replace('/src/imagens/', '').toLowerCase() === nome.toLowerCase());
const listaDeImagens = () =>
  imagens.size ? `Arquivos que estão lá: ${[...imagens.keys()].join(', ')}.` : 'A pasta está vazia.';

// ── Peças reutilizáveis ──
// As mensagens com {item} viram, por exemplo, "vídeo 3".
const erro = (faltou: string, errado = faltou) => ({
  error: (iss: { input?: unknown }) => (iss.input === undefined ? faltou : errado),
});
const texto = (faltou: string) =>
  z.string(erro(faltou, `${faltou.replace(/^faltou /, '')} precisa ser um texto entre aspas`)).trim().min(1, { error: faltou, abort: true });
const opcional = z.string(erro('', 'precisa ser um texto entre aspas')).trim().optional();
const sim = (padrao: boolean) => z.boolean(erro('', 'use true (sim) ou false (não), sem aspas')).default(padrao);
const nomeDeArquivo = /^[a-z0-9][a-z0-9._-]*$/i;

const imagem = (oQue: string) =>
  texto(`faltou o nome do arquivo ${oQue}`).transform((nome, ctx) => {
    const encontrada = imagens.get(nome.toLowerCase());
    if (!encontrada) {
      ctx.issues.push({ code: 'custom', input: nome, message: `não achei o arquivo "${nome}" na pasta src/imagens. ${listaDeImagens()}` });
      return z.NEVER;
    }
    return encontrada;
  });

const cor = z
  .string(erro('', 'a cor precisa estar entre aspas, ex.: "#C2361B"'))
  .trim()
  .regex(/^#[0-9a-f]{6}$/i, { error: 'use uma cor no formato #RRGGBB, por exemplo "#C2361B"' })
  .optional();

const perfil = (rede: string, exemplo: string) =>
  opcional.transform((valor, ctx) => {
    if (!valor) return undefined;
    const usuario = valor.replace(/^https?:\/\/[^/]+\//i, '').replace(/^@/, '').replace(/[/?#].*$/, '');
    if (!/^[\w.]+$/.test(usuario)) {
      ctx.issues.push({ code: 'custom', input: valor, message: `o ${rede} parece errado. Use só o perfil, ex.: "${exemplo}"` });
      return z.NEVER;
    }
    return usuario;
  });

const whatsapp = z.strictObject({
  numero: texto('faltou o número do WhatsApp').transform((valor, ctx) => {
    const digitos = valor.replace(/\D/g, '');
    if (digitos.length === 10 || digitos.length === 11)
      ctx.issues.push({ code: 'custom', input: valor, message: `faltou o 55 do Brasil no começo do WhatsApp. Ficaria assim: "55${digitos}"` });
    else if (digitos.length < 12 || digitos.length > 15)
      ctx.issues.push({ code: 'custom', input: valor, message: 'o WhatsApp precisa ter 55 + DDD + número, ex.: "5511987654321"' });
    return digitos;
  }),
  mensagem: z.string().trim().default('Oi! Vi seu portfólio e quero conversar sobre um conteúdo UGC.'),
});

const secao = <T extends z.ZodRawShape>(titulo: string, campos: T) =>
  z.strictObject({ mostrar: sim(true), titulo: z.string().trim().default(titulo), ...campos }).optional();

const video = z
  .strictObject({
    arquivo: texto('faltou o nome do arquivo do {item}').regex(/^[a-z0-9][a-z0-9._-]*\.mp4$/i, {
      error: 'o arquivo do {item} precisa terminar em .mp4 e não pode ter espaço nem acento (use o nome que o "npm run comprimir" gerou, ex.: "rotina-skincare.mp4")',
    }),
    capa: z
      .string()
      .trim()
      .regex(/^[a-z0-9][a-z0-9._-]*\.(jpg|jpeg|png|webp)$/i, { error: 'a capa do {item} precisa ser .jpg, sem espaço nem acento' })
      .optional(),
    marca: texto('faltou a marca ou o produto do {item}'),
    // Opcional: aparece ao lado da marca, embaixo do vídeo (ex.: "Unboxing", "Review").
    formato: opcional,
    duracao: texto('faltou a duração do {item} (ex.: "0:32")').regex(/^\d{1,2}:[0-5]\d$/, {
      error: 'a duração do {item} precisa ser minutos:segundos, ex.: "0:32"',
    }),
    autoral: z.boolean(
      erro(
        'faltou dizer se o {item} é autoral: true = gravado por conta própria, sem contrato; false = trabalho feito para a marca',
        'o campo "autoral" do {item} precisa ser true ou false, sem aspas',
      ),
    ),
    nicho: opcional,
    campanha: opcional,
  })
  .transform((v) => ({ ...v, capa: v.capa || v.arquivo.replace(/\.mp4$/i, '.jpg') }));

// ── O arquivo inteiro ──
export const esquema = z
  .strictObject({
    modoExemplo: sim(false),
    endereco: z
      .string()
      .trim()
      .regex(/^(https:\/\/[^\s/]+\.[^\s/]+\/?)?$/, { error: 'o endereço do site precisa começar com https://, ex.: "https://portfolio-ugc.seunome.workers.dev"' })
      .default(''),
    modoDosVideos: z.enum(['local', 'r2'], { error: 'o modo dos vídeos precisa ser "local" ou "r2"' }).default('local'),
    urlDosVideos: z.string(erro('', 'a URL dos vídeos precisa estar entre aspas')).trim().default(''),
    tema: z.enum(Object.keys(TEMAS) as [keyof typeof TEMAS], {
      error: `o tema precisa ser um destes: ${Object.keys(TEMAS).map((t) => `"${t}"`).join(', ')}`,
    }),
    cores: z.strictObject({ fundo: cor, texto: cor, destaque: cor }).default({}),

    topo: z.strictObject({
      nome: texto('faltou o seu nome'),
      foto: imagem('da foto'),
      fotoDescricao: texto('faltou descrever a foto em poucas palavras (é lida em voz alta para pessoas cegas)'),
      nicho: texto('faltou o nicho em uma linha (ex.: "Skincare, casa e rotina")'),
      bio: texto('faltou a bio curta'),
      // Opcionais do topo: o que vem depois do nome (ex.: "UGC Creator"), a frase grande
      // (uma linha por item), o texto abaixo dela e os nichos do menu do cabeçalho.
      cargo: opcional,
      frase: z.array(z.string().trim().min(1), erro('', 'a frase precisa ser uma lista entre colchetes [ ], uma linha por item')).default([]),
      subtitulo: opcional,
      nichosDoMenu: z.array(z.string().trim().min(1), erro('', 'os nichos do menu precisam ser uma lista entre colchetes [ ]')).default([]),
      botao: z
        .strictObject({
          texto: z.string().trim().default('Quero um orçamento'),
          abre: z.enum(['whatsapp', 'email', 'instagram'], { error: 'o botão pode abrir "whatsapp", "email" ou "instagram"' }).default('whatsapp'),
        })
        .prefault({}),
    }),

    sobreMim: secao('Sobre mim', {
      rotulo: opcional,
      paragrafos: z.array(texto('o {item} está vazio')).default([]),
      destaqueTitulo: opcional,
      destaqueTexto: opcional,
      video: z
        .strictObject({
          arquivo: texto('faltou o nome do arquivo do vídeo').regex(/^[a-z0-9][a-z0-9._-]*\.mp4$/i, {
            error: 'o arquivo do vídeo precisa terminar em .mp4 e não pode ter espaço nem acento (use o nome que o "npm run comprimir" gerou)',
          }),
          capa: opcional,
          descricao: texto('faltou descrever o vídeo em poucas palavras (é lido em voz alta para pessoas cegas)'),
        })
        .optional(),
    }),

    // Seus pets: aparecem dentro da seção de vídeos do nicho escolhido (ex.: 'Pet'),
    // para a marca conhecer e escolher com qual pet quer o conteúdo.
    pets: z
      .strictObject({
        nicho: texto('faltou dizer em qual nicho os pets aparecem (ex.: "Pet")'),
        titulo: opcional,
        lista: z
          .array(
            z.strictObject({
              foto: imagem('da foto do pet'),
              nome: texto('faltou o nome do pet'),
              idade: opcional,
              raca: opcional,
            }),
          )
          .default([]),
      })
      .optional(),

    // Faixa de aviso no alto do site, acima do cabeçalho (ex.: agenda de Natal).
    aviso: z
      .strictObject({
        mostrar: sim(true),
        texto: texto('faltou o texto da faixa de aviso'),
        botao: z.string().trim().default('Reservar minha data'),
        // Mensagem que já aparece escrita no WhatsApp quando a marca toca no botão.
        mensagem: opcional,
        // Enfeites da faixa: 'natal' (azevinho, bolas e estrela) ou 'nenhum'.
        enfeite: z.enum(['natal', 'nenhum'], { error: 'o enfeite da faixa precisa ser "natal" ou "nenhum"' }).default('nenhum'),
      })
      .optional(),

    // Botão "Dúvidas" no canto da tela, que abre uma conversa com perguntas prontas.
    duvidas: z
      .strictObject({
        mostrar: sim(true),
        botao: z.string().trim().default('Dúvidas'),
        titulo: z.string().trim().default('Dúvidas frequentes'),
        // Mensagem que já aparece escrita no WhatsApp ao tocar em "Chamar no WhatsApp".
        mensagem: opcional,
        perguntas: z
          .array(
            z.strictObject({
              pergunta: texto('faltou o texto da pergunta'),
              resposta: texto('faltou a resposta da pergunta'),
            }),
          )
          .default([]),
      })
      .optional(),

    fotosUgc: secao('Fotos UGC', {
      subtitulo: opcional,
      // Fotos da pasta src/imagens. Metade vai na linha de cima, metade na de baixo.
      fotos: z
        .array(z.strictObject({ imagem: imagem('da foto'), descricao: texto('faltou descrever a foto em poucas palavras (é lido em voz alta para pessoas cegas)') }))
        .default([]),
    }),

    cases: secao('Cases', {
      lista: z
        .array(
          z.strictObject({
            marca: texto('faltou a marca do {item}'),
            logo: imagem('do logo').optional(),
            logoQuadrado: sim(false),
            titulo: texto('faltou o título do {item}'),
            texto: opcional,
            video: z
              .strictObject({
                arquivo: texto('faltou o nome do arquivo do vídeo do {item}').regex(/^[a-z0-9][a-z0-9._-]*\.mp4$/i, {
                  error: 'o vídeo do {item} precisa terminar em .mp4 e não pode ter espaço nem acento (use o nome que o "npm run comprimir" gerou)',
                }),
                capa: opcional,
                duracao: opcional,
                legenda: opcional,
                descricao: texto('faltou descrever o vídeo do {item} em poucas palavras (é lido em voz alta para pessoas cegas)'),
              })
              .optional(),
            imagens: z
              .array(
                z.strictObject({
                  imagem: imagem('da imagem do case'),
                  legenda: opcional,
                  descricao: texto('faltou descrever a imagem do case em poucas palavras (é lido em voz alta para pessoas cegas)'),
                }),
              )
              .default([]),
            metricasTitulo: opcional,
            metricas: z.array(z.strictObject({ valor: texto('faltou o valor da métrica'), legenda: texto('faltou a legenda da métrica') })).default([]),
          }),
        )
        .default([]),
    }),

    videos: secao('Vídeos', {
      texto: opcional,
      previaAutomatica: sim(true),
      lista: z.array(video, erro('', 'a lista de vídeos precisa estar entre colchetes [ ]')).default([]),
    }),

    campanha: z
      .strictObject({
        mostrar: sim(true),
        nome: texto('faltou o nome da campanha (ex.: "Black Friday")'),
        chamada: texto('faltou a chamada da campanha (ex.: "Agenda aberta para Black Friday")'),
        texto: opcional,
        botao: z.string().trim().default('Reservar minha data'),
        mensagemWhatsapp: opcional,
        cor,
      })
      .optional(),

    diferenciais: secao('Por que trabalhar comigo', {
      lista: z
        .array(z.strictObject({ titulo: texto('faltou o título do {item}'), texto: texto('faltou o texto do {item}') }))
        .max(5, { error: 'coloque no máximo 5 diferenciais' })
        .refine((l) => l.length === 0 || l.length >= 3, { error: 'coloque de 3 a 5 diferenciais' })
        .default([]),
    }),

    marcas: secao('Marcas com quem já trabalhei', {
      // Número grande e o texto ao lado dele (ex.: "+100" e "marcas trabalhadas.").
      destaqueNumero: opcional,
      destaqueTexto: opcional,
      lista: z
        .array(
          z.strictObject({
            nome: texto('faltou o nome da {item}'),
            logo: imagem('do logo').optional(),
            // Cor de fundo do círculo (padrão: branco). Use a mesma cor do fundo do logo.
            fundo: cor,
            // 'conter': o logo inteiro dentro do círculo, com folga. 'cobrir': o logo preenche o círculo
            // (bom para logos que já são redondos ou quadrados de fundo colorido).
            ajuste: z.enum(['conter', 'cobrir'], { error: 'o ajuste do logo precisa ser "conter" ou "cobrir"' }).default('conter'),
            // Aumenta o logo dentro do círculo (1 = normal, 1.2 = 20% maior).
            zoom: z.number(erro('', 'o zoom precisa ser um número, ex.: 1.2')).min(0.5).max(2).default(1),
          }),
        )
        .default([]),
      // Feedbacks das marcas (aparecem abaixo da linha de logos quando houver algum).
      avaliacoes: z
        .array(
          z.strictObject({
            // Texto do feedback (opcional: uma avaliação pode ter só as estrelas).
            texto: opcional,
            autor: opcional,
            marca: opcional,
            // Logo da marca (arquivo em src/imagens) e a cor do círculo dele.
            logo: imagem('do logo').optional(),
            fundoLogo: cor,
            // Aumenta o logo dentro do círculo (1 = normal, 1.3 = 30% maior).
            zoomLogo: z.number(erro('', 'o zoom do logo precisa ser um número, ex.: 1.3')).min(0.5).max(2).default(1),
            // Em qual coluna do mural o cartão aparece no computador (1, 2 ou 3).
            coluna: z.union([z.literal(1), z.literal(2), z.literal(3)], erro('', 'a coluna precisa ser 1, 2 ou 3')).optional(),
            // Nota de 1 a 5 (opcional).
            estrelas: z.number(erro('', 'as estrelas precisam ser um número de 1 a 5')).int().min(1).max(5).optional(),
          }),
        )
        .default([]),
    }),

    resultados: secao('Resultados', {
      numeros: z.array(z.strictObject({ valor: texto('faltou o valor do {item} (ex.: "1,2 mi")'), legenda: texto('faltou a legenda do {item}') })).default([]),
      prints: z.array(z.strictObject({ imagem: imagem('do print'), legenda: texto('faltou a legenda do {item}') })).default([]),
      depoimentos: z
        .array(z.strictObject({ texto: texto('faltou o texto do {item}'), autor: texto('faltou quem disse o {item}'), marca: opcional }))
        .default([]),
    }),

    comoTrabalho: secao('Como eu trabalho', {
      prazo: opcional,
      incluso: z.array(texto('o {item} está vazio')).default([]),
      direitosDeUso: opcional,
      observacao: opcional,
    }),

    valores: secao('Pacotes e valores', {
      // Frase pequena acima do título (opcional).
      rotulo: opcional,
      texto: opcional,
      // Mensagem do WhatsApp de cada pacote. {pacote} vira "Pacote 01", "Pacote 02"...
      mensagemPacote: z.string().trim().default('Oi! Vim do seu portfólio e quero conversar mais sobre o {pacote}.'),
      // Título da lista de itens avulsos (abaixo dos pacotes).
      tituloAvulsos: z.string().trim().default('Outros formatos'),
      // Opcional: segunda lista ao lado dos avulsos (ex.: publicações no seu perfil).
      perfil: z
        .strictObject({
          titulo: texto('faltou o título da lista do perfil'),
          itens: z.array(z.strictObject({ nome: texto('faltou o nome do item do perfil'), preco: texto('faltou o preço do item do perfil') })).default([]),
        })
        .optional(),
      pacotes: z
        .array(
          z.strictObject({
            nome: texto('faltou o nome do {item}'),
            detalhe: opcional,
            preco: opcional,
            descricao: opcional,
            etiqueta: opcional,
          }),
        )
        .default([]),
      avulsos: z
        .array(z.strictObject({ nome: texto('faltou o nome do {item}'), preco: texto('faltou o preço do {item}') }))
        .default([]),
      botao: z.string().trim().default('Quero este pacote'),
      observacao: opcional,
    }),

    contato: z.strictObject({
      // Frase pequena acima do título (opcional).
      rotulo: opcional,
      // Use \n para quebrar a linha do título onde quiser.
      titulo: z.string().trim().default('Vamos criar juntos?'),
      // Opcional: até 3 vídeos curtos (sem som, em loop) espalhados ao lado do texto, no computador.
      // video: o trecho curto; capa: a imagem mostrada enquanto ele carrega. Os dois na pasta public/videos.
      mosaico: z
        .array(
          z.strictObject({
            video: z
              .string()
              .trim()
              .refine((nome) => existsSync(`public/videos/${nome}`), { error: 'não achei esse vídeo do mosaico na pasta public/videos' }),
            capa: z
              .string()
              .trim()
              .refine((nome) => existsSync(`public/videos/${nome}`), { error: 'não achei essa capa do mosaico na pasta public/videos' }),
          }),
        )
        .max(3, { error: 'coloque no máximo 3 vídeos no mosaico' })
        .default([]),
      texto: opcional,
      whatsapp: whatsapp.optional(),
      email: z
        .union([z.literal(''), z.email({ error: 'o e-mail parece errado (ex.: "nome@gmail.com")' })], erro('', 'o e-mail parece errado'))
        .optional(),
      instagram: perfil('Instagram', '@seuperfil'),
      tiktok: perfil('TikTok', '@seuperfil'),
      midiaKit: opcional.refine((v) => !v || /^https:\/\//.test(v) || existsSync(`public/${v}`), {
        error: 'o mídia kit precisa ser um link https:// ou um arquivo que esteja na pasta public (ex.: "midia-kit.pdf")',
      }),
    }),

    seo: z.strictObject({ titulo: opcional, descricao: opcional }).default({}),
  })
  .superRefine((c, ctx) => {
    if (c.modoDosVideos === 'r2' && !/^https:\/\/\S+$/.test(c.urlDosVideos))
      ctx.addIssue({
        code: 'custom',
        path: ['urlDosVideos'],
        message: c.urlDosVideos
          ? 'a URL dos vídeos precisa começar com https://, ex.: "https://pub-1234abcd.r2.dev"'
          : 'no modo "r2" é preciso preencher a URL do bucket, ex.: "https://pub-1234abcd.r2.dev"',
      });
    const destino = c.topo.botao.abre;
    if (!c.contato[destino])
      ctx.addIssue({ code: 'custom', path: ['topo', 'botao', 'abre'], message: `o botão abre o ${destino}, mas ele não foi preenchido em Contato` });
    if (!c.contato.whatsapp && !c.contato.email && !c.contato.instagram && !c.contato.tiktok)
      ctx.addIssue({ code: 'custom', path: ['contato'], message: 'preencha pelo menos uma forma de contato (WhatsApp, e-mail, Instagram ou TikTok)' });
  });

/** Usado em src/data/creator.ts: só dá o autocompletar e a checagem de tipos. */
export const defineCreator = (conteudo: z.input<typeof esquema>) => conteudo;
export type Conteudo = z.output<typeof esquema>;

// ── Mensagens de erro em português ──
const SECOES: Record<string, string> = {
  modoExemplo: 'Modo exemplo', endereco: 'Endereço do site', modoDosVideos: 'Modo dos vídeos', urlDosVideos: 'URL dos vídeos',
  tema: 'Tema', cores: 'Cores',
  topo: 'Topo', aviso: 'Faixa de aviso', duvidas: 'Dúvidas', pets: 'Pets', sobreMim: 'Sobre mim', fotosUgc: 'Fotos UGC', cases: 'Cases', videos: 'Vídeos', campanha: 'Campanha', diferenciais: 'Diferenciais', marcas: 'Marcas',
  resultados: 'Resultados', comoTrabalho: 'Como trabalho', valores: 'Valores', contato: 'Contato', seo: 'SEO',
};
const ITENS: Record<string, string> = {
  'videos.lista': 'vídeo', 'sobreMim.paragrafos': 'parágrafo', 'cases.lista': 'case', 'fotosUgc.fotos': 'foto', 'diferenciais.lista': 'diferencial', 'marcas.lista': 'marca', 'marcas.avaliacoes': 'avaliação',
  'resultados.numeros': 'número', 'resultados.prints': 'print', 'resultados.depoimentos': 'depoimento',
  'comoTrabalho.incluso': 'item do "incluso"', 'valores.pacotes': 'pacote', 'valores.avulsos': 'item avulso',
};
const TIPOS: Record<string, string> = {
  string: 'um texto entre aspas', boolean: 'true ou false, sem aspas', array: 'uma lista entre colchetes [ ]',
  object: 'um bloco entre chaves { }', number: 'um número',
};

/** Mensagem genérica para o que não tem mensagem própria no esquema. */
export function mensagemPadrao(iss: z.core.$ZodRawIssue): string | undefined {
  switch (iss.code) {
    case 'invalid_type':
      return iss.input === undefined ? 'faltou preencher' : `está no formato errado (esperava ${TIPOS[iss.expected] ?? iss.expected})`;
    case 'unrecognized_keys':
      return `não conheço o campo ${iss.keys.map((k) => `"${k}"`).join(', ')}. Confira se o nome está escrito certo`;
    case 'too_small':
      return iss.origin === 'array' ? `precisa ter pelo menos ${iss.minimum} item(ns)` : 'não pode ficar vazio';
    case 'too_big':
      return iss.origin === 'array' ? `pode ter no máximo ${iss.maximum} itens` : 'está grande demais';
    case 'invalid_value':
      return `precisa ser um destes: ${iss.values.map((v) => JSON.stringify(v)).join(', ')}`;
    case 'invalid_format':
      return 'está no formato errado';
  }
}

const maiuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Transforma o caminho do erro (ex.: videos.lista[2].arquivo) num lugar legível ("Vídeo 3"). */
export function explicar(caminho: PropertyKey[], mensagem: string) {
  const indice = caminho.findIndex((parte) => typeof parte === 'number');
  const item = indice > 0 ? `${ITENS[caminho.slice(0, indice).join('.')] ?? 'item'} ${(caminho[indice] as number) + 1}` : undefined;
  if (mensagem.includes('{item}')) return maiuscula(mensagem.replaceAll('{item}', item ?? 'item')) + '.';
  const secaoNome = SECOES[String(caminho[0])] ?? 'Arquivo';
  const campo = caminho.slice(indice > 0 ? indice + 1 : 1).filter((p) => typeof p === 'string').join('.');
  const lugar = item ? `${secaoNome} › ${maiuscula(item)}` : secaoNome;
  return `${lugar}${campo ? ` (campo "${campo}")` : ''}: ${mensagem.replace(/\.$/, '')}.`;
}
