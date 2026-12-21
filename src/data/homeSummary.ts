import type { CategoryId } from '../utils/links.ts';
import type { ProductImageMeta } from './catalog.ts';

export interface HomeGuideCard {
  slug: string;
  category: CategoryId;
  shortTitle: string;
  title: string;
  directAnswer: string;
  indexStatus: 'complete' | 'pending';
  productCount: number;
}

export interface HomeFeaturedYosaka {
  slug: string;
  title: string;
  heroVerdict: string;
  productName: string;
  image: ProductImageMeta;
  priceRange: string;
  collectedAtBr: string;
  rating: string;
  totalRatings: number;
}

export interface HomeOtherArticleCard {
  slug: string;
  category: CategoryId;
  shortTitle: string;
  subtitle: string;
  image?: ProductImageMeta;
}

export interface HomeLandingPageCard {
  offerId: string;
  path: string;
  category: CategoryId;
  shortTitle: string;
  priceRange: string;
  subtitle: string;
  image: ProductImageMeta;
}

export const HOME_GUIDE_CARDS: HomeGuideCard[] = [
  {
    slug: 'rocadeiras-a-gasolina',
    category: 'rocadeiras-gasolina',
    shortTitle: 'Roçadeiras a Gasolina',
    title: 'Roçadeiras a Gasolina para Sítio e Chácara: Comparativo Técnico',
    directAnswer:
      'Para manutenção periódica de capim alto, braquiária e limpeza de cercas em chácaras de até 2 hectares, modelos laterais 2 tempos entre 43cc e 63cc atendem com menor peso operacional. Kits multifuncionais com motopoda (como Yosaka 63cc, já auditada, e Knakasaki 75cc) concentram roçada e poda leve em um único motor, exigindo atenção redobrada ao aperto da haste bipartida e à conferência de peças na entrega.',
    indexStatus: 'pending',
    productCount: 6,
  },
  {
    slug: 'motosserras-a-gasolina',
    category: 'motosserras-gasolina',
    shortTitle: 'Motosserras a Gasolina',
    title: 'Motosserras a Gasolina para Sítio: Poda, Lenha e Corte Rural',
    directAnswer:
      'Para podas em pomar, galhos caídos e lenha leve no sítio, modelos leves de entrada (como Husqvarna 120 35cc sabre 14" e Stihl MS 162) oferecem melhor controle com menor peso. Já o corte de toras grossas e desdobro frequente pede sabres de 18" a 20" com motores acima de 50cc (Toyama TCS58H, Mestri 52cc ou Husqvarna 61).',
    indexStatus: 'pending',
    productCount: 5,
  },
  {
    slug: 'cortadores-e-tratores-de-grama',
    category: 'cortadores-grama',
    shortTitle: 'Cortadores e Tratores de Grama',
    title: 'Cortadores e Tratores de Grama a Gasolina: Comparativo para Sítios',
    directAnswer:
      'Para gramados ao redor da sede até ~1.000 m², carrinhos 4T de 4 HP com recolhedor mantêm o pátio limpo. Entre 1.500 m² e 4.000 m² ou em declives suaves, modelos de 6,5 HP a 7,5 HP com tração nas rodas reduzem muito o esforço; acima de 5.000 m², o trator dirigível de 107 cm economiza horas.',
    indexStatus: 'pending',
    productCount: 6,
  },
  {
    slug: 'pulverizadores-rurais',
    category: 'pulverizadores',
    shortTitle: 'Pulverizadores Rurais',
    title: 'Pulverizadores Rurais: Comparativo Entre Manuais, Compressão Prévia e Elétricos 12V',
    directAnswer:
      'Para mudas, vasos e horta pequena perto da sede, o pulverizador de compressão prévia de 2 L (Vonder) evita peso nas costas. Em pomares domésticos que pedem carga mais leve, modelos de 10 L a 12 L equilibram autonomia e ergonomia; já em rotina frequente de pomar e pasto, o costal elétrico 20 L a bateria 12V (Brudden SS20B) elimina o bombeamento manual.',
    indexStatus: 'pending',
    productCount: 5,
  },
  {
    slug: 'bombas-pressurizadoras',
    category: 'bombas-pressurizadoras',
    shortTitle: 'Bombas Pressurizadoras',
    title: 'Bombas Pressurizadoras para Sede Rural e Chácaras: Comparativo Técnico',
    directAnswer:
      'Em casas de sítio onde a caixa d’água fica baixa, bombas compactas de 120 W (Tssaper TBFL120 ou Komeco TP 40 G4) reforçam 1 ou 2 pontos próximos com pouco ruído. Para múltiplos banheiros ou torneiras simultâneas, suba para a faixa de 320 W a 1/2 CV (JST P300 com 15 mca / 3.400 L/h máx., Foxlux 360W ou Vonder).',
    indexStatus: 'pending',
    productCount: 5,
  },
  {
    slug: 'bombas-submersas',
    category: 'bombas-submersas',
    shortTitle: 'Bombas Submersas e Submersíveis',
    title: 'Bombas Submersas e Submersíveis para Poço e Drenagem Rural',
    directAnswer:
      'Cada captação exige um tipo diferente: poços tubulares estreitos pedem bomba caneta (JST2 2,5" 1/4 HP até 32 m nominais); poço caipira ou cisterna limpa usa bomba vibratória (Megbombas 2100 320 W unificada); já enxurradas e reservatórios com sólidos leves exigem bomba submersível de drenagem (TOHWPEF 1200W com boia).',
    indexStatus: 'pending',
    productCount: 3,
  },
  {
    slug: 'cerca-eletrica-rural',
    category: 'cerca-eletrica',
    shortTitle: 'Cerca Elétrica Rural',
    title: 'Eletrificadores e Centrais de Cerca Elétrica Rural: Guia Comparativo',
    directAnswer:
      'Para horta e piquetes curtos junto da tomada, o Fortek EF400 entrega 0,52 J acumulados e 0,41 J liberados (não serve para placa solar). Pastos extensos exigem reserva nominal maior e aterramento bem feito. Já a central JFL ECR-18 Plus é predial/residencial com sirene — fora de escopo para contenção de gado.',
    indexStatus: 'pending',
    productCount: 6,
  },
  {
    slug: 'geradores-e-estacoes-de-energia',
    category: 'geradores-energia',
    shortTitle: 'Geradores e Estações de Energia',
    title: 'Geradores a Gasolina e Estações de Energia Portáteis para Sítios',
    directAnswer:
      'Para manter geladeira e freezer durante apagões no sítio, geradores 4T bivolt com 3,0 kW nominais / 3,1 kW máximos (como o Toyama TG3100CXR unificado) oferecem reserva segura de partida. Para silêncio total dentro de casa com internet e notebooks, escolha a estação portátil Bluetti 320Wh/600W. O modelo 24V para caminhão/motorhome fica sinalizado fora de escopo AC residencial.',
    indexStatus: 'pending',
    productCount: 5,
  },
];

