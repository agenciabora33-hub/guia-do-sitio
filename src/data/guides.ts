import { PRODUCTS, type Product } from './catalog.ts';
import type { FaqItem } from '../utils/seo.ts';

export type GuideKind = 'brand' | 'tech';

export interface GuideCallout {
  tone: 'tip' | 'warning' | 'info';
  title: string;
  text: string;
}

export interface GuideTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  id?: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: GuideCallout;
  table?: GuideTable;
  productSlugs?: string[];
}

export interface EditorialGuide {
  slug: string;
  kind: GuideKind;
  title: string;
  shortTitle: string;
  seoTitle: string;
  metaDescription: string;
  summaryAnswer: string;
  updatedAt: string;
  readingTime?: string;
  brandMatch?: string;
  relatedCategorySlugs: string[];
  relatedGuideSlugs: string[];
  sections: GuideSection[];
  faqs: FaqItem[];
}

export const GUIDES: EditorialGuide[] = [
  {
    slug: 'marca-stihl',
    kind: 'brand',
    title: 'Stihl no Sítio: Guia da Marca e Modelos Analisados',
    shortTitle: 'Guia de Marca: Stihl',
    seoTitle: 'Stihl no Sítio: Guia da Marca e Modelos',
    metaDescription:
      'Conheça os 4 equipamentos Stihl analisados no Guia do Sítio: motosserra MS 162 e roçadeiras FS 55, FS 85 e FS 120 com manuais oficiais e ficha técnica.',
    summaryAnswer:
      'Este guia reúne todos os equipamentos Stihl ativos já analisados documentalmente no Guia do Sítio. A marca mantém manuais oficiais em português publicados no próprio site, o que facilita conferir cilindrada, peso, tanque e itens de segurança antes da compra em vendedores terceiros ou revendas autorizadas.',
    updatedAt: '28/12/2026',
    brandMatch: 'Stihl',
    relatedCategorySlugs: ['rocadeiras-a-gasolina', 'motosserras-a-gasolina'],
    relatedGuideSlugs: ['rocadeira-2-tempos-ou-4-tempos', 'rocadeira-a-gasolina-eletrica-ou-bateria'],
    sections: [
      {
        heading: 'O que conferir antes de comprar Stihl online',
        paragraphs: [
          'Ao adquirir uma motosserra ou roçadeira Stihl pela internet, o cuidado principal é verificar se o vendedor é Loja Oficial da marca ou revenda terceirizada. Em vendedores terceiros, confirme a emissão de nota fiscal e eventuais requisitos de entrega técnica junto à rede autorizada para assegurar a cobertura da garantia de fábrica.',
          'Outro ponto recorrente em fichas de marketplace são erros de preenchimento — como informar reservatório separado de óleo em motores 2 tempos (que funcionam com mistura de gasolina e óleo 2T no mesmo tanque). Sempre consulte o manual oficial em PDF da Stihl antes do primeiro abastecimento.',
        ],
        bullets: [
          'Confirme o código de referência do modelo (ex.: 41372000320 na FS 85 ou 4134-200-0396 na FS 120).',
          'Inspecione a presença do protetor de corte, óculos, cinto e lâmina ou carretel assim que abrir a caixa.',
          'Siga a proporção de óleo 2T indicada no manual do fabricante para evitar perda de força ou danos ao cilindro.',
        ],
      },
      {
        heading: 'Diferenças gerais de aplicação dentro do portfólio analisado',
        paragraphs: [
          'No catálogo ativo do portal, a linha Stihl abrange desde manutenção de poda e lenha (com a motosserra MS 162) até diferentes faixas de cilindrada em roçadeiras laterais a gasolina (FS 55, FS 85 e FS 120).',
          'Cada página individual abaixo detalha o cenário indicado, as divergências encontradas na ficha do anúncio, os links diretos para o manual oficial e os relatos públicos de compradores na data de coleta.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Os equipamentos Stihl analisados usam motor 2 tempos?',
        answer:
          'Sim. As roçadeiras FS 55, FS 85 e FS 120 e a motosserra MS 162 operam com motor 2 tempos, utilizando mistura de gasolina e óleo 2T conforme as instruções do manual oficial de cada modelo.',
      },
      {
        question: 'Onde baixar os manuais oficiais da Stihl em português?',
        answer:
          'A Stihl Brasil mantém uma página pública de manuais e instruções de segurança. Dentro de cada análise individual listada neste guia há links diretos para o manual correspondente.',
      },
      {
        question: 'Comprar Stihl fora de Loja Oficial invalida a garantia?',
        answer:
          'Não necessariamente, mas exige atenção à nota fiscal, à originalidade do equipamento e às exigências de entrega técnica e registro da rede autorizada Stihl. Confirme essas condições com o vendedor antes de fechar o pedido.',
      },
    ],
  },
  {
    slug: 'marca-toyama',
    kind: 'brand',
    title: 'Toyama no Sítio: Guia da Marca e Modelos Analisados',
    shortTitle: 'Guia de Marca: Toyama',
    seoTitle: 'Toyama no Sítio: Guia da Marca e Modelos',
    metaDescription:
      'Veja os 9 equipamentos Toyama analisados no Guia do Sítio: roçadeiras 2T e 4T, motosserra, cortador de grama e geradores com manuais e ficha técnica.',
    summaryAnswer:
      'A Toyama aparece em quatro categorias ativas do Guia do Sítio — roçadeiras a gasolina (2T e 4T), motosserras, cortadores de grama e geradores portáteis. Este guia organiza todas as análises já publicadas da marca, destacando pontos comuns de documentação técnica, assistência e cuidados de recebimento.',
    updatedAt: '28/12/2026',
    brandMatch: 'Toyama',
    relatedCategorySlugs: [
      'rocadeiras-a-gasolina',
      'motosserras-a-gasolina',
      'cortadores-e-tratores-de-grama',
      'geradores-e-estacoes-de-energia',
    ],
    relatedGuideSlugs: ['rocadeira-2-tempos-ou-4-tempos', 'rocadeira-a-gasolina-eletrica-ou-bateria'],
    sections: [
      {
        heading: 'Cuidados práticos ao escolher equipamentos Toyama',
        paragraphs: [
          'A Toyama publica fichas técnicas e manuais em seu site institucional brasileiro, permitindo validar cilindrada, potência, capacidade do tanque e códigos de peça antes da compra. Em alguns anúncios de marketplace, o título pode abreviar versões (como modelos 2 tempos versus 4 tempos), por isso vale conferir o código exato do fabricante.',
          'Antes de colocar qualquer equipamento a combustão em operação, verifique o nível de óleo (em motores 4 tempos e geradores), a mistura correta de óleo 2T (em modelos 2 tempos) e o aperto de parafusos e proteções.',
        ],
        bullets: [
          'Confira o código SKU do fabricante no anúncio e compare com o site oficial da Toyama.',
          'Identifique se o modelo é 2T (mistura no tanque) ou 4T (óleo em cárter separado) antes do primeiro uso.',
          'Guarde a nota fiscal e confirme a rede de assistência técnica autorizada próxima à sua região.',
        ],
      },
      {
        heading: 'Categorias cobertas pelas análises Toyama',
        paragraphs: [
          'Os 9 equipamentos ativos da marca reunidos abaixo cobrem tarefas distintas de rotina rural: limpeza de capim e bordas (roçadeiras laterais 2T e 4T), corte de lenha e poda (motosserra), corte de gramados residenciais amplos e energia de reserva com geradores portáteis.',
        ],
      },
    ],
    faqs: [
      {
        question: 'A Toyama tem roçadeiras 2 tempos e 4 tempos?',
        answer:
          'Sim. No catálogo analisado no portal existem modelos 2 tempos (como TBC43H e TBC52H) e modelo 4 tempos (TBC40X-4S), com características distintas de abastecimento e manutenção.',
      },
      {
        question: 'Onde consultar os manuais oficiais da Toyama?',
        answer:
          'A marca disponibiliza documentação técnica e manuais no portal oficial Toyama Brasil. Os links diretos verificados aparecem na seção de conferência documental de cada review individual.',
      },
      {
        question: 'Por que os preços exibidos neste guia trazem data?',
        answer:
          'Preços, fretes e estoques no Mercado Livre mudam com frequência. Cada análise exibe o valor e a data exata da coleta para servir como referência transparente.',
      },
    ],
  },
  {
    slug: 'marca-bluetti',
    kind: 'brand',
    title: 'Estações BLUETTI no Sítio: Guia da Marca e Modelos Analisados',
    shortTitle: 'Guia de Marca: BLUETTI',
    seoTitle: 'BLUETTI no Sítio: Guia da Marca e Modelos',
    metaDescription:
      'Conheça as 2 estações de energia portáteis BLUETTI analisadas no Guia do Sítio: Premium 30 V2 e AC180P, com manuais oficiais PDF e ficha técnica.',
    summaryAnswer:
      'A BLUETTI atua com estações de energia portáteis silenciosas baseadas em bateria LiFePO4, função nobreak (UPS) e recarga via tomada, carro ou painel solar. Com dois modelos ativos publicados no catálogo do Guia do Sítio — Premium 30 V2 e AC180P —, este guia reúne os cuidados comuns de documentação oficial, garantia nacional e escolha de potência para backup em sítios e residências.',
    updatedAt: '28/12/2026',
    brandMatch: 'BLUETTI',
    relatedCategorySlugs: ['geradores-e-estacoes-de-energia'],
    relatedGuideSlugs: ['marca-toyama'],
    sections: [
      {
        heading: 'O que conferir antes de comprar uma estação BLUETTI no Brasil',
        paragraphs: [
          'As estações portáteis da BLUETTI atendem cenários onde silêncio, ausência de fumaça e partida instantânea fazem diferença — como dentro de casa, home office, camping ou áreas internas do sítio. Em anúncios de marketplace, porém, é comum encontrar omissões na ficha técnica (como química da bateria, potência máxima solar e lista completa de saídas) e divergências entre o prazo de garantia exibido pelo vendedor e o informado na documentação oficial.',
          'Antes de fechar o pedido, confira sempre se o anúncio traz tomada no padrão brasileiro (120V/127V), se acompanha todos os cabos necessários (especialmente cabo solar, frequentemente vendido à parte) e se o vendedor emite nota fiscal para respaldo de garantia.',
        ],
        bullets: [
          'Valide tensão de saída (120V/127V) e limite contínuo em watts antes de ligar equipamentos com motor ou aquecimento.',
          'Confira o prazo de garantia exibido no anúncio e confirme a cobertura oficial da marca mediante nota fiscal.',
          'Guarde bem os cabos originais e respeite a tensão máxima de entrada solar (Voc) especificada no manual oficial em PDF.',
        ],
      },
      {
        heading: 'Modelos BLUETTI ativos analisados no portal',
        paragraphs: [
          'No catálogo ativo de [geradores e estações de energia](/categorias/geradores-e-estacoes-de-energia/), estão publicadas as análises individuais da [Estação de Energia BLUETTI Premium 30 V2 320Wh 600W](/artigos/estacao-energia-bluetti-premium-30-v2/) (focada em backup compacto e leve para roteador, iluminação, notebook e CPAP) e da [Estação de Energia Portátil BLUETTI AC180P 1800W 1440Wh](/artigos/estacao-energia-bluetti-ac180p-1440wh/) (maior capacidade e saída contínua de 1.800 W para demandas residenciais e backup prolongado).',
          'Cada análise confronta o anúncio do Mercado Livre diretamente com o manual oficial em português, destaca relatos públicos de compradores e traz a data exata da consulta de preço.',
        ],
      },
    ],
    faqs: [
      {
        question: 'As estações BLUETTI analisadas usam bateria LiFePO4?',
        answer:
          'Sim. Tanto a Premium 30 V2 (320 Wh) quanto a AC180P (1.440 Wh) utilizam química LiFePO4 de longa vida útil e contam com função nobreak (UPS) e onda senoidal pura, conforme os manuais oficiais.',
      },
      {
        question: 'O modo Power Lifting serve para geladeira ou bombas de água?',
        answer:
          'Não. Segundo a documentação oficial da BLUETTI, o modo Power Lifting é voltado apenas para cargas resistivas de aquecimento. Motores e compressores devem respeitar a potência contínua nominal de saída de cada estação.',
      },
      {
        question: 'Painéis e cabos solares vêm inclusos nas estações BLUETTI?',
        answer:
          'Normalmente os painéis solares são vendidos separadamente e é importante verificar na descrição do anúncio quais cabos acompanham a embalagem antes da compra.',
      },
    ],
  },
  {
    slug: 'marca-tekna',
    kind: 'brand',
    title: 'Equipamentos Tekna no Sítio: Guia da Marca e Modelos Analisados',
    shortTitle: 'Guia de Marca: Tekna',
    seoTitle: 'Tekna no Sítio: Guia da Marca e Modelos',
    metaDescription:
      'Conheça os 3 equipamentos Tekna analisados no Guia do Sítio: cortador T430G40R, trator 17 HP e gerador GT3500FB com manuais e análise técnica.',
    summaryAnswer:
      'A Tekna (operada no Brasil pela Nordtech) está presente em duas categorias ativas do Guia do Sítio: cortadores e tratores de grama e geradores de energia a gasolina. Com três modelos ativos publicados — cortador T430G40R, trator dirigível 17 HP e gerador GT3500FB —, este guia reúne orientações práticas de óleo, combustível, garantia e checagem documental.',
    updatedAt: '28/12/2026',
    brandMatch: 'Tekna',
    relatedCategorySlugs: ['cortadores-e-tratores-de-grama', 'geradores-e-estacoes-de-energia'],
    relatedGuideSlugs: ['marca-toyama', 'marca-bluetti'],
    sections: [
      {
        heading: 'Cuidados práticos antes do primeiro uso em máquinas Tekna',
        paragraphs: [
          'Equipamentos a combustão 4 tempos da Tekna — sejam cortadores de grama, tratores ou geradores portáteis — exigem conferência rigorosa de nível de óleo no cárter antes da primeira partida, pois saem de fábrica secos para transporte seguro. Em geradores como o GT3500FB, o manual também alerta contra o uso de gasolina aditivada e exige aterramento e instalação segura.',
          'Em compras feitas em revendedores terceiros no marketplace, guarde a nota fiscal original, siga o manual à risca (evitando negativa de garantia por mau uso) e confirme a existência de assistência autorizada Nordtech/Tekna próxima à sua região.',
        ],
        bullets: [
          'Sempre abasteça óleo 4 tempos no nível especificado (ex.: 0,6 L de 10W30 no gerador GT3500FB) antes de puxar a partida.',
          'Evite gasolina aditivada quando o manual recomendar gasolina comum e esgote o tanque em longos períodos parado.',
          'Confira divergências comuns em fichas de marketplace (como fases elétricas ou acessórios inclusos) usando a documentação oficial.',
        ],
      },
      {
        heading: 'Modelos Tekna ativos analisados no portal',
        paragraphs: [
          'Na categoria de [cortadores e tratores de grama](/categorias/cortadores-e-tratores-de-grama/), estão analisados o [Cortador de Grama Tekna T430G40R 4 HP com Recolhedor](/artigos/cortador-grama-tekna-t430g40r-4hp/) e o [Trator Cortador de Grama Tekna 107 cm 17 HP](/artigos/trator-cortador-grama-tekna-107cm-17hp/). Já em [geradores e estações de energia](/categorias/geradores-e-estacoes-de-energia/), está publicada a análise do [Gerador a Gasolina Tekna GT3500FB 6,5HP 3,1kVA Bivolt](/artigos/gerador-tekna-gt3500fb-bivolt/).',
          'Cada página traz o confronto direto entre manual e anúncio, relatos públicos de compradores, alertas de segurança e data exata da consulta de preço.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Quem fabrica e presta assistência à marca Tekna no Brasil?',
        answer:
          'A Tekna faz parte do grupo Nordtech no Brasil. Antes de adquirir equipamentos maiores como tratores ou geradores, vale confirmar a disponibilidade de assistência técnica autorizada na sua região.',
      },
      {
        question: 'Equipamentos Tekna 4 tempos chegam com óleo no cárter?',
        answer:
          'Não. Por segurança no transporte, modelos a gasolina 4 tempos como o gerador GT3500FB saem de fábrica sem óleo. Confira sempre a capacidade e especificação (ex.: 10W30) no manual oficial antes da primeira partida.',
      },
      {
        question: 'Onde consultar os manuais oficiais dos modelos Tekna analisados?',
        answer:
          'Os links verificados para manuais em PDF e páginas oficiais da Tekna estão disponíveis na seção de conferência documental de cada review individual listado neste guia.',
      },
    ],
  },
  {
    slug: 'marca-vulcan',
    kind: 'brand',
    title: 'Equipamentos Vulcan no Sítio: Guia da Marca e Modelos Analisados',
    shortTitle: 'Guia de Marca: Vulcan',
    seoTitle: 'Vulcan no Sítio: Guia da Marca e Modelos',
    metaDescription:
      'Conheça os 5 equipamentos Vulcan analisados no Guia do Sítio: motosserra, roçadeiras VR520HB e VR620H, gerador VGI4000 e soprador SV260S.',
    summaryAnswer:
      'A Vulcan (Vulcan Trent) marca presença em quatro categorias ativas do Guia do Sítio: motosserras a gasolina, roçadeiras a gasolina, geradores inverter e sopradores de folhas. Com cinco modelos ativos publicados — motosserra VSL550 55cc, roçadeiras VR520HB 52cc e VR620H 62cc, gerador inverter VGI4000 127V e soprador SV260S 26cc —, este guia reúne cuidados de documentação, óleo, voltagem e nota fiscal.',
    updatedAt: '30/12/2026',
    brandMatch: 'Vulcan',
    relatedCategorySlugs: [
      'rocadeiras-a-gasolina',
      'sopradores-de-folhas',
      'geradores-e-estacoes-de-energia',
      'motosserras-a-gasolina',
    ],
    relatedGuideSlugs: [
      'marca-toyama',
      'motosserra-uso-leve-ou-profissional',
      'rocadeira-2-tempos-ou-4-tempos',
    ],
    sections: [
      {
        heading: 'Cuidados práticos antes de comprar equipamentos Vulcan',
        paragraphs: [
          'Os produtos Vulcan analisados no portal abrangem tanto motores 2 tempos (motosserra VSL550, roçadeiras VR520HB e VR620H e soprador SV260S) quanto motor 4 tempos (gerador inverter VGI4000). Por isso, o primeiro cuidado é não confundir a lubrificação: em máquinas 2 tempos, o óleo 2T vai misturado à gasolina na proporção indicada no manual; já no gerador 4 tempos, o óleo 10W30 vai em cárter separado.',
          'Em anúncios de marketplace — mesmo em grandes lojas — vale conferir código de modelo, vazão, voltagem e acessórios inclusos antes da compra. No gerador VGI4000, a descrição cita o código VGI4000-2 (usado em revendas para a versão 220V) em um anúncio 127V; na roçadeira VR620H, a ficha lista equivocadamente tanque de óleo de 900 mL mesmo sendo motor 2T; no soprador SV260S, o resumo automático exibe 7.833 m³/min em vez de 7,83 m³/min; e na VR520HB, confira se a nota fiscal identifica corretamente a haste bipartida (VR520HB).',
        ],
        bullets: [
          'Confirme sempre o manual impresso na caixa e a etiqueta técnica do equipamento ao receber o pedido.',
          'Nos modelos 2 tempos (VSL550, VR520HB, VR620H e SV260S), prepare a mistura de combustível com precisão e use EPIs completos (incluindo protetor auricular e óculos).',
          'No gerador inverter VGI4000 (4 tempos), abasteça 350 ml de óleo 10W30 no cárter e valide a voltagem (127V ou 220V) antes do pagamento.',
          'Guarde a nota fiscal para acionamento de garantia e localização de assistência autorizada pelo portal oficial Vulcan Trent.',
        ],
      },
      {
        heading: 'Modelos Vulcan ativos analisados no portal',
        paragraphs: [
          'Em [motosserras a gasolina](/categorias/motosserras-a-gasolina/), está publicada a análise da [Motosserra Vulcan VSL550 55cc 3 HP Sabre 18"](/artigos/motosserra-vulcan-vsl550-55cc-18pol/). Na categoria de [roçadeiras a gasolina](/categorias/rocadeiras-a-gasolina/), entram a [Roçadeira Lateral Vulcan Trent VR520HB 52cc 2,5 HP](/artigos/rocadeira-vulcan-vr520hb-52cc/) e a [Roçadeira Vulcan VR620H Gasolina 62cc 3HP](/artigos/rocadeira-vulcan-vr620h-62cc/). Em [geradores e estações de energia](/categorias/geradores-e-estacoes-de-energia/), está disponível o review do [Gerador Inverter Vulcan VGI4000 4kVA 127V](/artigos/gerador-inverter-vulcan-vgi4000-127v/). Já em [sopradores de folhas](/categorias/sopradores-de-folhas/), entra o [Soprador de Folhas Vulcan SV260S 26cc 0,9HP](/artigos/soprador-vulcan-sv260s-26cc/).',
          'Cada análise confronta os dados do anúncio no Mercado Livre com fontes verificadas e manuais disponíveis, apresenta indicadores reais da loja e exibe a data exata da consulta de preço.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Quais equipamentos Vulcan estão analisados atualmente no Guia do Sítio?',
        answer:
          'Atualmente há cinco modelos ativos: a motosserra VSL550 55cc (sabre 18"), a roçadeira lateral VR520HB 52cc (tubo bipartido), a roçadeira VR620H 62cc (3 HP), o gerador inverter a gasolina VGI4000 4kVA 127V e o soprador de folhas SV260S 26cc.',
      },
      {
        question: 'Todos os produtos Vulcan usam óleo misturado na gasolina?',
        answer:
          'Não. Os motores 2 tempos (motosserra VSL550, roçadeiras VR520HB e VR620H e soprador SV260S) exigem mistura de gasolina com óleo 2T no mesmo tanque. Já o gerador inverter VGI4000 tem motor 4 tempos e recebe óleo 10W30 em cárter separado.',
      },
      {
        question: 'Onde solicitar suporte e assistência técnica Vulcan no Brasil?',
        answer:
          'A fabricante mantém canais oficiais nos sites vulcanequipamentos.com.br e vulcantrent.com.br. Guarde a nota fiscal e confira o código exato da etiqueta ao abrir chamado de garantia.',
      },
    ],
  },
  {
    slug: 'rocadeira-2-tempos-ou-4-tempos',
    kind: 'tech',
    title: 'Roçadeira 2 Tempos ou 4 Tempos: Entenda as Diferenças Técnicas',
    shortTitle: 'Roçadeira 2 Tempos ou 4 Tempos',
    seoTitle: 'Roçadeira 2 Tempos ou 4 Tempos: Diferenças',
    metaDescription:
      'Entenda as diferenças técnicas entre roçadeiras 2 tempos e 4 tempos: mistura de combustível, óleo no cárter, ruído, manutenção e uso ideal em sítios.',
    summaryAnswer:
      'A principal diferença entre roçadeiras 2 tempos (2T) e 4 tempos (4T) está no ciclo do motor e no sistema de lubrificação: motores 2T usam mistura de gasolina com óleo 2T no mesmo tanque, enquanto motores 4T recebem gasolina pura em um reservatório e óleo lubrificante em um cárter separado.',
    updatedAt: '28/12/2026',
    relatedCategorySlugs: ['rocadeiras-a-gasolina', 'rocadeiras-a-bateria'],
    relatedGuideSlugs: [
      'mistura-oleo-2-tempos-rocadeira',
      'rocadeira-43cc-ou-52cc',
      'rocadeira-a-gasolina-eletrica-ou-bateria',
      'qual-rocadeira-comprar-para-sitio',
      'marca-stihl',
      'marca-toyama',
    ],
    sections: [
      {
        heading: 'Como funciona o motor 2 tempos (2T)',
        paragraphs: [
          'No motor 2T, o pistão completa o ciclo de trabalho em apenas duas passagens. Por não possuir cárter de óleo separado, a lubrificação interna ocorre pela queima controlada de óleo 2T misturado à gasolina no próprio tanque de combustível.',
          'Em geral, equipamentos 2T oferecem boa relação entre peso e potência e construção mecânica mais simples. Em contrapartida, costumam gerar mais ruído e fumaça, além de exigir atenção rigorosa à proporção de mistura indicada no manual (errar a medida pode travar ou carbonizar o motor).',
        ],
        bullets: [
          'Abastecimento: gasolina misturada com óleo 2T na proporção do manual.',
          'Erro comum em anúncios: fichas de marketplace que listam "tanque de óleo" separado em máquinas 2T.',
          'Indicação típica: trabalhos variados em capim alto, mato denso e inclinações, onde menor peso ajuda.',
        ],
      },
      {
        heading: 'Como funciona o motor 4 tempos (4T)',
        paragraphs: [
          'No motor 4T, o ciclo se completa em quatro tempos (admissão, compressão, combustão e exaustão), com lubrificação independente em um pequeno cárter de óleo. O abastecimento de combustível usa gasolina pura.',
          'Roçadeiras 4T tendem a apresentar funcionamento mais silencioso, menor emissão de fumaça e torque constante em rotações médias. A contrapartida está no peso ligeiramente maior em faixas similares, no preço inicial mais alto e na rotina de troca periódica de óleo do cárter.',
        ],
        bullets: [
          'Abastecimento: gasolina pura no tanque e óleo adequado no cárter (conferir nível na vareta).',
          'Erro comum em anúncios: fichas que indicam "1 L de óleo" — encher um cárter portátil com 1 L danifica o motor.',
          'Indicação típica: jornadas frequentes em terrenos amplos buscando menor ruído e sem preparar mistura 2T.',
        ],
      },
      {
        heading: 'Como decidir sem errar na compra',
        paragraphs: [
          'A escolha entre 2T e 4T depende da rotina de uso, da disposição para preparar a mistura de combustível, do conforto acústico desejado e da rede de assistência disponível na região.',
          'Independentemente da tecnologia escolhida, use sempre os EPIs obrigatórios (óculos, protetor auricular, perneiras e luvas), mantenha a guarda de corte instalada e confira o manual impresso antes da primeira partida.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Posso colocar gasolina pura em uma roçadeira 2 tempos?',
        answer:
          'Não. Usar gasolina pura em um motor 2T elimina a lubrificação interna e pode fundir o pistão e o cilindro rapidamente. Siga sempre a proporção de óleo 2T recomendada pelo fabricante.',
      },
      {
        question: 'Roçadeira 4 tempos usa menos óleo que 2 tempos?',
        answer:
          'Em geral, sim no uso cotidiano, pois o óleo circula no cárter sem ser queimado continuamente junto com o combustível, mas exige verificação de nível e trocas periódicas conforme o manual.',
      },
      {
        question: 'Por que alguns anúncios mostram capacidade de óleo errada?',
        answer:
          'Muitas fichas automáticas de marketplace preenchidas por vendedores contêm erros de digitação (como 1 mL, 1 L ou 5 L em motores 2T ou cárteres compactos). Valide sempre o dado no manual oficial do fabricante.',
      },
    ],
  },
  {
    slug: 'rocadeira-a-gasolina-eletrica-ou-bateria',
    kind: 'tech',
    title: 'Roçadeira a Gasolina, Elétrica ou a Bateria: Qual Tipo Faz Sentido?',
    shortTitle: 'Gasolina, Elétrica ou a Bateria',
    seoTitle: 'Roçadeira a Gasolina, Elétrica ou a Bateria',
    metaDescription:
      'Guia técnico para escolher a alimentação da roçadeira: diferenças entre gasolina, elétrica com fio e bateria 21V para quintais, chácaras e sítios.',
    summaryAnswer:
      'Roçadeiras a gasolina entregam maior autonomia e força para capim alto e áreas extensas sem tomada próxima; modelos elétricos com fio atendem jardins residenciais próximos da rede elétrica; e versões a bateria priorizam leveza, baixo ruído e ausência de fios ou combustível em acabamentos leves.',
    updatedAt: '28/12/2026',
    relatedCategorySlugs: ['rocadeiras-a-gasolina', 'rocadeiras-a-bateria', 'cortadores-e-tratores-de-grama'],
    relatedGuideSlugs: [
      'qual-rocadeira-comprar-para-sitio',
      'rocadeira-43cc-ou-52cc',
      'rocadeira-2-tempos-ou-4-tempos',
      'marca-stihl',
      'marca-toyama',
    ],
    sections: [
      {
        heading: 'Quando faz sentido usar roçadeira a gasolina',
        paragraphs: [
          'Em sítios, pastos, cercas distantes da sede e terrenos com capim alto ou vegetação emaranhada, a roçadeira a gasolina (2T ou 4T) segue como a opção mais versátil por não depender de tomada nem de tempo de recarga.',
          'Em troca, exige armazenamento de combustível, manutenção de filtro de ar e velas, uso de protetor auricular devido ao ruído mais elevado e atenção ao peso durante sessões longas.',
        ],
      },
      {
        heading: 'Quando faz sentido usar roçadeira ou aparador elétrico com fio',
        paragraphs: [
          'Para gramados residenciais, quintais urbanos ou áreas imediatamente ao redor da casa do sítio onde há tomada 127V ou 220V acessível, equipamentos elétricos com fio reduzem manutenção mecânica e eliminam o preparo de combustível.',
          'A limitação natural é o alcance da extensão elétrica e o cuidado para não cortar o cabo durante o trabalho ou operar sob chuva e terreno alagado.',
        ],
      },
      {
        heading: 'Quando faz sentido usar roçadeira a bateria',
        paragraphs: [
          'Modelos a bateria (como as versões portáteis de 21V) combinam partida imediata, baixo ruído, pouco peso e total liberdade de movimento sem fios. Elas funcionam muito bem para bordas, canteiros, pequenas áreas de grama baixa e manutenção rápida.',
          'Antes de escolher essa categoria, verifique a autonomia real por bateria, o tempo de recarga, o número de baterias incluídas no kit e a limitação diante de capim grosso ou mato lenhoso.',
        ],
        bullets: [
          'Sempre confirme a tensão do carregador (bivolt ou específica) e a disponibilidade de baterias sobressalentes.',
          'Respeite o uso indicado: não force discos ou hastes leves em capoeira fechada.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Roçadeira a bateria substitui uma roçadeira a gasolina no pasto?',
        answer:
          'Normalmente não em modelos residenciais de 21V. Elas atendem bem acabamento de grama baixa e pequenos quintais, enquanto capim alto, macegas e áreas extensas exigem potência e autonomia superiores.',
      },
      {
        question: 'Qual tipo dá menos manutenção no dia a dia?',
        answer:
          'Equipamentos elétricos com fio e a bateria exigem menos manutenção preventiva mecânica, pois não usam carburador, vela nem mistura de combustível — restando apenas limpeza, inspeção de lâminas/fio e cuidado com cabos ou baterias.',
      },
      {
        question: 'Preciso usar EPI em roçadeiras a bateria ou elétricas?',
        answer:
          'Sim. Mesmo sendo mais silenciosas, elas arremessam pedras, galhos e detritos. Use óculos de proteção, calçado fechado, calça comprida e respeite distância segura de outras pessoas e animais.',
      },
    ],
  },
  {
    slug: 'motosserra-uso-leve-ou-profissional',
    kind: 'tech',
    title: 'Motosserra de Uso Leve ou Profissional: Como Escolher e Dicas Reais de Uso',
    shortTitle: 'Motosserra: Uso Leve ou Profissional',
    seoTitle: 'Motosserra Uso Leve ou Profissional: Guia Completo',
    metaDescription:
      'Guia prático para escolher motosserra de uso leve, ocasional ou profissional no sítio: cilindrada, sabre, dicas reais de uso e modelos do catálogo.',
    summaryAnswer:
      'A diferença real entre uma motosserra de uso leve e uma profissional não está na palavra "Profissional" escrita no título do anúncio — e sim na construção mecânica do motor, no ciclo de trabalho suportado, no sistema de lubrificação e na rede de peças. Para poda e lenha eventual no sítio, máquinas de 30 cc a 38 cc ou linha ocasional de 52 cc a 55 cc resolvem com menor investimento; para jornadas diárias em madeira densa e toras grossas, o projeto com cárter em magnésio e virabrequim reforçado (acima de 60 cc) se paga em durabilidade e segurança.',
    updatedAt: '28/12/2026',
    readingTime: '9 min de leitura',
    relatedCategorySlugs: ['motosserras-a-gasolina', 'rocadeiras-a-gasolina'],
    relatedGuideSlugs: ['marca-stihl', 'marca-toyama', 'rocadeira-2-tempos-ou-4-tempos'],
    sections: [
      {
        id: 'diferenca-real',
        heading: 'O que realmente separa uso leve, ocasional médio e profissional',
        paragraphs: [
          'Antes de olhar cilindrada ou preço, vale entender a rotina real da sua propriedade. Em um sítio ou chácara, muita gente compra uma máquina pesada achando que vai durar para sempre — e descobre que o peso extra, o consumo e o custo de manutenção atrapalham em podas simples. Do outro lado, quem tenta derrubar toras de eucalipto todos os dias com uma motosserra de entrada superaquece o motor, entorta o sabre e gasta rapidamente a embreagem.',
          'Em termos práticos de engenharia, as motosserras analisadas na categoria de [motosserras a gasolina](/categorias/motosserras-a-gasolina/) se dividem em três faixas de aplicação bem claras:',
        ],
        table: {
          caption: 'Parâmetros conceituais por faixa de uso (referência editorial para dimensionamento)',
          headers: ['Perfil de uso', 'Cilindrada típica', 'Sabre comum', 'Construção e rotina', 'Aplicação principal'],
          rows: [
            [
              'Uso leve / doméstico',
              '30 cc a 38 cc',
              '12" a 14" (30–35 cm)',
              'Chassi leve, foco em ergonomia, jornadas curtas e pausas regulares',
              'Poda de pomar, galhos secos, mourões finos e lenha eventual',
            ],
            [
              'Ocasional médio (sítio)',
              '52 cc a 55 cc',
              '18" a 20" (45–50 cm)',
              'Mais torque para toras médias, mas ainda projetada para uso intermitente (Linha H/eventual)',
              'Corte de árvores caídas, preparo mensal de lenha e limpeza pós-temporal',
            ],
            [
              'Profissional intensivo',
              '60 cc ou mais',
              '18" a 24" (45–60 cm)',
              'Cárter em magnésio, virabrequim em 3 peças, alta resistência térmica e uso contínuo',
              'Madeira densa, derrubada frequente, reflorestamento e trabalho diário no campo',
            ],
          ],
        },
        callout: {
          tone: 'warning',
          title: 'Atenção ao rótulo "Profissional" nos anúncios de marketplace',
          text: 'Vendedores terceiros frequentemente colocam a palavra "Profissional" no título de motosserras de entrada de 52 cc com sabre de 20". Na prática, quem define a classe da máquina é o manual oficial do fabricante — como ocorre com a Linha H da Toyama, explicitamente classificada pela marca para uso ocasional.',
        },
      },
      {
        id: 'uso-leve-poda',
        heading: 'Quando escolher uma motosserra de uso leve (30 cc a 38 cc)',
        paragraphs: [
          'Se a tarefa principal no seu terreno é podar árvores frutíferas, cortar galhos que caem perto da cerca, desgalhar lenha fina para fogão a lenha ou lareira e fazer manutenção de fim de semana, uma motosserra leve de marca consolidada oferece controle superior, menos fadiga nos braços e partida mais previsível.',
          'O sabre de 12" ou 14" parece pequeno à primeira vista, mas traz uma vantagem real de segurança e manobrabilidade: é mais fácil posicionar o corte entre galhos sem encostar a ponta da corrente em troncos vizinhos (principal causa de rebote). Em contrapartida, troncos muito grossos exigem corte pelos dois lados ou uma máquina de faixa maior.',
          'No nosso catálogo, dois modelos atendem diretamente esse perfil com documentação oficial publicada: a [Motosserra a Gasolina Stihl MS 162](/artigos/motosserra-a-gasolina-stihl-ms-162/) (30,1 cm³, 1,3 kW, sabre de 12", 4,5 kg sem corte e tanques translúcidos) e a [Motosserra Husqvarna 120](/artigos/motosserra-husqvarna-120-35cc-14pol/) (35 cc, sabre de 14" com suporte e manuais no site da Husqvarna Brasil).',
        ],
        bullets: [
          'Ideal para quem vai usar a máquina algumas vezes por mês em madeira fina e média.',
          'Menor peso reduz o cansaço e ajuda a manter firme a empunhadura com as duas mãos.',
          'Ampla rede de assistência e facilidade para achar correntes originais, sabres e filtros.',
        ],
        productSlugs: [
          'motosserra-a-gasolina-stihl-ms-162',
          'motosserra-husqvarna-120-35cc-14pol',
        ],
      },
      {
        id: 'uso-ocasional-medio',
        heading: 'Quando faz sentido partir para 52 cc a 55 cc (uso ocasional no sítio)',
        paragraphs: [
          'Muitos proprietários de chácaras e sítios pequenos se deparam com troncos de eucalipto caídos, árvores antigas secas ou lotes maiores de lenha que ultrapassam o conforto de um sabre de 12". Nesses casos, subir para a faixa de 52 cc a 55 cc com sabre de 18" ou 20" amplia a capacidade de corte sem exigir o investimento alto de uma linha florestal profissional.',
          'O segredo nessa categoria é ajustar a expectativa de ciclo de trabalho. Modelos de entrada e intermediários cumprem bem o corte esporádico de toras médias, desde que você respeite pausas para resfriamento, use óleo 2T na proporção correta e mantenha a corrente sempre afiada. Não espere a mesma longevidade estrutural de uma máquina de cárter em magnésio em jornadas de 6 a 8 horas seguidas.',
          'Entre os equipamentos analisados no Guia do Sítio, entram nessa faixa a [Motosserra Toyama TCS58H-18SNB](/artigos/motosserra-toyama-tcs58h-18snb/) (54,4 cc, 3,2 HP, sabre de 18" ponta rolante e página oficial confirmando uso ocasional na Linha H), a [Motosserra Vulcan VSL550 55cc](/artigos/motosserra-vulcan-vsl550-55cc-18pol/) (55 cc, 3 HP e sabre de 18") e a [Motosserra Mestri 52cc 20"](/artigos/motosserra-mestri-52cc-20pol-3hp/) (52 cc declarados, 2,2 kW / 3,0 HP e sabre de 20", opção de entrada para cortes eventuais).',
        ],
        bullets: [
          'Antes de escolher um sabre de 20", pergunte se você realmente corta toras acima de 40 cm — sabre maior pesa mais, exige mais potência e consome mais corrente na hora de afiar.',
          'Verifique sempre a existência de manual e peças de reposição: na linha Toyama, você pode consultar todos os modelos no nosso [Guia de Marca: Toyama](/guias/marca-toyama/).',
          'Em anúncios de marcas sem PDF público disponível online, redobre a conferência de itens inclusos, tensão da corrente e proporção da mistura 2T logo na entrega.',
        ],
        productSlugs: [
          'motosserra-toyama-tcs58h-18snb',
          'motosserra-vulcan-vsl550-55cc-18pol',
          'motosserra-mestri-52cc-20pol-3hp',
        ],
      },
      {
        id: 'uso-profissional',
        heading: 'Quando o investimento em motosserra profissional se justifica',
        paragraphs: [
          'Se a motosserra faz parte da rotina produtiva da propriedade — derrubada recorrente de eucalipto ou madeira de lei, desdobramento pesado de toras, limpeza de grandes áreas de mata caída ou prestação de serviço —, o barato sai caro rapidamente. Uma parada de equipamento por falta de peça ou superaquecimento custa dias de trabalho.',
          'Projetos profissionais genuínos se destacam por componentes dimensionados para alto torque e longas jornadas térmicas: **cárter em magnésio** (mais rígido e dissipa calor com eficiência), **virabrequim em três peças**, filtros de ar de acesso rápido e enorme disponibilidade de peças originais e paralelas em oficinas rurais.',
          'No catálogo ativo do portal, o exemplo clássico dessa categoria é a [Motosserra Husqvarna 61 61,5cc Sabre 18"](/artigos/motosserra-husqvarna-61-61-5cc-18pol/): 61,5 cm³, 3,9 HP (2,9 kW), torque máximo de 2,7 Nm, tanque de 0,75 L, cárter em magnésio, virabrequim em 3 peças e manual completo em português. O contraponto natural é o preço elevado, o peso maior e o nível sonoro de 102 dB(A) no ouvido — o que torna o abafador auricular inegociável.',
        ],
        callout: {
          tone: 'info',
          title: 'Dica prática de dimensionamento',
          text: 'Se você vai derrubar poucas árvores grossas uma única vez no ano, avalie se realmente precisa comprar uma máquina profissional acima de R$ 3.000 ou se contratar um operador habilitado para esse serviço pontual e manter uma motosserra leve/ocasional no sítio faz mais sentido para o seu bolso e segurança.',
        },
        productSlugs: [
          'motosserra-husqvarna-61-61-5cc-18pol',
        ],
      },
      {
        id: 'dicas-reais-de-uso',
        heading: 'Dicas reais de uso no campo (evite queimar motor e corrente)',
        paragraphs: [
          'Grande parte dos problemas relatados por compradores — motor que não pega, sabre azulado por calor, corrente frouxa ou perda precoce de força — não nasce de defeito de fábrica, mas de pequenos erros operacionais nos primeiros dias de uso. Siga estes hábitos práticos em toda jornada:',
        ],
        bullets: [
          '**Observe o cavaco da madeira, não a força que você faz:** corrente bem afiada puxa a madeira sozinha e solta lascas grossas (cavacos). Se sair apenas pó fino e você precisar empurrar o sabre com o peso do corpo, pare imediatamente e afie — forçar corrente cega superaquece o cilindro e queima o sabre.',
          '**Faça o teste de lubrificação antes de cortar:** com a motosserra ligada e em baixa/média aceleração, aproxime a ponta do sabre a cerca de 15 cm de um pedaço de papelão claro ou tronco cortado (sem encostar!). Em poucos segundos deve aparecer um risco fino de óleo. Nunca substitua óleo de corrente por óleo queimado de carro — ele contém resíduos abrasivos que desgastam bomba e sabre.',
          '**Ajuste a tensão da corrente com ela fria:** puxada suavemente com a mão (com luva e motor desligado), a corrente deve levantar alguns milímetros sem sair da canaleta do sabre e voltar sozinha ao lugar. Durante o trabalho ela aquece e dilata; lembre-se de aliviar a tensão ao guardar a máquina no fim do dia.',
          '**Prepare gasolina 2T fresca e na proporção exata do manual:** nunca faça mistura "no olho". Cada fabricante especifica a relação (como 50:1 na Husqvarna 61, por exemplo). Use recipiente graduado, agite bem e não armazene gasolina misturada por mais de 30 dias — combustível velho oxida, entope o carburador e dificulta a partida. Se quiser entender melhor como motores 2T funcionam, leia o guia sobre [motores 2 tempos e 4 tempos](/guias/rocadeira-2-tempos-ou-4-tempos/).',
          '**Vire o sabre a cada troca ou limpeza de corrente:** alternar o lado de uso do sabre desgasta os dois trilhos de forma uniforme e evita que a corrente comece a cortar "torto" (puxando para um dos lados).',
          '**Limpe filtro de ar e aletas do cilindro regularmente:** serragem oleosa acumulada nas aletas impede o arrefecimento do motor. Bastam um pincel seco e poucos minutos após o uso para prolongar muito a vida do conjunto.',
          '**Cuidado com o solo e pedras:** encostar a corrente em terra, pregos ou arame de cerca por meio segundo já cega os dentes de corte. Use cavalete ou apoie a tora sobre outra madeira para finalizar o corte sem tocar o chão.',
          '**Respeite o ciclo térmico das máquinas ocasionais:** ao trabalhar com modelos de uso leve ou Linha H, faça pequenas pausas a cada tanque para inspecionar aperto de porcas, nível de óleo da corrente e deixar o conjunto esfriar naturalmente.',
        ],
      },
      {
        id: 'seguranca-e-ibama',
        heading: 'Segurança contra rebote (kickback), EPIs e registro obrigatório no IBAMA',
        paragraphs: [
          'Entre todas as máquinas de um sítio, a motosserra é a que oferece menos margem para distração. O acidente mais comum é o **rebote (kickback)**: ele acontece quando a parte superior da ponta do sabre toca a madeira, um galho oculto ou outra tora, arremessando a lâmina para cima e para trás em direção ao operador em fração de segundo.',
          'Além da técnica correta de empunhadura (polegar da mão esquerda sempre abraçando o punho dianteiro por baixo, pés firmes e afastados, tronco posicionado ao lado — nunca alinhado atrás do sabre), dois requisitos são indispensáveis no Brasil antes de acionar qualquer motosserra a gasolina:',
        ],
        bullets: [
          '**Registro obrigatório no IBAMA (LPU):** por lei ambiental federal, o porte e o uso de motosserra exigem cadastro e emissão da Licença para Porte e Uso de Motosserra junto ao IBAMA. Faça a regularização logo após emitir a nota fiscal da compra — modelos a gasolina como [Stihl MS 162](/artigos/motosserra-a-gasolina-stihl-ms-162/), [Husqvarna 120](/artigos/motosserra-husqvarna-120-35cc-14pol/) e [Husqvarna 61](/artigos/motosserra-husqvarna-61-61-5cc-18pol/) mencionam essa obrigação diretamente em seus alertas.',
          '**EPIs mínimos inegociáveis:** capacete com viseira telada ou óculos de segurança, protetor auricular (ruídos de 100 a 102 dB(A) causam dano auditivo cumulativo), luvas aderentes, bota de couro com solado firme e **calça ou perneira anticorte**.',
          '**Teste do freio de corrente antes de cada serviço:** acione o protetor de mão dianteiro para verificar se a corrente trava imediatamente. Nunca trabalhe com o freio quebrado, folgado ou sem os pinos pega-corrente.',
          '**Nunca trabalhe sozinho em derrubada:** avise alguém, mantenha crianças, cães e curiosos bem afastados do raio de queda e verifique se há galhos secos soltos no alto antes de iniciar o entalhe.',
        ],
        callout: {
          tone: 'tip',
          title: 'Dica rápida de transporte e guarda',
          text: 'Sempre encaixe a capa protetora no sabre ao caminhar pelo sítio ou transportar no carro. Se a motosserra for ficar parada por mais de um mês, esgote o tanque de combustível e ligue brevemente até apagar para não ressecar os diafragmas do carburador.',
        },
      },
      {
        id: 'checklist-compra',
        heading: 'Checklist de 6 pontos antes de fechar a compra',
        paragraphs: [
          'Use este resumo rápido para conferir se o modelo escolhido realmente combina com a sua propriedade antes de finalizar o pedido no Mercado Livre:',
        ],
        bullets: [
          '1. **Frequência real de uso:** uso semanal curto e poda pede 30–38 cc leve; toras mensais pedem 52–55 cc ocasional; madeira densa diária exige projeto profissional acima de 60 cc.',
          '2. **Classificação no manual oficial:** desconfie de títulos com a palavra "Profissional" sem confirmação de cárter em magnésio ou especificação do fabricante.',
          '3. **Tamanho de sabre coerente:** sabres de 12"–14" são mais ágeis e seguros para poda; 18" atendem a maioria das toras médias de sítio; 20" exigem mais força e atenção no manejo.',
          '4. **Peças e assistência próximas:** confirme onde encontrar correntes, sabres, filtros de ar e velas na sua cidade — marcas como [Stihl](/guias/marca-stihl/), Husqvarna e [Toyama](/guias/marca-toyama/) facilitam essa busca.',
          '5. **Nota fiscal e vendedor:** guarde a nota fiscal para registrar no IBAMA e garantir atendimento em garantia de fábrica (especialmente se não for Loja Oficial da marca).',
          '6. **Inspeção nos primeiros 30 dias:** confira corrente, sabre, parafusos, capa protetora, ferramenta de ajuste e funcionamento do freio de corrente assim que abrir a caixa.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Uma motosserra 52 cc anunciada como "profissional" aguenta trabalho diário pesado?',
        answer:
          'Normalmente não. Em muitos anúncios de marketplace, "profissional" é apenas termo comercial no título. Equipamentos genuinamente profissionais (como a Husqvarna 61) trazem cárter em magnésio, virabrequim em 3 peças, documentação clara de uso intensivo e preço compatível com essa construção. Já modelos de entrada de 52 cc são adequados para uso eventual e intermitente.',
      },
      {
        question: 'Qual tamanho de sabre é mais indicado para poda e lenha em sítio pequeno?',
        answer:
          'Para poda de pomar, galhos e lenha fina, sabres de 12" a 14" (como Stihl MS 162 e Husqvarna 120) entregam controle muito bom e menor peso. Se você também precisa cortar troncos médios de eucalipto ou árvores caídas eventualmente, sabres de 18" (como Toyama TCS58H-18SNB ou Vulcan VSL550) oferecem alcance adicional mantendo boa praticidade.',
      },
      {
        question: 'Toda motosserra a gasolina precisa de registro no IBAMA?',
        answer:
          'Sim. A legislação federal brasileira exige cadastro e emissão da Licença para Porte e Uso de Motosserra (LPU) junto ao IBAMA para o porte e uso de motosserras a gasolina, mesmo em sítios pequenos e chácaras particulares.',
      },
      {
        question: 'Qual o maior erro de quem compra a primeira motosserra?',
        answer:
          'Os três erros mais frequentes são: usar óleo queimado na lubrificação da corrente, deixar mistura de gasolina e óleo 2T velha parada no tanque por meses e insistir no corte com corrente cega (o que força o motor e superaquece o sabre).',
      },
      {
        question: 'Por que os preços exibidos nos cards têm data de coleta?',
        answer:
          'Preços, estoques e fretes no Mercado Livre mudam com frequência. Mostrar o valor junto da data real da consulta garante transparência e serve como referência editorial antes de você conferir o valor atualizado diretamente na oferta.',
      },
    ],
  },
  {
    slug: 'rocadeira-43cc-ou-52cc',
    kind: 'tech',
    title: 'Roçadeira 43cc ou 52cc: Como Dimensionar para o Sítio',
    shortTitle: 'Roçadeira 43cc ou 52cc',
    seoTitle: 'Roçadeira 43cc ou 52cc: Como Dimensionar para o Sítio',
    metaDescription:
      'Entenda a diferença técnica entre roçadeiras 43cc e 52cc: peso, torque, vegetação, consumo e critérios práticos para escolher sem erro no sítio.',
    summaryAnswer:
      'A escolha entre 43cc e 52cc depende principalmente da densidade da vegetação e do tempo contínuo de operação. Motores na faixa de 41,5cc a 43cc tendem a equilibrar peso menor e ergonomia para manutenção periódica de quintais e chácaras, enquanto motores de 52cc entregam reserva de torque para capim fechado, braquiária e uso frequente com lâmina metálica.',
    updatedAt: '30/12/2026',
    readingTime: '7 min de leitura',
    relatedCategorySlugs: ['rocadeiras-a-gasolina', 'rocadeiras-a-bateria'],
    relatedGuideSlugs: [
      'rocadeira-2-tempos-ou-4-tempos',
      'rocadeira-a-gasolina-eletrica-ou-bateria',
      'mistura-oleo-2-tempos-rocadeira',
      'fio-de-nylon-ou-lamina-rocadeira',
      'qual-rocadeira-comprar-para-sitio',
    ],
    sections: [
      {
        id: 'criterios-tecnicos',
        heading: 'Critérios objetivos entre a faixa 43cc e a faixa 52cc',
        paragraphs: [
          'Antes de olhar apenas o número de cilindradas no título do anúncio, vale cruzar o tamanho da área com o estágio do mato e a duração típica de cada sessão de roçada. Na prática de campo, subir de faixa traz mais folga em touceiras fechadas, mas também exige ajuste cuidadoso do cinto e atenção ao consumo por hora.',
        ],
        table: {
          caption: 'Parâmetros conceituais de dimensionamento (referência editorial)',
          headers: ['Critério', 'Faixa 41,5cc a 43cc (2T)', 'Faixa 52cc (2T)'],
          rows: [
            [
              'Peso e ergonomia',
              'Geralmente mais fácil de manobrar em declives, bordas e perto de cercas',
              'Exige cinto duplo bem regulado e apoio de ombro reforçado em jornadas longas',
            ],
            [
              'Torque sob carga',
              'Adequado para grama alta e mato ralo a médio; pode cair rotação em touceiras fechadas',
              'Maior reserva de cilindrada para capim denso e lâminas metálicas',
            ],
            [
              'Consumo e mistura 2T',
              'Consumo geralmente moderado; sempre seguir a proporção óleo/gasolina do manual',
              'Tende a consumir mais combustível por hora em aceleração máxima',
            ],
            [
              'Perfil típico de terreno',
              'Quintais amplos, chácaras e manutenção recorrente com fio de nylon',
              'Sítios médios, capim alto, braquiária e rebrotas lenhosas leves',
            ],
          ],
        },
      },
      {
        id: 'faixa-43cc',
        heading: 'Quando faz sentido ficar na faixa 43cc (uso moderado)',
        paragraphs: [
          'Se a propriedade recebe manutenção regular e a maior parte do serviço usa carretel de nylon em grama, capim fino e ervas daninhas, a faixa de 41,5cc a 43cc costuma oferecer ótimo equilíbrio entre manobrabilidade e economia de combustível.',
          'No catálogo ativo do portal em [roçadeiras a gasolina](/categorias/rocadeiras-a-gasolina/), você pode consultar individualmente as análises técnicas de modelos dessa faixa: [Toyama TBC43H 42,7cc](/artigos/rocadeira-toyama-tbc43h-43cc/), [FortG FG9130 43cc](/artigos/rocadeira-fortg-fg9130-43cc-2t/) e [Vonder RGP 415E 41,5cc (Partida Elétrica)](/artigos/rocadeira-vonder-rgp-415e-partida-eletrica/).',
        ],
        bullets: [
          'Boa opção quando a área tem manutenção periódica com grama alta e mato fino.',
          'Favorece sessões curtas com menor fadiga nos braços e ombros.',
          'Confirme sempre o tipo de partida (manual retrátil ou elétrica) e o peso real com tanque cheio.',
        ],
      },
      {
        id: 'faixa-52cc',
        heading: 'Quando partir para 52cc (capim denso e lâmina)',
        paragraphs: [
          'Quando o terreno fica semanas sem limpeza, acumula braquiária fechada ou exige cortes frequentes com lâmina metálica de 3 pontas, a folga de torque da faixa 52cc ajuda a manter a rotação estável sem forçar tanto o motor sob carga.',
          'Entre as análises individuais publicadas no Guia do Sítio para essa cilindrada, consulte [Vulcan Trent VR520HB 52cc](/artigos/rocadeira-vulcan-vr520hb-52cc/), [Branco BR-52G 52cc](/artigos/rocadeira-branco-br-52g/), [Toyama TBC52H 52cc](/artigos/rocadeira-toyama-tbc52h-52cc/) e [The Black Tools BRO520 52cc](/artigos/rocadeira-the-black-tools-bro520-52cc/).',
        ],
        bullets: [
          'Indicada quando há capim grosso, braquiária fechada ou rebrotas lenhosas leves.',
          'Exige atenção extra ao ajuste do cinto de sustentação e à proteção contra projeção de pedras.',
          'Em anúncios de marketplace, valide peso a seco, tubo (26 mm ou 28 mm) e acessórios inclusos no manual oficial.',
        ],
        callout: {
          tone: 'tip',
          title: 'Regra de ouro antes de abastecer',
          text: 'Tanto em motores 43cc quanto 52cc de ciclo 2 tempos, nunca use gasolina pura. Confira a tabela prática por litro no nosso guia de mistura de óleo 2T e siga sempre a proporção indicada no manual da sua máquina.',
        },
      },
      {
        id: 'checklist-43-52',
        heading: 'Checklist pré-compra para não errar na cilindrada',
        paragraphs: [
          'Use estes pontos rápidos ao revisar a ficha técnica e o manual oficial antes de fechar o pedido:',
        ],
        bullets: [
          'Confirme a potência nominal em kW ou HP e a proporção exata de óleo 2T no manual do fabricante.',
          'Verifique se a haste é inteiriça ou bipartida e o diâmetro do eixo/tubo antes de planejar ponteiras extras.',
          'Confira se o kit acompanha cinto duplo, protetor de corte, carretel de nylon, lâmina e ferramentas de montagem.',
          'Para entender a diferença entre motores com mistura e cárter separado, consulte o guia [Roçadeira 2 Tempos ou 4 Tempos](/guias/rocadeira-2-tempos-ou-4-tempos/).',
        ],
      },
    ],
    faqs: [
      {
        question: 'Roçadeira 52cc gasta muito mais gasolina que uma 43cc?',
        answer:
          'O consumo varia conforme a abertura do acelerador e a resistência do mato. Em vegetação fechada, um motor 52cc tende a consumir um pouco mais por hora, mas pode concluir a mesma área com menos esforço e menos passadas.',
      },
      {
        question: 'Posso usar lâmina metálica em roçadeira 43cc?',
        answer:
          'Muitas roçadeiras na faixa de 41,5cc a 43cc aceitam lâmina de 3 pontas quando o manual autoriza e o protetor correto está instalado. Em áreas com pedras, use apenas fio de nylon.',
      },
      {
        question: 'A cilindrada sozinha define a durabilidade da máquina?',
        answer:
          'Não. Qualidade de carburador, filtragem de ar, proporção correta da mistura de óleo 2T, combustível fresco e reaperto periódico dos parafusos pesam tanto quanto a cilindrada nominal.',
      },
      {
        question: 'Onde consultar a proporção certa de óleo 2 tempos?',
        answer:
          'A proporção oficial (25:1, 40:1 ou 50:1) consta sempre no manual de instruções do fabricante. Você também pode conferir a conversão pronta em ml por litro no guia Mistura de Óleo 2T para Roçadeira.',
      },
    ],
  },
  {
    slug: 'mistura-oleo-2-tempos-rocadeira',
    kind: 'tech',
    title: 'Mistura de Óleo 2T para Roçadeira: Tabela 25:1, 40:1 e 50:1',
    shortTitle: 'Mistura de Óleo 2T para Roçadeira',
    seoTitle: 'Mistura de Óleo 2T para Roçadeira: Tabela 25:1 e 50:1',
    metaDescription:
      'Aprenda a mistura correta de óleo 2 tempos e gasolina para roçadeira (25:1, 40:1 e 50:1) com tabela prática por litro para evitar danos ao motor.',
    summaryAnswer:
      'A regra de ouro para roçadeiras 2 tempos é seguir sempre a proporção indicada no manual oficial do fabricante (e no rótulo do óleo 2T utilizado): as mais comuns são 25:1 (40 ml de óleo por litro de gasolina), 40:1 (25 ml/L) e 50:1 (20 ml/L). Nunca abasteça gasolina pura nem faça a medição no olho, pois óleo de menos funde o pistão e óleo demais carboniza a vela e o escapamento.',
    updatedAt: '30/12/2026',
    readingTime: '6 min de leitura',
    relatedCategorySlugs: ['rocadeiras-a-gasolina', 'motosserras-a-gasolina'],
    relatedGuideSlugs: [
      'rocadeira-2-tempos-ou-4-tempos',
      'rocadeira-43cc-ou-52cc',
      'fio-de-nylon-ou-lamina-rocadeira',
      'qual-rocadeira-comprar-para-sitio',
    ],
    sections: [
      {
        id: 'tabela-mistura',
        heading: 'Tabela prática de mistura óleo 2T por litro de gasolina',
        paragraphs: [
          'Use sempre um recipiente dosador graduado e próprio para combustível. Adicione primeiro parte da gasolina, depois a medida exata de óleo 2 tempos, complete com o restante da gasolina e agite bem antes de abastecer o tanque da roçadeira.',
        ],
        table: {
          caption: 'Conversão exata de óleo 2 tempos (em ml) para 1 L, 2 L e 5 L de gasolina comum',
          headers: ['Proporção', 'Óleo por 1 L', 'Óleo por 2 L', 'Óleo por 5 L', 'Uso mais comum'],
          rows: [
            ['25:1', '40 ml', '80 ml', '200 ml', 'Maioria dos motores 2T com óleo mineral convencional'],
            ['40:1', '25 ml', '50 ml', '125 ml', 'Alguns óleos semissintéticos ou sintéticos quando indicado no manual'],
            ['50:1', '20 ml', '40 ml', '100 ml', 'Linhas com óleo sintético específico recomendado pelo fabricante'],
          ],
        },
        callout: {
          tone: 'warning',
          title: 'Atenção a erros frequentes em anúncios de marketplace',
          text: 'Muitas fichas automáticas exibem "tanque de óleo separado" ou capacidades absurdas (como 900 ml ou 5 L) em roçadeiras 2 tempos. Motores 2T não têm cárter de óleo: a lubrificação vai sempre misturada diretamente à gasolina no tanque principal.',
        },
      },
      {
        id: 'como-preparar-4-passos',
        heading: 'Como preparar a mistura em 4 passos sem erro',
        paragraphs: [
          'Seguir uma sequência fixa evita decantação de óleo no fundo do carburador e garante lubrificação uniforme desde a primeira partida:',
        ],
        bullets: [
          '**1. Use gasolina comum limpa e recente:** prefira combustível recém-comprado em posto confiável e evite guardar mistura pronta por mais de 30 dias.',
          '**2. Meça com frasco graduado ou seringa:** coloque primeiro metade da gasolina em um galão próprio (nunca misture diretamente no tanque da roçadeira).',
          '**3. Adicione a medida exata de óleo 2T e agite:** acrescente o volume correspondente à tabela, feche bem o galão e agite por cerca de 20 a 30 segundos.',
          '**4. Complete o restante da gasolina e agite novamente:** isso garante distribuição homogênea antes de abastecer o equipamento.',
        ],
      },
      {
        id: 'erros-comuns',
        heading: 'Erros comuns que travam o motor ou carbonizam a vela',
        paragraphs: [
          'Grande parte das falhas de partida, perda de força e queixas em garantia nasce de pequenos descuidos no preparo e armazenamento do combustível:',
        ],
        bullets: [
          '**Gasolina velha ou parada no tanque:** evite guardar gasolina misturada por mais de 30 dias. Combustível oxidado entope membranas do carburador e resseca mangueiras.',
          '**Óleo errado (de carro ou 4 tempos):** nunca use óleo 10W30, 15W40 ou óleo queimado na mistura. Apenas óleo específico para motores 2 tempos refrigerados a ar queima corretamente.',
          '**Mistura sem agitar ou direto no tanque:** sempre misture fora da máquina em frasco dosador limpo e agite vigorosamente para homogeneizar antes de despejar.',
          '**Confundir 2 tempos com 4 tempos:** em roçadeiras 4T a gasolina entra pura e o óleo vai no cárter. Veja detalhes no guia [Roçadeira 2 Tempos ou 4 Tempos](/guias/rocadeira-2-tempos-ou-4-tempos/).',
        ],
      },
      {
        id: 'conferencias-manuais',
        heading: 'Exemplos de conferência documental em modelos do catálogo',
        paragraphs: [
          'Na categoria de [roçadeiras a gasolina](/categorias/rocadeiras-a-gasolina/), nossas análises conferem a proporção de óleo 2T diretamente nos manuais e fichas oficiais disponíveis. Entre os exemplos já documentados estão:',
        ],
        bullets: [
          '[Nakasaki 2T 78cc (079)](/artigos/rocadeira-nakasaki-2t-78cc-3hp/) — manual em PDF não localizado publicamente; o guia alerta para conferir o manual impresso da caixa antes de definir entre 25:1 e outra proporção.',
          '[Vulcan Trent VR520HB 52cc (058)](/artigos/rocadeira-vulcan-vr520hb-52cc/) e [Vulcan VR620H 62cc (081)](/artigos/rocadeira-vulcan-vr620h-62cc/) — atenção ao erro de ficha do ML que cita tanque de óleo separado em motor 2T; proporção oficial 25:1 (40 ml/L).',
          '[Vonder RGP 415E 41,5cc (083)](/artigos/rocadeira-vonder-rgp-415e-partida-eletrica/) — ficha oficial Vonder confirma mistura 25:1 (40 ml de óleo 2T por litro de gasolina comum) com frasco dosador incluso.',
          '[Stihl FS 55 (071)](/artigos/rocadeira-stihl-fs-55/), [Stihl FS 85 (072)](/artigos/rocadeira-stihl-fs-85/) e [Stihl FS 120 (073)](/artigos/rocadeira-stihl-fs-120/) — todas operam em ciclo 2 tempos com mistura no próprio tanque; siga rigorosamente o manual oficial Stihl para o tipo de óleo utilizado.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Posso usar gasolina aditivada na mistura 2 tempos?',
        answer:
          'A recomendação mais segura é seguir o manual do fabricante — muitos manuais brasileiros indicam gasolina comum fresca de posto confiável, evitando aditivada antiga ou com excesso de solventes que podem ressecar diafragmas do carburador.',
      },
      {
        question: 'O que acontece se eu colocar óleo 2T a mais na gasolina?',
        answer:
          'O excesso de óleo gera fumaça densa, suja rapidamente a vela de ignição, carboniza o escapamento e reduz a potência do motor. Meça sempre com frasco graduado.',
      },
      {
        question: 'Por quanto tempo posso guardar a gasolina já misturada com óleo 2T?',
        answer:
          'O ideal é preparar apenas o volume que será usado na semana e não ultrapassar cerca de 30 dias armazenada em galão bem vedado e protegido do sol e calor.',
      },
      {
        question: 'E se a minha roçadeira for ficar parada por mais de um mês?',
        answer:
          'Esgote o combustível do tanque e deixe o motor funcionar brevemente em marcha lenta até apagar sozinho, evitando acúmulo de resina no carburador.',
      },
    ],
  },
  {
    slug: 'fio-de-nylon-ou-lamina-rocadeira',
    kind: 'tech',
    title: 'Fio de Nylon, Lâmina de 3 Pontas ou Fio de Aço: Quando Usar na Roçadeira',
    shortTitle: 'Fio de Nylon ou Lâmina na Roçadeira',
    seoTitle: 'Fio de Nylon ou Lâmina na Roçadeira: Quando Usar',
    metaDescription:
      'Entenda quando usar fio de nylon, lâmina de 3 pontas ou fio de aço na roçadeira com segurança, evitando quebras, acidentes e desgaste no equipamento.',
    summaryAnswer:
      'Use fio de nylon para grama, capim fino e cortes próximos a muros, calçadas, cercas e áreas com pedras — ele reduz o risco de tranco e arremesso grave. Use lâmina de 3 pontas (ou disco específico autorizado no manual) apenas em capim alto, mato denso e moitas sem pedras escondidas. Já acessórios de fio de aço têm uso restrito em frestas de calçada e exigem cautela redobrada contra ejeção de arames e fragmentos.',
    updatedAt: '30/12/2026',
    readingTime: '7 min de leitura',
    relatedCategorySlugs: ['rocadeiras-a-gasolina', 'rocadeiras-a-bateria'],
    relatedGuideSlugs: [
      'rocadeira-43cc-ou-52cc',
      'mistura-oleo-2-tempos-rocadeira',
      'qual-rocadeira-comprar-para-sitio',
      'rocadeira-a-gasolina-eletrica-ou-bateria',
    ],
    sections: [
      {
        id: 'nylon-ou-lamina',
        heading: 'Quando usar fio de nylon e quando usar lâmina de 3 pontas',
        paragraphs: [
          'Escolher o implemento de corte adequado ao terreno protege o operador, evita empenamento do eixo cardan e prolonga a vida útil da caixa de transmissão. O erro mais comum é tentar economizar tempo usando lâmina metálica perto de mourões, pedras ou meio-fio.',
        ],
        table: {
          caption: 'Guia prático de aplicação por tipo de vegetação e solo (uso seguro)',
          headers: ['Implemento', 'Indicação principal', 'Principal cuidado de segurança'],
          rows: [
            [
              'Fio de nylon (carretel)',
              'Grama, capim fino, acabamento perto de muros, árvores, cercas e terrenos com pedras',
              'Use a bitola indicada no manual e respeite a faca aparadora da guarda de proteção',
            ],
            [
              'Lâmina de 3 pontas',
              'Capim alto, braquiária, macegas e ervas daninhas fibrosas em terreno limpo',
              'Nunca opere em locais com pedras, tocos ocultos, arame ou concreto (risco de rebote)',
            ],
            [
              'Fio de aço (trançado / escova)',
              'Uso pontual em frestas de calçadas, paralelepípedos e limo/mato entre blocos',
              'Risco elevado de soltar pontas metálicas e sobrecarregar a transmissão em rotações altas',
            ],
          ],
        },
      },
      {
        id: 'fio-de-aco',
        heading: 'Fio de aço para roçadeira: cuidados essenciais antes de usar',
        paragraphs: [
          'Acessórios de fio de aço e cabeçotes tipo escova ganharam grande interesse de busca para limpar ervas daninhas entre calçadas e bloquetes. Apesar de eficientes em áreas pontuais de concreto, eles não substituem o nylon no gramado nem a lâmina no pasto.',
        ],
        bullets: [
          'Verifique no manual oficial se a sua roçadeira aceita cabeçotes metálicos pesados — em máquinas leves ou de eixo fino, o peso extra pode acelerar o desgaste da embreagem e das engrenagens.',
          'Durante o uso, fios metálicos sofrem fadiga e podem se romper em alta velocidade, sendo arremessados como pequenos projéteis.',
          'Mantenha pessoas, animais e veículos a pelo menos 15 metros de distância (consulte o raio de segurança do manual do seu modelo).',
        ],
      },
      {
        id: 'epi-obrigatorio',
        heading: 'EPI obrigatório e conferência de modelos do catálogo',
        paragraphs: [
          'Qualquer implemento de corte — seja nylon, lâmina metálica ou fio de aço — exige equipamento de proteção individual completo e a guarda protetora devidamente instalada na haste.',
        ],
        bullets: [
          '**Proteção facial e ocular:** óculos de segurança junto com viseira telada ou policarbonato contra pedras e fragmentos.',
          '**Proteção auditiva:** protetor auricular ou abafador (roçadeiras a gasolina superam facilmente 100 dB).',
          '**Proteção de pernas, mãos e pés:** perneira ou caneleira resistente, calça comprida, luvas aderentes e bota fechada.',
          'Confira nas análises individuais como cada máquina trata o sistema de corte e a guarda protetora em [roçadeiras a gasolina](/categorias/rocadeiras-a-gasolina/): [Stihl FS 85 (072)](/artigos/rocadeira-stihl-fs-85/), [Stihl FS 120 (073)](/artigos/rocadeira-stihl-fs-120/), [Branco BR-52G (061)](/artigos/rocadeira-branco-br-52g/) e [Toyama TBC52H (060)](/artigos/rocadeira-toyama-tbc52h-52cc/).',
          'Para dimensionar a cilindrada adequada ao tipo de implemento, leia também [Roçadeira 43cc ou 52cc](/guias/rocadeira-43cc-ou-52cc/).',
        ],
      },
    ],
    faqs: [
      {
        question: 'Posso usar lâmina de 3 pontas perto de pedras ou meio-fio?',
        answer:
          'Não. O impacto da lâmina metálica em pedras, arames ou concreto pode causar rebote perigoso, trincar o disco e danificar a transmissão. Nessas áreas use apenas carretel de nylon.',
      },
      {
        question: 'Fio de aço estraga a roçadeira?',
        answer:
          'Em uso ocasional em frestas de calçada e respeitando a compatibilidade de rosca e peso do fabricante, pode ser usado com cautela. Em máquinas leves ou em impacto contínuo no chão duro, o peso extra força embreagem e rolamentos.',
      },
      {
        question: 'Qual espessura de fio de nylon escolher?',
        answer:
          'Consulte sempre o limite do carretel e do manual da sua roçadeira (geralmente entre 2,0 mm e 3,0 mm em modelos laterais a gasolina). Fios grossos demais sobrecarregam motores menores.',
      },
      {
        question: 'Preciso usar perneira mesmo trabalhando só com fio de nylon?',
        answer:
          'Sim. Mesmo com nylon, pequenas pedras, cacos e galhos são arremessados em alta velocidade contra as canelas. Óculos, viseira, protetor auricular, perneira e bota são indispensáveis.',
      },
    ],
  },
  {
    slug: 'qual-rocadeira-comprar-para-sitio',
    kind: 'tech',
    title: 'Qual Roçadeira Comprar para Sítio e Chácara: Guia por Cenário de Terreno',
    shortTitle: 'Qual Roçadeira Comprar para Sítio',
    seoTitle: 'Qual Roçadeira Comprar para Sítio e Chácara?',
    metaDescription:
      'Guia prático para escolher a roçadeira ideal por tamanho de terreno e tipo de mato: quintal, chácara, capim alto ou pasto denso, sem erro na compra.',
    summaryAnswer:
      'A roçadeira certa para o seu sítio ou chácara deve ser escolhida pela combinação de três fatores reais: tipo de vegetação, tamanho da área e frequência de uso — não apenas pela cilindrada ou preço. Abaixo organizamos os cenários práticos mais comuns com links individuais para as análises documentais já publicadas no portal, sem ranking nem comparação direta entre anúncios.',
    updatedAt: '30/12/2026',
    readingTime: '8 min de leitura',
    relatedCategorySlugs: ['rocadeiras-a-gasolina', 'rocadeiras-a-bateria'],
    relatedGuideSlugs: [
      'rocadeira-43cc-ou-52cc',
      'rocadeira-2-tempos-ou-4-tempos',
      'rocadeira-a-gasolina-eletrica-ou-bateria',
      'mistura-oleo-2-tempos-rocadeira',
      'fio-de-nylon-ou-lamina-rocadeira',
    ],
    sections: [
      {
        id: 'quintal-pequeno',
        heading: 'Cenário 1 — Quintal pequeno, jardim e acabamento leve',
        paragraphs: [
          'Para bordas de gramado, canteiros, calçadas e áreas pequenas perto da casa onde silêncio, leveza e zero mistura de combustível contam mais do que potência bruta, vale olhar primeiro a categoria de [roçadeiras a bateria](/categorias/rocadeiras-a-bateria/).',
          'Entre os modelos individuais já analisados nesse perfil estão [The Black Tools TCG21C-2B 21V](/artigos/rocadeira-a-bateria-the-black-tools-tcg21c-2b/) e [LUCKSYS 21V com 2 Baterias e Rodas](/artigos/rocadeira-a-bateria-lucksys-21v-2-baterias-rodas/).',
        ],
      },
      {
        id: 'chacara-periodica',
        heading: 'Cenário 2 — Chácara de manutenção periódica (grama e mato médio)',
        paragraphs: [
          'Quando o terreno já exige autonomia sem depender de bateria ou extensão elétrica, mas a roçada acontece regularmente antes de o mato virar capoeira, modelos a gasolina leves ou intermediários oferecem boa ergonomia.',
          'Consulte individualmente na categoria de [roçadeiras a gasolina](/categorias/rocadeiras-a-gasolina/): [Toyama TBC43H 42,7cc](/artigos/rocadeira-toyama-tbc43h-43cc/), [Stihl FS 55 (071)](/artigos/rocadeira-stihl-fs-55/) e [Vonder RGP 415E 41,5cc com Partida Elétrica (083)](/artigos/rocadeira-vonder-rgp-415e-partida-eletrica/).',
        ],
      },
      {
        id: 'sitio-capim-alto',
        heading: 'Cenário 3 — Sítio médio com capim alto, braquiária e pasto',
        paragraphs: [
          'Em terrenos maiores que passam semanas entre uma limpeza e outra, com capim denso ou uso frequente de lâmina de 3 pontas, é importante contar com cilindrada e construção compatíveis com carga contínua.',
          'As análises documentais disponíveis para esse cenário incluem: [Branco BR-52G 52cc](/artigos/rocadeira-branco-br-52g/), [Vulcan Trent VR520HB 52cc](/artigos/rocadeira-vulcan-vr520hb-52cc/), [Vulcan VR620H 62cc (081)](/artigos/rocadeira-vulcan-vr620h-62cc/) e [Stihl FS 120 (073)](/artigos/rocadeira-stihl-fs-120/).',
        ],
      },
      {
        id: 'operacao-silenciosa-4t',
        heading: 'Cenário 4 — Operação mais silenciosa e sem mistura de óleo 2T',
        paragraphs: [
          'Quem prefere abastecer com gasolina pura e controlar o óleo separadamente no cárter — reduzindo fumaça e ruído durante o trabalho em áreas residenciais amplas ou condomínios — pode avaliar modelos com motor 4 tempos.',
          'No catálogo ativo, confira as fichas individuais de [Honda UMK435 35,8cc 4T](/artigos/rocadeira-honda-umk435-4-tempos/), [Honda UMK450 47,9cc 4T](/artigos/rocadeira-honda-umk450-4-tempos/) e [Toyama TBC40X-4S 38,9cc 4T](/artigos/rocadeira-toyama-tbc40x-4s-4-tempos/).',
        ],
      },
      {
        id: 'checklist-pre-compra',
        heading: 'Checklist pré-compra para qualquer cenário',
        paragraphs: [
          'Antes de finalizar o pedido em qualquer categoria, confirme estes cinco pontos práticos:',
        ],
        bullets: [
          '**Manual oficial e código do modelo:** valide cilindrada, potência, peso real abastecido e tipo de óleo ou mistura antes de comprar.',
          '**Garantia e nota fiscal:** em vendedores terceiros, confirme emissão de nota fiscal e prazo real de fábrica (evite confiar apenas no resumo automático do anúncio).',
          '**Estoque e itens inclusos:** verifique se cinto, lâmina, carretel, frasco dosador e protetor de corte constam na caixa — registre vídeo ao abrir.',
          '**Rede de assistência e peças:** marcas com código de fabricante claro facilitam encontrar filtros, velas, molas de partida e carretéis depois de anos de uso.',
          '**EPIs completos:** separe orçamento para óculos, viseira, protetor auricular, perneira/caneleira e bota fechada.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Qual o maior erro ao escolher uma roçadeira para sítio?',
        answer:
          'Olhar apenas o número de cilindradas ou o menor preço, ignorando o tipo de vegetação, o peso abastecido, a existência de manual oficial e a disponibilidade de peças de reposição.',
      },
      {
        question: 'Roçadeira 4 tempos dispensa totalmente o óleo?',
        answer:
          'Não. Ela dispensa misturar óleo na gasolina, mas possui cárter próprio que exige verificação de nível e trocas periódicas de óleo lubrificante conforme o manual.',
      },
      {
        question: 'Vale a pena ter roçadeira a bateria em um sítio grande?',
        answer:
          'Modelos a bateria 21V são práticos como apoio rápido para jardins e acabamentos perto da sede. Para capim alto, pasto ou grandes metragens longe de tomadas, máquinas a gasolina oferecem autonomia muito maior.',
      },
      {
        question: 'Qual equipamento de proteção devo comprar junto com a roçadeira?',
        answer:
          'No mínimo óculos de segurança, viseira facial, protetor auricular, luvas, calça comprida com perneira/caneleira e bota fechada antiderrapante.',
      },
    ],
  },
];

export const GUIDE_BY_SLUG = new Map<string, EditorialGuide>(GUIDES.map((g) => [g.slug, g]));

export function getBrandGuideForProduct(product: Product): EditorialGuide | null {
  const brandNorm = product.brand.trim().toLowerCase();
  return (
    GUIDES.find((g) => {
      if (g.kind !== 'brand' || !g.brandMatch) return false;
      const target = g.brandMatch.toLowerCase();
      return brandNorm === target || brandNorm.startsWith(`${target} `);
    }) ?? null
  );
}

export function getTechGuideForCategory(categorySlug: string): EditorialGuide | null {
  if (categorySlug === 'rocadeiras-a-gasolina') {
    return GUIDE_BY_SLUG.get('rocadeira-2-tempos-ou-4-tempos') ?? null;
  }
  if (categorySlug === 'rocadeiras-a-bateria') {
    return GUIDE_BY_SLUG.get('rocadeira-a-gasolina-eletrica-ou-bateria') ?? null;
  }
  if (categorySlug === 'motosserras-a-gasolina') {
    return GUIDE_BY_SLUG.get('motosserra-uso-leve-ou-profissional') ?? null;
  }
  return null;
}

export function getTechGuidesForCategory(categorySlug: string): EditorialGuide[] {
  const primary = getTechGuideForCategory(categorySlug);
  const extras = GUIDES.filter(
    (g) =>
      g.kind === 'tech' &&
      g.relatedCategorySlugs.includes(categorySlug) &&
      g.slug !== primary?.slug
  );
  return primary ? [primary, ...extras] : extras;
}

export function getProductsBySlugs(slugs: string[]): Product[] {
  const bySlug = new Map<string, Product>(PRODUCTS.map((p) => [p.slug, p]));
  return slugs.map((s) => bySlug.get(s)).filter((p): p is Product => Boolean(p));
}

export function getProductsForBrandGuide(guide: EditorialGuide): Product[] {
  if (guide.kind !== 'brand' || !guide.brandMatch) return [];
  const target = guide.brandMatch.toLowerCase();
  return PRODUCTS.filter(
    (p) => p.brand.toLowerCase() === target || p.name.toLowerCase().includes(target)
  );
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter((p) => p.categorySlug === product.categorySlug);
  const currentIdx = sameCategory.findIndex((p) => p.slug === product.slug);
  if (sameCategory.length <= 1 || currentIdx === -1) return [];

  const rotated: Product[] = [];
  for (let offset = 1; offset < sameCategory.length && rotated.length < limit; offset++) {
    rotated.push(sameCategory[(currentIdx + offset) % sameCategory.length]);
  }
  return rotated;
}
