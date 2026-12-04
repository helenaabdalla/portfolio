// Os 5 temas prontos. A aluna escolhe um pelo campo `tema` em src/data/creator.ts
// e pode trocar fundo, texto e destaque pelo campo `cores`.
// Para criar um tema novo: copie um bloco de TEMAS, mude o nome e as cores, e adicione
// as fontes em FONTES (o pacote @fontsource precisa estar instalado).

export const FONTES = {
  fraunces: { nome: 'Fraunces', pesos: [400, 600], italico: true, generica: 'serif' },
  dmSerif: { nome: 'DM Serif Display', pesos: [400], italico: true, generica: 'serif' },
  youngSerif: { nome: 'Young Serif', pesos: [400], italico: false, generica: 'serif' },
  bodoni: { nome: 'Bodoni Moda', pesos: [500], italico: true, generica: 'serif' },
  instrumentSans: { nome: 'Instrument Sans', pesos: [400, 600], italico: false, generica: 'sans-serif' },
  inter: { nome: 'Inter', pesos: [400, 600, 500], italico: false, generica: 'sans-serif' },
  figtree: { nome: 'Figtree', pesos: [400, 600], italico: false, generica: 'sans-serif' },
  dmSans: { nome: 'DM Sans', pesos: [400, 600], italico: false, generica: 'sans-serif' },
  barlowCondensed: { nome: 'Barlow Condensed', pesos: [700], italico: true, generica: 'sans-serif' },
  barlow: { nome: 'Barlow', pesos: [400, 600], italico: false, generica: 'sans-serif' },
  // O primeiro peso é o dos títulos (é o que a página pré-carrega).
  montserrat: { nome: 'Montserrat', pesos: [800, 400, 600], italico: false, generica: 'sans-serif' },
  spaceGrotesk: { nome: 'Space Grotesk', pesos: [600, 400, 500, 700], italico: false, generica: 'sans-serif' },
  // Fonte de "código" do tema Helena (Lavanda Lab): etiquetas, números e selos. Carregada em Base.astro.
  jetbrainsMono: { nome: 'JetBrains Mono', pesos: [400, 500], italico: false, generica: 'monospace' },
} as const;

export type ChaveFonte = keyof typeof FONTES;

// peso/caixa/espacamento: como os títulos aparecem. raio: arredondamento dos cantos.
// escala: tamanho dos títulos (fontes largas pedem menos de 1, fontes estreitas mais).
// letra: largura média de uma letra do título (em "em"), usada para o nome nunca sair da tela.
// topoNaCampanha: com a campanha ligada, o cabeçalho e o topo ganham a cor da campanha (preto
// por padrão), emendando com a faixa e o bloco da Black Friday.
// corDoTopo: cabeçalho e topo sempre nessa cor (e a campanha também, se não tiver cor própria).
export const TEMAS = {
  // Creme e preto, sem cor de destaque: elegante e neutro, deixa os vídeos aparecerem.
  revista: {
    fundo: '#F4EFE7', texto: '#161412', destaque: '#161412', titulo: 'fraunces', corpo: 'instrumentSans',
    peso: 400, caixa: 'none', espacamento: '-0.02em', raio: '2px', escala: 1, letra: 0.6, topoNaCampanha: true, corDoTopo: null,
  },
  // Quase preto com rosa-blush e serifa de revista de moda. Beleza de luxo, moda, noite.
  noite: {
    fundo: '#141113', texto: '#F5EDE8', destaque: '#F1B5C1', titulo: 'bodoni', corpo: 'inter',
    peso: 500, caixa: 'none', espacamento: '-0.015em', raio: '6px', escala: 1, letra: 0.63, topoNaCampanha: false, corDoTopo: null,
  },
  // Tons de rosa: fundo rosa-claro, texto ameixa e destaque rosa antigo. Maquiagem, moda, infantil.
  rosa: {
    fundo: '#FBEFF1', texto: '#3D1F2B', destaque: '#9E4A68', titulo: 'youngSerif', corpo: 'figtree',
    peso: 400, caixa: 'none', espacamento: '-0.02em', raio: '20px', escala: 0.86, letra: 0.66, topoNaCampanha: false, corDoTopo: null,
  },
  // Linho, marrom-oliva e verde-oliva. Natural e acolhedor: casa, bem-estar, comida, maternidade.
  terra: {
    fundo: '#F0EBE1', texto: '#2C2A1E', destaque: '#55653A', titulo: 'dmSerif', corpo: 'dmSans',
    peso: 400, caixa: 'none', espacamento: '-0.01em', raio: '14px', escala: 0.95, letra: 0.6, topoNaCampanha: true, corDoTopo: null,
  },
  // Verde e branco de time de futebol: topo verde com fio dourado e títulos condensados em caixa alta.
  alviverde: {
    fundo: '#F4F5F1', texto: '#0E2219', destaque: '#006437', titulo: 'barlowCondensed', corpo: 'barlow',
    peso: 700, caixa: 'uppercase', espacamento: '0.005em', raio: '4px', escala: 1.2, letra: 0.5, topoNaCampanha: true, corDoTopo: '#006437',
  },
  // Aqua, a identidade da Helena (desde 04/12/2026): branco quente, grafite, Pantone Aqua Splash (#85CED1)
  // e rosa #FFC5D3. O destaque em texto é o aqua escuro (#1F7376), porque o Aqua Splash não dá leitura em
  // fundo claro. Títulos em Space Grotesk, texto em Inter, etiquetas e números em JetBrains Mono.
  // Grade pontilhada, cursor piscando e o resto do visual em src/styles/tema-helena.css.
  helena: {
    fundo: '#FFFCFA', texto: '#2D2A32', destaque: '#1F7376', titulo: 'spaceGrotesk', corpo: 'inter',
    peso: 600, caixa: 'none', espacamento: '-0.025em', raio: '14px', escala: 1, letra: 0.62, topoNaCampanha: false, corDoTopo: null,
  },
} as const satisfies Record<
  string,
  {
    fundo: string; texto: string; destaque: string; titulo: ChaveFonte; corpo: ChaveFonte;
    peso: number; caixa: 'none' | 'uppercase'; espacamento: string; raio: string; escala: number; letra: number; topoNaCampanha: boolean; corDoTopo: string | null;
  }
>;

export type NomeTema = keyof typeof TEMAS;

export const variavelDaFonte = (chave: ChaveFonte) => `--fonte-${chave}` as const;