export const HOME_FEATURED_YOSAKA: HomeFeaturedYosaka = {
  slug: 'rocadeira-2t-aparador-motopoda',
  title: 'Roçadeira 2 Tempos a Gasolina Aparador + Motopoda Yosaka 63cc: quando o kit compensa?',
  heroVerdict:
    'O kit Yosaka 63cc atende chácaras de até 1,5 ha que alternam roçada ao redor de cercas e poda eventual de galhos com um único motor. Compensa no uso mensal pela referência de R$ 757,15, desde que você valide divergências de ficha ao abrir a caixa e respeite aperto e mistura 25:1.',
  productName: 'Roçadeira 2 Tempos a Gasolina Aparador + Motopoda Yosaka 63cc',
  image: {
    src: '/images/produtos/rocadeira-2t-aparador-motopoda-yosaka-63cc.webp',
    alt: 'Roçadeira 2 tempos a gasolina Yosaka 63cc com haste bipartida, ponteira de motopoda acoplável, lâminas e carretel para sítio e chácara',
    width: 575,
    height: 600,
    sourceNote: 'Imagem oficial do anúncio principal (arquivo local versionado).',
  },
  priceRange: 'R$ 757,15',
  collectedAtBr: '20/12/2026',
  rating: '4,3 de 5',
  totalRatings: 249,
};

export const HOME_OTHER_ARTICLES: HomeOtherArticleCard[] = [
  {
    slug: 'rocadeira-knakasaki-75cc-motopoda',
    category: 'rocadeiras-gasolina',
    shortTitle: 'Roçadeira Knakasaki 75cc + Motopoda',
    subtitle:
      'Preço de referência R$ 620,30 (20/12/2026), 659 avaliações registradas e alertas sobre motopoda faltante e divergências de peso/modelo — leitura crítica e loja em verificação.',
    image: {
      src: '/images/produtos/rocadeira-knakasaki-75cc-motopoda.webp',
      alt: 'Roçadeira a gasolina 75cc 3.6hp Knakasaki com motopoda, lâmina 3 pontas, carretel de nylon, dosador, chaves, vela e cinto de sustentação',
      width: 600,
      height: 597,
      sourceNote: 'Imagem oficial do anúncio principal no Mercado Livre (arquivo local versionado).',
    },
  },
  {
    slug: 'bomba-pressurizadora-jst-p300-320w',
    category: 'bombas-pressurizadoras',
    shortTitle: 'Bomba Pressurizadora JST P300 320W',
    subtitle:
      'Modelo com 15 mca e 3.400 L/h máximos declarados e filtro indispensável na entrada; nota 4,7 no cartão (+10 mil vendidos) e auditoria de comentários/preço pendente.',
  },
  {
    slug: 'bomba-pressurizadora-tssaper-tbfl120-120w',
    category: 'bombas-pressurizadoras',
    shortTitle: 'Pressurizadora Tssaper TBFL120 120W',
    subtitle:
      'Modelo unificado (duas ofertas cadastradas no catálogo) de 120W e 1.600 L/h declarados; varredura de foto, avaliações, preço e vendedor ainda pendente.',
  },
  {
    slug: 'bomba-submersa-caneta-jst2-1-4hp',
    category: 'bombas-submersas',
    shortTitle: 'Bomba Caneta JST2 2,5" 1/4HP',
    subtitle:
      'Bomba cilíndrica de 2,5" para poços tubulares estreitos com até 32 m nominais; varredura completa de anúncio, preço, loja e avaliações ainda pendente.',
  },
  {
    slug: 'gerador-toyama-tg3100cxr-3-1kw',
    category: 'geradores-energia',
    shortTitle: 'Gerador Toyama TG3100CXR 3,1 kW',
    subtitle:
      'Modelo unificado (2 ofertas no catálogo) com 3 kW nominais, 3,1 kW máximos, garantia de 6 meses e nota 4,8 preliminar (72 avaliações); falta ler comentários críticos, preço e loja.',
  },
  {
    slug: 'eletrificador-cerca-fortek-ef400-2-2km',
    category: 'cerca-eletrica',
    shortTitle: 'Eletrificador Fortek EF400 2,2 km',
    subtitle:
      'Dados coletados mostram 0,52 J acumulados, 0,41 J liberados, divergência 2,2 km vs 40 km e incompatibilidade com placa solar; foto, preço e avaliações pendentes.',
  },
  {
    slug: 'eletrificador-cerca-fortek-40km',
    category: 'cerca-eletrica',
    shortTitle: 'Eletrificador Fortek 40 km 127/220V',
    subtitle:
      'Eletrificador rural bivolt 127/220V de 40 km nominais para pastagem; energia em Joules, foto, preço, loja e avaliações ainda pendentes de varredura.',
  },
];

export const HOME_LANDING_PAGES: HomeLandingPageCard[] = [
  {
    offerId: 'rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina',
    path: '/manutencao/rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina/',
    category: 'rocadeiras-gasolina',
    shortTitle: 'Roçadeira Nakasaki 2T 78cc 3,8HP',
    priceRange: 'R$ 567,30',
    subtitle:
      'Alta cilindrada declarada (78cc / 3,8HP) para mato alto e capoeira densa. Preço de referência de 20/12/2026 e checklist do anúncio.',
    image: {
      src: '/images/produtos/rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina.webp',
      alt: 'Roçadeira Nakasaki 2 tempos 78cc 3,8HP profissional a gasolina em operação de roçada de capim alto com guidão aberto',
      width: 600,
      height: 600,
      sourceNote: 'Imagem oficial do anúncio principal no Mercado Livre (arquivo local versionado).',
    },
  },
  {
    offerId: 'rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402',
    path: '/manutencao/rocadeira-gasolina-52cc-4-em-1-mestri-m-402/',
    category: 'rocadeiras-gasolina',
    shortTitle: 'Roçadeira Mestri M-402 52cc 4 em 1',
    priceRange: 'R$ 515,04',
    subtitle:
      'Opção de entrada 4 em 1 com tanque de 1.200 ml e 1.450 W declarados. Preço de referência de 20/12/2026 e alertas de conferência.',
    image: {
      src: '/images/produtos/rocadeira-gasolina-52cc-4-em-1-mestri-m-402.webp',
      alt: 'Roçadeira a gasolina 52cc lateral 4 em 1 Mestri M-402 com lâmina 3 pontas, carretel de nylon, dosador, chaves, cinta e caixa original',
      width: 600,
      height: 600,
      sourceNote: 'Imagem oficial do anúncio principal no Mercado Livre (arquivo local versionado).',
    },
  },
  {
    offerId: 'rocadeira-fortg-fg9130-43cc-semiprofissional-2t-gasolina',
    path: '/manutencao/rocadeira-fortg-fg9130-43cc-semi-profissional-2t/',
    category: 'rocadeiras-gasolina',
    shortTitle: 'Roçadeira Fortg FG9130 43cc 2T',
    priceRange: 'R$ 1.100,09',
    subtitle:
      'Linha semi-profissional 2T de 43cc para rotinas contínuas em sítio e chácara. Preço de referência de 20/12/2026 e checagem de acessórios.',
    image: {
      src: '/images/produtos/rocadeira-fortg-fg9130-43cc-semi-profissional-2t.webp',
      alt: 'Roçadeira Fortg FG9130 43cc semi-profissional 2 tempos com motor laranja, motopoda, lâmina 3 pontas, aparador de cerca viva e carretel de nylon',
      width: 591,
      height: 600,
      sourceNote: 'Imagem oficial do anúncio principal no Mercado Livre (arquivo local versionado).',
    },
  },
  {
    offerId: 'rocadeira-lateral-gasolina-4-em-1-52cc-the-black-tools',
    path: '/manutencao/rocadeira-lateral-4-em-1-52cc-the-black-tools/',
    category: 'rocadeiras-gasolina',
    shortTitle: 'Roçadeira The Black Tools 52cc 4 em 1',
    priceRange: 'R$ 581,90',
    subtitle:
      'Kit lateral 4 em 1 com tanque de 1.200 ml e 9.500 RPM declarados. Preço de referência de 20/12/2026 e comparação com a Mestri M-402.',
    image: {
      src: '/images/produtos/rocadeira-lateral-4-em-1-52cc-the-black-tools.webp',
      alt: 'Roçadeira lateral a gasolina 52cc 4 em 1 The Black Tools amarela e preta com lâminas, serra circular, carretel de nylon, dosador, ferramentas, cinta e caixa original',
      width: 600,
      height: 425,
      sourceNote: 'Imagem oficial do anúncio principal no Mercado Livre (arquivo local versionado).',
    },
  },
  {
    offerId: 'motosserra-gasolina-stihl-ms-162',
    path: '/manutencao/motosserra-a-gasolina-stihl-ms-162/',
    category: 'motosserras-gasolina',
    shortTitle: 'Motosserra Stihl MS 162',
    priceRange: 'R$ 1.299,90',
    subtitle:
      'Motosserra a gasolina para poda e lenha em pequenas propriedades. Preço de referência de 20/12/2026 e nota sobre a foto oficial.',
    image: {
      src: '/images/produtos/motosserra-a-gasolina-stihl-ms-162.webp',
      alt: 'Motosserra a gasolina Stihl MS 162 laranja e branca com sabre Stihl Light e corrente montada (imagem oficial exibe inscrição MS 162 C)',
      width: 600,
      height: 294,
      sourceNote: 'Imagem oficial do anúncio principal no Mercado Livre (arquivo local versionado).',
    },
  },
];

