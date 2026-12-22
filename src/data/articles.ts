import type { CategoryId, PillarId } from '../utils/links.ts';
import { YOSAKA_63CC_ARTICLE } from './yosaka63ccArticle.ts';

export interface ArticleSpecItem {
  label: string;
  value: string;
  meaning: string;
  isDivergent?: boolean;
  note?: string;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleSentimentBlock {
  kind: 'positivo' | 'atencao' | 'critico';
  label: string;
  subtitle: string;
  summary: string;
}

export interface PriorityArticle {
  linkId: string;
  slug: string;
  pillar: PillarId;
  category: CategoryId;
  title: string;
  shortTitle: string;
  subtitle: string;
  searchIntent: string;
  metaDescription: string;
  publishedAt: string;
  updatedAt: string;
  publishedAtBr: string;
  updatedAtBr: string;
  heroVerdict: string;
  heroHighlights: { label: string; text: string }[];
  quickVerdictParagraphs: string[];
  declaredSpecs: ArticleSpecItem[];
  includedItems: string[];
  unconfirmedItems: string[];
  adAnalysisParagraphs: string[];
  unclearAlertPoints: string[];
  buyerSentiment: ArticleSentimentBlock[];
  worthItList: string[];
  notWorthItList: string[];
  receiptChecklist: string[];
  closingVerdict: string;
  faqs: ArticleFaq[];
}

export const ALL_ARTICLES: PriorityArticle[] = [
  YOSAKA_63CC_ARTICLE,
  {
    linkId: 'rocadeira-gasolina-75cc-3-6hp-knakasaki-motopoda',
    slug: 'rocadeira-knakasaki-75cc-motopoda',
    pillar: 'manutencao',
    category: 'rocadeiras-gasolina',
    title: 'Roçadeira Gasolina 75cc 3.6hp Knakasaki + Motopoda: quando o kit compensa?',
    shortTitle: 'Roçadeira Knakasaki 75cc + Motopoda',
    subtitle:
      'Roçadeira 2 tempos a gasolina Knakasaki 75cc (3,6 hp) com eixo reto rígido de 26 mm e acessório motopoda integrado.',
    searchIntent: 'roçadeira gasolina 75cc knakasaki motopoda para sítio e pasto',
    metaDescription:
      'Análise completa da Roçadeira Gasolina 75cc 3.6hp Knakasaki + Motopoda (MLB63160825): ficha real, divergências do anúncio, vendedor, avaliações e pontos de atenção.',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-22',
    publishedAtBr: '17/12/2026',
    updatedAtBr: '22/12/2026',
    heroVerdict:
      'A Knakasaki 75cc 3,6 hp + Motopoda atende sítios e chácaras que precisam de força para mato alto, vegetação densa e poda eventual de galhos com um único motor. Pela referência de R$ 603,98 (32% OFF com cupom na Loja oficial Led Home, +5 mil vendidos e 4,6/5 em 680 avaliações), entrega relação direta entre potência e preço — desde que você confira a presença da motopoda e do cinto ao abrir a caixa e busque suporte para montagem e partida.',
    heroHighlights: [
      { label: 'Para quem é', text: 'Sítios e chácaras com mato denso e podas ocasionais.' },
      { label: 'Ponto forte', text: 'Motor 75 cc / 3,6 hp, +5 mil vendas e eixo 26 mm (9 estrias).' },
      { label: 'Ponto crítico', text: 'Sem garantia informada, sem manual e relato de motopoda faltante.' },
    ],
    quickVerdictParagraphs: [
      'Para proprietários de sítios e chácaras que precisam encarar vegetação mais pesada (capim alto, mato denso e arbustos) e ainda fazer podas ocasionais de galhos sem investir em duas máquinas separadas, a Knakasaki 75cc combina força declarada (3,6 hp / 75 cc), eixo rígido de 26 mm (9 estrias) e alto volume de aprovação no Mercado Livre.',
      'Ela não substitui uma motosserra dedicada para corte contínuo de toras grossas nem resolve automaticamente a exigência de suporte técnico presencial e manual didático. Como o selo "32% OFF com Cupom" (tabela R$ 899,00; 12x de R$ 58,40; frete grátis) aparece sem código público para visitantes deslogados, faça login na sua conta Mercado Livre para confirmar o cupom antes de fechar o pedido (ou confira as outras 11 opções novas a partir de R$ 610,98).',
    ],
    declaredSpecs: [
      {
        label: 'Marca / Modelo declarado',
        value: 'KNakasaki · + Motopoda',
        meaning: 'Vendedor não confirma formalmente a linha NK-750PRO na ficha; confira a caixa e a etiqueta do motor na entrega.',
        isDivergent: true,
        note: 'Foto de comprador exibe caixa estampada "Nakasaki NK-750PRO 75CC PROFESSIONAL BRUSH CUTTER".',
      },
      {
        label: 'Tipo de motor',
        value: '2 tempos a gasolina',
        meaning: 'Exige mistura de óleo 2T na gasolina. A proporção exata não é informada neste anúncio — valide no adesivo/etiqueta do tanque antes de abastecer.',
      },
      {
        label: 'Cilindrada declarada',
        value: '75 cc',
        meaning: 'Alta cilindrada para lidar com mato alto, braquiária e arbustos mais fechados.',
      },
      {
        label: 'Potência declarada',
        value: '3,6 hp',
        meaning: 'Boa folga de força para uso com lâmina de 3 pontas e acessório de poda em galhos médios.',
      },
      {
        label: 'Tanque de combustível',
        value: '1 L',
        meaning: 'Tanque compacto frente ao porte do motor de 75 cc; espere paradas periódicas em áreas maiores.',
      },
      {
        label: 'Tanque de óleo',
        value: '20 mL',
        meaning: 'Reservatório declarado para o sistema de lubrificação da motopoda (confira nível antes de acionar).',
      },
      {
        label: 'Eixo, tubo e estrias',
        value: 'Eixo reto rígido · Tubo 26 mm · 9 estrias',
        meaning: 'Confirmado pelo vendedor nas perguntas (10/12/2026); padrão facilita localizar peças, cabeçotes e implementos compatíveis.',
      },
      {
        label: 'Guiador e antivibração',
        value: 'Guiador aberto · Sistema antivibração: Sim',
        meaning: 'Ajuda no controle em cortes amplos e reduz parte da fadiga em turnos mais longos.',
      },
      {
        label: 'Guarda de segurança',
        value: 'Sim',
        meaning: 'Protege contra detritos e projeção de pedras durante a roçada.',
      },
      {
        label: 'Peso aproximado',
        value: '~9 kg (conjunto com motopoda)',
        meaning: 'Informado pelo vendedor nas perguntas (20/11/2026); peso elevado para uso prolongado e poda elevada — recomenda-se bom cinto de sustentação.',
        isDivergent: true,
        note: 'Não discriminado na ficha técnica estruturada.',
      },
    ],
    includedItems: [
      'Roçadeira completa (motor 75 cc, haste/guidão e guarda de segurança laranja) — exibido na foto "ITENS INCLUSOS"',
      'Acessório motopoda (sabre + corrente)',
      'Lâmina metálica de 3 pontas (preta)',
      'Carretel de fio de nylon (vermelho/laranja)',
      'Cinto/alça simples de sustentação (atenção: divergência com resposta de IA nas perguntas)',
      'Frasco misturador de combustível',
      'Kit de ferramentas (chave de vela/T, 2 chaves Allen e 4 parafusos)',
      'Vela de ignição (instalada no motor, conforme resposta do vendedor em 18/11/2026)',
    ],
    unconfirmedItems: [
      'Confirmação contratual do cinto/arnês (foto exibe alça simples, mas resposta automática disse não haver menção na descrição)',
      'Código oficial do modelo (NK-750PRO apareceu em caixa de comprador, não na ficha) e padrão de rosca do eixo/carretel',
      'Manual de montagem completo em português (falta citada no resumo de avaliações)',
      'Prazo de garantia contratual do fabricante/vendedor',
      'Proporção exata de mistura óleo 2T/gasolina informada pelo fabricante e rotação máxima (RPM)',
    ],
    adAnalysisParagraphs: [
      'A descrição oficial do anúncio foca nos atributos gerais (motor 75 cc / 3,6 hp, motopoda integrada, sistema antivibração e alças ajustáveis), mas é curta e não discrimina a lista de acessórios nem os dados de manutenção (proporção de mistura, RPM, modelo do carburador e garantia). Os itens listados acima constam na 3ª foto ("ITENS INCLUSOS") da galeria.',
      'As informações mais úteis para decisão — tubo de 26 mm, eixo de 9 estrias, peso aproximado de ~9 kg e vela já instalada — vieram das respostas do vendedor na área de Perguntas, reforçando a importância de conferir divergências antes de abastecer. Para verificar o cupom "32% OFF com Cupom" (sem código visível sem login), acesse o anúncio logado no Mercado Livre e confira o valor final no checkout.',
    ],
    unclearAlertPoints: [
      'Cinto/arnês (divergência): a 3ª foto (ITENS INCLUSOS) mostra um cinto simples, mas em 17/11/2026 uma resposta automática de IA do vendedor afirmou que não há menção de cinto/arnês incluso na descrição.',
      'Modelo NK-750PRO (divergência): ficha exibe apenas "+ Motopoda" e o vendedor não confirma NK750 Pro, mas foto enviada por comprador mostra a caixa com identificação "Nakasaki NK-750PRO 75CC PROFESSIONAL BRUSH CUTTER".',
      'Vela de ignição (esclarecimento): aparece solta na 1ª foto e some na 3ª foto; vendedor confirmou em 18/11/2026 que vai instalada no motor.',
      'Descrição incompleta: não lista lâmina, carretel, frasco, chaves, cinto nem motopoda em texto.',
      'Relato de motopoda ausente: em 17/11/2026, um comprador relatou nas perguntas ter recebido a caixa sem o acessório motopoda.',
      'Garantia e cupom: anúncio não informa prazo de garantia de fábrica e não exibe código/instrução de resgate do cupom sem login.',
    ],
    buyerSentiment: [
      {
        kind: 'positivo',
        label: 'Pontos positivos recorrentes',
        subtitle: 'Resumo de opiniões e comentários visíveis',
        summary:
          'Compradores valorizam a máquina como resistente e potente, destacando desempenho em mato alto e limpeza de terrenos/chácaras, além da relação entre potência e preço e da praticidade do acessório motopoda.',
      },
      {
        kind: 'atencao',
        label: 'Pontos de atenção na prática',
        subtitle: 'Relatos entre clientes satisfeitos',
        summary:
          'Falta de um manual de montagem é apontada como inconveniente no resumo geral de opiniões. Mesmo em avaliação 5 estrelas, houve relato de dificuldade inicial de montagem e para dar partida sozinha, exigindo auxílio na primeira vez.',
      },
      {
        kind: 'critico',
        label: 'Críticas e problemas registrados',
        subtitle: 'Percentual de 1★ não divulgado numericamente (escala: +5 mil vendidos)',
        summary:
          'Na coleta pública de 22/12/2026, o filtro de qualificação para notas baixas (1 estrela) não abriu sem autenticação, exibindo apenas os 15 primeiros comentários (todos 5 estrelas). Registro adicional das perguntas (17/11/2026): 1 relato explícito de entrega sem a motopoda. Revalidar manualmente as notas de 1 estrela em próxima rodada.',
      },
    ],
    worthItList: [
      'Você quer alta cilindrada (75 cc / 3,6 hp) por cerca de R$ 604 com frete grátis.',
      'Você precisa de eixo padrão de 26 mm e 9 estrias para facilitar futuras reposições.',
      'Você prefere comprar de Loja Oficial (+100 mil vendas) em um anúncio com +5 mil vendidos e nota 4,6/5.',
      'Você aceita montar sem manual detalhado e conferir todos os itens logo ao abrir a caixa.',
    ],
    notWorthItList: [
      'Você exige garantia contratual expressamente listada no anúncio antes da compra.',
      'Você precisa de manual de montagem passo a passo incluso na caixa para primeira operação.',
      'Você tem dificuldade para operar um conjunto pesado (~9 kg) em podas elevadas sem cinto duplo acolchoado.',
      'Você busca apenas uma roçadeira leve de acabamento para gramado residencial pequeno.',
    ],
    receiptChecklist: [
      'Fotografe a caixa fechada e a etiqueta de envio antes de abrir, registrando também a nota fiscal da Loja oficial Led Home.',
      'Confira item por item antes de abrir combustível: motor 75 cc, haste/guidão, guarda laranja, motopoda (sabre + corrente), lâmina 3 pontas, carretel de nylon, cinto/alça, frasco misturador e kit de ferramentas.',
      'Verifique se a vela de ignição está instalada no motor e inspecione tanque (1 L), reservatório de óleo (20 mL) e carcaça contra trincas de transporte.',
      'Como o anúncio não inclui manual detalhado e não informa a proporção exata de mistura óleo 2T/gasolina, valide a instrução na etiqueta do tanque/caixa e confira o aperto de todos os parafusos antes do primeiro giro.',
      'Se faltar a motopoda, o cinto ou houver avaria incompatível, não abasteça e solicite devolução grátis em até 30 dias pela plataforma Mercado Livre.',
    ],
    closingVerdict:
      'Se o seu objetivo é força bruta de 75 cc com motopoda na faixa de R$ 603,98 (referência com cupom em 22/12/2026), a Knakasaki 75cc concentra alto volume de vendas na categoria — valide o cupom logado no Mercado Livre, confira o conteúdo da caixa imediatamente ao receber e só abasteça depois de checar todos os acessórios.',
    faqs: [
      {
        question: 'A motopoda vem no kit?',
        answer:
          'Sim. Tanto o título quanto as fotos e a resposta do vendedor (20/11/2026) confirmam que acompanha o acessório motopoda (sabre e corrente). Ainda assim, há um relato pontual nas perguntas (17/11/2026) de falta do acessório na entrega — confira imediatamente ao abrir a caixa antes de abastecer.',
      },
      {
        question: 'Qual a medida do tubo e a quantidade de estrias do eixo?',
        answer:
          'Segundo resposta do vendedor nas perguntas (10/12/2026), o tubo tem 26 mm e o eixo interno possui 9 estrias, facilitando compatibilidade com implementos e peças de reposição padrão.',
      },
      {
        question: 'O cinto/arnês de sustentação vem incluso?',
        answer:
          'Há divergência no anúncio: a 3ª foto (ITENS INCLUSOS) mostra um cinto de alça simples preta, mas uma resposta automática de IA do vendedor (17/11/2026) disse que o item não é mencionado na descrição. Confirme na entrega e, para jornadas longas com ~9 kg, avalie um cinto duplo acolchoado.',
      },
      {
        question: 'A vela de ignição acompanha o produto?',
        answer:
          'Sim. Embora apareça solta na foto principal e não conste na 3ª foto de itens inclusos, o vendedor confirmou nas perguntas (18/11/2026) que a vela já vai instalada no motor.',
      },
      {
        question: 'Qual o peso aproximado da máquina?',
        answer:
          'Cerca de 9 kg para o conjunto (roçadeira + motopoda), conforme resposta do vendedor nas perguntas em 20/11/2026.',
      },
      {
        question: 'Qual a garantia desse equipamento?',
        answer:
          'A página do anúncio não informa prazo de garantia contratual/de fábrica. Você conta com devolução grátis em até 30 dias e Compra Garantida do Mercado Livre, além da garantia legal de 90 dias prevista no Código de Defesa do Consumidor para bens duráveis.',
      },
      {
        question: 'Esse modelo é o NK-750PRO?',
        answer:
          'A ficha técnica exibe apenas "Modelo: + Motopoda" e o vendedor afirma não especificar a linha NK750 Pro. Entretanto, uma foto de comprador nas avaliações mostra a caixa estampada com "Nakasaki NK-750PRO 75CC PROFESSIONAL BRUSH CUTTER". Verifique a embalagem recebida.',
      },
    ],
  },
  {
    linkId: 'bomba-pressurizadora-jst-p300-220v-320w',
    slug: 'bomba-pressurizadora-jst-p300-320w',
    pillar: 'agua-irrigacao',
    category: 'bombas-pressurizadoras',
    title: 'Bomba Pressurizadora JST P300 220V 320W: vale para casas de sítio com múltiplos pontos?',
    shortTitle: 'Bomba Pressurizadora JST P300 320W',
    subtitle:
      'Modelo com 15 mca e 3.400 L/h máximos declarados e filtro indispensável na entrada; nota 4,7 no cartão (+10 mil vendidos) e auditoria de comentários/preço pendente.',
    searchIntent: 'bomba pressurizadora jst p300 220v 320w silenciosa para chácara',
    metaDescription:
      'Dados declarados da Bomba Pressurizadora JST P300 220V 320W: 15 mca, 3.400 L/h máx., exigência de filtro e itens pendentes de verificação.',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-18',
    publishedAtBr: '17/12/2026',
    updatedAtBr: '18/12/2026',
    heroVerdict:
      'A JST P300 320W em 220V entrega até 15 mca e 3.400 L/h máximos para casas de sítio onde bombas de 120 W perdem força com dois banheiros abertos. Soma mais de 10 mil vendas e nota 4,7 no cartão, mas ainda aguarda leitura de comentários, loja, preço e garantia.',
    heroHighlights: [
      { label: 'Para quem é', text: 'Casas de chácara 220V com 2 ou mais pontos simultâneos.' },
      { label: 'Ponto forte', text: '15 mca e até 3.400 L/h máximos com operação compacta.' },
      { label: 'Ponto crítico', text: 'Filtro na entrada é indispensável e rede deve ser 220V.' },
    ],
    quickVerdictParagraphs: [
      'Quando a caixa d’água fica baixa e dois pontos (chuveiro + torneira de cozinha ou máquina) funcionam juntos, modelos compactos de 120 W costumam ficar no limite. Com 320 W, 15 mca e vazão máxima declarada de 3.400 L/h, a JST P300 ocupa esse degrau intermediário.',
      'A instalação em imóvel rural exige dois cuidados obrigatórios já confirmados nos dados técnicos: rede elétrica 220V e instalação com filtro na sucção para impedir que partículas vindas de caixas d’água rurais travem o rotor. Dados de preço, cupom, loja e amostra detalhada de comentários seguem em coleta.',
    ],
    declaredSpecs: [
      {
        label: 'Potência declarada',
        value: '320 W · 220V monofásico',
        meaning: 'Maior folga hidráulica que bombas de 120 W; exige circuito 220V.',
      },
      {
        label: 'Altura manométrica máxima',
        value: '15 mca (declarados como máximo)',
        meaning: 'Ganho de pressão indicado até 15 metros de coluna d’água no ponto zero.',
      },
      {
        label: 'Vazão máxima declarada',
        value: '3.400 L/h (declarados como máximo)',
        meaning: 'Suficiente para atender múltiplos pontos internos em queda livre moderada.',
      },
      {
        label: 'Exigência hidráulica crítica',
        value: 'Filtro na entrada é indispensável',
        meaning: 'Protege o mecanismo contra sujeira ou areia da caixa d’água do sítio.',
      },
    ],
    includedItems: [
      'Bomba pressurizadora JST P300 220V 320W',
      'Acessórios de conexão / filtro (confirmar se o filtro acompanha a caixa ou exige compra à parte)',
    ],
    unconfirmedItems: [
      'Se o filtro indispensável e conexões de latão vêm completos na embalagem',
      'Amostra completa de comentários positivos e críticos dos compradores',
      'Faixa de preço arredondada datada, desconto do dia e cupom ativo',
      'Loja vendedora, reputação MercadoLíder, garantia específica e devolução',
      'Foto local verificada do anúncio',
    ],
    adAnalysisParagraphs: [
      'As especificações principais confirmam 320 W em 220V com teto de 15 mca e 3.400 L/h — valores declarados como máximos em bancada, não em tubulação longa com várias curvas.',
      'A advertência sobre filtro indispensável merece destaque especial no meio rural, onde água de poço ou caixa aberta acumula sedimentos. Preço, reputação do vendedor e amostra de reclamações seguem pendentes de auditoria.',
    ],
    unclearAlertPoints: [
      '15 mca e 3.400 L/h são números máximos nominais; a vazão real cai conforme altura e curvas do encanamento.',
      'Opera exclusivamente em 220V — confirme antes de comprar se a sede do sítio for apenas 127V.',
      'Uso sem filtro na entrada pode comprometer sensor/rotor em caixas d’água sem limpeza frequente.',
      'Amostra lida de comentários, loja, faixa de preço e garantia ainda aguardam verificação datada.',
    ],
    buyerSentiment: [
      {
        kind: 'positivo',
        label: 'Indicador preliminar de catálogo',
        subtitle: 'Sinal inicial registrado no cartão do anúncio',
        summary:
          'Volume elevado no catálogo (+10 mil vendidos) e média 4,7 de 5 exibida no cartão do produto.',
      },
      {
        kind: 'critico',
        label: 'Leitura detalhada de comentários pendente',
        subtitle: 'Amostra de elogios e críticas ainda não coletada',
        summary:
          'Para respeitar a metodologia sem suposições, a síntese de elogios, queixas e eventuais falhas de sensor ou ruído aguarda leitura datada dos comentários.',
      },
    ],
    worthItList: [
      'Sua sede tem rede 220V e dois ou mais pontos de consumo abertos ao mesmo tempo.',
      'Você vai instalar registro, proteção elétrica e filtro na entrada após a caixa d’água.',
    ],
    notWorthItList: [
      'Sua propriedade só tem 127V sem previsão de circuito 220V.',
      'Você precisa puxar água de cisterna abaixo do nível da bomba (pressurizadora trabalha afogada).',
    ],
    receiptChecklist: [
      'Confirme na etiqueta da carcaça que a tensão recebida é exatamente 220V.',
      'Confira se o filtro de entrada veio junto com o manual e as conexões antes da instalação.',
      'Instale sempre após a caixa d’água com passagem livre de escorva e proteção contra água da chuva.',
    ],
    closingVerdict:
      'Dimensionamento coerente (320 W, 15 mca, 3.400 L/h máx.) para casas rurais 220V com múltiplos pontos, aguardando conclusão da pesquisa de loja, faixa de preço e amostra de avaliações.',
    faqs: [
      {
        question: 'Por que o filtro na entrada é considerado indispensável na JST P300?',
        answer:
          'Em sítios e chácaras, caixas d’água abastecidas por poço costumam acumular partículas finas de areia ou ferrugem que travam o rotor e o sensor de fluxo quando entram na câmara da bomba.',
      },
      {
        question: '3.400 L/h e 15 mca valem para qualquer encanamento?',
        answer:
          'São valores máximos declarados pelo fabricante em condição ideal. Curvas de 90°, registros parcialmente fechados e distância horizontal reduzem a vazão entregue na ponta.',
      },
    ],
  },
  {
    linkId: 'bomba-pressurizadora-120w-1600lh-tssaper-tbfl120-v2',
    slug: 'bomba-pressurizadora-tssaper-tbfl120-120w',
    pillar: 'agua-irrigacao',
    category: 'bombas-pressurizadoras',
    title: 'Bomba Pressurizadora Tssaper TBFL120 120W 1600L/h: vale para chuveiro e água quente/fria?',
    shortTitle: 'Pressurizadora Tssaper TBFL120 120W',
    subtitle:
      'Modelo unificado (duas ofertas cadastradas no catálogo) de 120W e 1.600 L/h declarados; varredura de foto, avaliações, preço e vendedor ainda pendente.',
    searchIntent: 'bomba pressurizadora tssaper tbfl120 120w 1600lh agua quente e fria',
    metaDescription:
      'Dados preliminares da Bomba Pressurizadora Tssaper TBFL120 120W 1600L/h (ofertas unificadas) e o que falta confirmar antes da compra.',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-18',
    publishedAtBr: '17/12/2026',
    updatedAtBr: '18/12/2026',
    heroVerdict:
      'A Tssaper TBFL120 (120 W, 1.600 L/h declarados para água quente e fria) reúne duas ofertas no catálogo para o mesmo modelo de baixa potência voltado a 1 ou 2 pontos próximos da caixa. Anúncio, foto, faixa de preço, reputação de loja e avaliações ainda aguardam varredura completa.',
    heroHighlights: [
      { label: 'Para quem é', text: '1 chuveiro ou torneira com caixa d’água baixa perto da laje.' },
      { label: 'Ponto forte', text: 'Potência contida de 120 W para água quente e fria.' },
      { label: 'Ponto crítico', text: 'Varredura completa pendente; exige confirmação de tensão.' },
    ],
    quickVerdictParagraphs: [
      'Este registro consolida os dois links da Tssaper TBFL120 em um único modelo editorial (oferta principal e alternativa no Mercado Livre) para evitar duplicidade no catálogo.',
      'Os dados disponíveis até esta edição restringem-se ao título da planilha (120 W, 1.600 L/h, água quente e fria para torneiras e chuveiros). A varredura completa do anúncio, fotos, vendedor, preços, cupom e amostra de avaliações está pendente.',
    ],
    declaredSpecs: [
      {
        label: 'Potência declarada',
        value: '120 W',
        meaning: 'Faixa compacta para reforço leve de 1 a 2 pontos internos.',
      },
      {
        label: 'Vazão anunciada',
        value: '1.600 L/h',
        meaning: 'Adequada a um chuveiro ou torneira; limitada para vários banheiros juntos.',
      },
      {
        label: 'Uso térmico anunciado',
        value: 'Água quente e fria',
        meaning: 'Temperatura máxima exata (°C) aguarda verificação na ficha do anúncio.',
      },
      {
        label: 'Tensão / Acionamento',
        value: 'Pendente de confirmação (127V ou 220V no anúncio)',
        meaning: 'Confirmar voltagem ativa antes de finalizar o carrinho.',
      },
    ],
    includedItems: [
      'Lista oficial de itens inclusos pendente de varredura no anúncio ativo',
    ],
    unconfirmedItems: [
      'Tensão disponível (127V vs. 220V) e tipo de sensor (fluxostato vs. pressostato)',
      'Temperatura máxima suportada em linha de água quente',
      'Foto local verificada, faixa de preço datada, desconto, cupom, loja, avaliações, garantia e devolução',
    ],
    adAnalysisParagraphs: [
      'Até o momento não há varredura completa da descrição deste anúncio; por isso nenhum dado de preço, nota, loja ou acessório é estimado ou inventado.',
      'Assim que a checagem do anúncio ativo for concluída, os campos de compra tranquila, divergências e comparação entre as duas ofertas TBFL120 serão preenchidos com data.',
    ],
    unclearAlertPoints: [
      'Anúncio ainda sem varredura técnica completa registrada.',
      'Pressurizadoras compactas de 120 W dependem de desnível mínimo da caixa quando acionadas por fluxostato.',
      'Existem duas ofertas no catálogo para o mesmo modelo Tssaper TBFL120; verifique vendedor e voltagem em cada uma.',
    ],
    buyerSentiment: [
      {
        kind: 'atencao',
        label: 'Coleta de avaliações pendente',
        subtitle: 'Sem amostra de avaliações registrada até o momento',
        summary:
          'Nota geral, quantidade de vendas e leitura de elogios/reclamações ainda não foram coletadas para a Tssaper TBFL120. Mantemos a página fora do sitemap até completar a pesquisa.',
      },
    ],
    worthItList: [
      'Você procura reforço leve de 120 W para 1 ponto interno e quer comparar as duas ofertas do catálogo no Mercado Livre.',
    ],
    notWorthItList: [
      'Você precisa de pressão para dois chuveiros simultâneos ou de análise já auditada com nota e loja verificada.',
    ],
    receiptChecklist: [
      'Confirme a voltagem gravada na etiqueta do motor antes de ligar na tomada.',
      'Verifique se a bomba trabalha afogada logo abaixo da saída da caixa d’água.',
    ],
    closingVerdict:
      'Modelo unificado para facilitar comparação entre as duas ofertas da Tssaper TBFL120; aguarda varredura de foto, preço, loja e avaliações antes de entrar para indexação.',
    faqs: [
      {
        question: 'Por que existem dois botões para a Tssaper TBFL120?',
        answer:
          'Nossa base original catalogou dois anúncios no Mercado Livre para o mesmo modelo Tssaper TBFL120 120W 1600 L/h. Unificamos ambos em um único modelo com oferta principal e secundária para evitar contagem dupla.',
      },
      {
        question: '1.600 L/h atende dois chuveiros ao mesmo tempo?',
        answer:
          'Em geral bombas de 120 W atendem bem um chuveiro ou uma torneira por vez. Para múltiplos pontos simultâneos, avalie modelos intermediários de 320 W a 360 W.',
      },
    ],
  },
  {
    linkId: 'bomba-submersa-caneta-jst2-2-5-1-4hp-50l-32m-monofasica-jst',
    slug: 'bomba-submersa-caneta-jst2-1-4hp',
    pillar: 'agua-irrigacao',
    category: 'bombas-submersas',
    title: 'Bomba Submersa Caneta JST2 2,5" 1/4HP (50L / 32m): quando usar em poço estreito?',
    shortTitle: 'Bomba Caneta JST2 2,5" 1/4HP',
    subtitle:
      'Bomba cilíndrica de 2,5" para poços tubulares estreitos com até 32 m nominais; varredura completa de anúncio, preço, loja e avaliações ainda pendente.',
    searchIntent: 'bomba submersa caneta jst2 2.5 polegadas 1/4hp 32m poço artesiano',
    metaDescription:
      'Especificações iniciais da Bomba Submersa Caneta JST2 2,5" 1/4HP 50L 32m e lista de verificações pendentes antes da indexação.',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-18',
    publishedAtBr: '17/12/2026',
    updatedAtBr: '18/12/2026',
    heroVerdict:
      'A JST2 2,5" de 1/4 HP atende poços tubulares estreitos que precisam elevar água limpa dentro da faixa nominal de 32 metros e 50 L/min. Como a varredura do anúncio, preço, loja e avaliações ainda está pendente, recomendamos confirmar tensão, cabo incluso e vazão real por MCA diretamente na página oficial.',
    heroHighlights: [
      { label: 'Para quem é', text: 'Poços semiartesianos estreitos (diâmetro 3" ou superior).' },
      { label: 'Ponto forte', text: 'Corpo fino de 2,5 polegadas entra onde bomba vibratória trava.' },
      { label: 'Ponto crítico', text: 'Varredura de anúncio pendente; não tolera areia nem rodar a seco.' },
    ],
    quickVerdictParagraphs: [
      'Em poços tubulares estreitos com revestimento fino, bombas convencionais não descem no tubo. O formato caneta de 2,5 polegadas da JST2 de 1/4 HP existe exatamente para essa aplicação.',
      'Os números conhecidos até aqui vêm exclusivamente da identificação comercial (2,5", 1/4 HP, 50 L/min e 32 m monofásica). Dados de loja, preço, cabo submersível incluso, garantia e amostra de avaliações permanecem pendentes.',
    ],
    declaredSpecs: [
      {
        label: 'Formato / Diâmetro',
        value: 'Bomba submersa tipo caneta · 2,5 polegadas',
        meaning: 'Permite instalação em tubos de revestimento estreitos (a partir de 3").',
      },
      {
        label: 'Potência / Fase',
        value: '1/4 HP · Monofásica',
        meaning: 'Confirmar tensão exata (127V ou 220V) na seleção ativa do anúncio.',
      },
      {
        label: 'Vazão / Altura nominal',
        value: '50 L/min · até 32 m (valores nominais de catálogo)',
        meaning: 'A vazão cai à medida que sobe a altura manométrica total (MCA).',
      },
      {
        label: 'Fluido indicado',
        value: 'Água limpa sem areia grossa',
        meaning: 'Excesso de sedimentos desgasta rapidamente rotores multiestágio.',
      },
    ],
    includedItems: [
      'Itens inclusos (como metragem do cabo elétrico e caixa de comando/capacitor) pendentes de varredura no anúncio',
    ],
    unconfirmedItems: [
      'Tensão exata (127V vs. 220V) e presença de control box externo',
      'Comprimento do cabo submerso já acoplado na fábrica',
      'Foto local verificada, faixa de preço datada, desconto, cupom, loja, avaliações, garantia e devolução',
    ],
    adAnalysisParagraphs: [
      'Ainda não realizamos a leitura completa da descrição e ficha do anúncio desta oferta JST2; portanto, itens como metragem de cabo elétrico e voltagem exata não estão assumidos aqui.',
    ],
    unclearAlertPoints: [
      'Anúncio ainda sem varredura técnica completa registrada.',
      'Nunca confunda 32 m de altura máxima com profundidade recomendada se a água ainda precisar subir até uma caixa elevada.',
      'Exige corda ou cabo de aço na alça de sustentação — nunca sustente pelo fio elétrico.',
    ],
    buyerSentiment: [
      {
        kind: 'atencao',
        label: 'Pesquisa de avaliações pendente',
        subtitle: 'Sem amostra coletada até o momento',
        summary:
          'Nota geral, quantidade de vendas, loja e comentários de compradores ainda aguardam levantamento completo antes de liberar a página para indexação.',
      },
    ],
    worthItList: [
      'Seu poço tubular é estreito e exige corpo fino de 2,5" dentro da faixa até ~32 m totais de MCA.',
    ],
    notWorthItList: [
      'O poço ainda solta muita areia em suspensão ou o desnível total até a caixa ultrapassa 32 metros.',
    ],
    receiptChecklist: [
      'Confira voltagem da etiqueta e se há caixa de comando/capacitor inclusa antes de descer no poço.',
      'Amarre cabo de sustentação independente do fio elétrico e faça vedação impermeável na emenda.',
    ],
    closingVerdict:
      'Formato correto para poços estreitos de até 32 m nominais, mantendo status editorial pendente até concluir coleta de foto, preço, vendedor, garantia e avaliações.',
    faqs: [
      {
        question: 'Uma bomba de 32 m atende poço de 30 m?',
        answer:
          'Somente considerando a altura total até a caixa d’água: se a água está a 30 m e ainda sobe 5 m até a caixa, a altura manométrica supera 35 m e a vazão no topo cai quase a zero.',
      },
      {
        question: 'Posso usar a JST2 em água suja ou açude barrento?',
        answer:
          'Não. Areia e barro travam o rotor de bombas caneta. Use bomba submersível de drenagem para água com partículas.',
      },
    ],
  },
  {
    linkId: 'gerador-portatil-toyama-tg3100cxr-bivolt-3-1kw-monofasico',
    slug: 'gerador-toyama-tg3100cxr-3-1kw',
    pillar: 'cerca-energia',
    category: 'geradores-energia',
    title: 'Gerador Toyama TG3100CXR 3,1 kW Bivolt: como dimensionar para geladeira e freezer no sítio?',
    shortTitle: 'Gerador Toyama TG3100CXR 3,1 kW',
    subtitle:
      'Modelo unificado (2 ofertas no catálogo) com 3 kW nominais, 3,1 kW máximos, garantia de 6 meses e nota 4,8 preliminar (72 avaliações); falta ler comentários críticos, preço e loja.',
    searchIntent: 'gerador portátil toyama tg3100cxr bivolt 3.1 kw para sítio',
    metaDescription:
      'Análise do Gerador Portátil Toyama TG3100CXR 3,1 kW Bivolt: potência nominal de 3 kW, máxima de 3,1 kW, 6 meses de garantia e pendências da pesquisa.',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-18',
    publishedAtBr: '17/12/2026',
    updatedAtBr: '18/12/2026',
    heroVerdict:
      'O Toyama TG3100CXR entrega 3,0 kW nominais e 3,1 kW máximos em 4 tempos bivolt para segurar geladeira, freezer e iluminação básica do sítio em apagões. A coleta preliminar registrou garantia de 6 meses e nota 4,8 (72 avaliações), mas faltam críticas, preço, loja e devolução.',
    heroHighlights: [
      { label: 'Para quem é', text: 'Contingência rural para geladeira, freezer e luzes da sede.' },
      { label: 'Ponto forte', text: '3,0 kW nominais / 3,1 kW máx. com garantia de 6 meses.' },
      { label: 'Ponto crítico', text: 'Chega seco (exige óleo 4T); leitura de críticas pendente.' },
    ],
    quickVerdictParagraphs: [
      'Durante quedas prolongadas de energia após temporais no campo, geradores pequenos de 850 W costumam desarmar no pico de partida de geladeiras e freezers. Com 3,0 kW contínuos e pico de 3,1 kW, o Toyama TG3100CXR resolve o básico da sede.',
      'Este registro consolida as duas ofertas do catálogo do TG3100CXR (bivolt 3,1 kW e versão com destaque AVR) em um único modelo editorial. Embora já tenhamos confirmado potência nominal/máxima, garantia de 6 meses e nota de catálogo 4,8, faltam leitura de reclamações, loja e faixa de preço datada.',
    ],
    declaredSpecs: [
      {
        label: 'Potência nominal / máxima',
        value: '3,0 kW nominais · 3,1 kW máximos',
        meaning: '3.000 W contínuos com folga de até 3.100 W para picos rápidos de partida.',
      },
      {
        label: 'Motorização / Cárter',
        value: 'Motor 4 tempos a gasolina (óleo separado da gasolina)',
        meaning: 'Transportado sem óleo no cárter; abastecimento obrigatório antes do primeiro giro.',
      },
      {
        label: 'Tensão de saída',
        value: 'Bivolt monofásico (115V / 230V via seletor)',
        meaning: 'Permite alternar tomadas conforme a rede dos aparelhos da propriedade.',
      },
      {
        label: 'Garantia declarada',
        value: '6 meses (confirmada na coleta preliminar)',
        meaning: 'Cobertura superior aos 90 dias mínimos legais para bens duráveis.',
      },
    ],
    includedItems: [
      'Gerador portátil Toyama TG3100CXR bivolt 3,1 kW',
      'Acessórios padrão de fábrica e manual (conferir envio de funil/chaves na oferta selecionada)',
    ],
    unconfirmedItems: [
      'Leitura completa de avaliações negativas e críticas (amostra visível preliminar só trouxe nota 5)',
      'Faixa de preço arredondada datada, desconto do dia e cupom ativo',
      'Loja vendedora oficial/autorizada, reputação MercadoLíder e prazo de devolução detalhado',
      'Foto local verificada do anúncio',
    ],
    adAnalysisParagraphs: [
      'A especificação elétrica conhecida distingue claramente 3,0 kW de regime nominal contra 3,1 kW de pico máximo — um ponto honesto importante para não somar cargas contínuas acima de 3.000 W.',
      'Também está confirmada a garantia de 6 meses e a presença das duas ofertas do TG3100CXR na base fechada, permitindo comparar estoque entre a oferta principal e a secundária.',
    ],
    unclearAlertPoints: [
      'Motor 4T normalmente é enviado sem óleo lubrificante no cárter por norma de transporte.',
      'A amostra visível de avaliações exibiu apenas notas 5 em 72 avaliações (34 comentários); críticas negativas ainda precisam ser auditadas.',
      'Nunca opere o gerador em varanda fechada ou garagem fechada por risco de monóxido de carbono.',
    ],
    buyerSentiment: [
      {
        kind: 'positivo',
        label: 'Nota preliminar de catálogo',
        subtitle: 'Amostra preliminar concentrada em notas 5',
        summary:
          'Média preliminar elevada na plataforma (4,8 de 5), porém a amostra visível exibida até aqui concentrou apenas avaliações nota 5.',
      },
      {
        kind: 'critico',
        label: 'Auditoria de reclamações pendente',
        subtitle: 'Sem amostra de notas 1 a 3 estrelas lida',
        summary:
          'Comentários negativos, relatos de entrega, preço datado, cupom e reputação da loja permanecem pendentes antes da liberação para indexação.',
      },
    ],
    worthItList: [
      'Você precisa sustentar geladeira, freezer, roteador e lâmpadas em apagões rurais.',
      'Está atento a ligar cargas escalonadas e checar óleo 4T e chave seletora 115V/230V.',
    ],
    notWorthItList: [
      'Quer ligar chuveiro elétrico (4.500 W a 7.500 W), máquina de solda grande ou motor trifásico.',
      'Precisa de energia silenciosa dentro de cômodo fechado (prefira estação de bateria LFP).',
    ],
    receiptChecklist: [
      'Abasteça óleo 4T no cárter até a marca correta antes de puxar a partida retrátil pela primeira vez.',
      'Confira a chave seletora de tensão (115V / 230V) e teste em área externa aberta e ventilada.',
      'Nunca ligue o gerador direto na tomada da casa sem chave reversora instalada por eletricista.',
    ],
    closingVerdict:
      'Referência equilibrada de 3 kW nominais / 3,1 kW máx. com garantia de 6 meses e nota preliminar 4,8, mantida em status pendente até concluir amostra de críticas, loja, preço e foto.',
    faqs: [
      {
        question: 'Qual a diferença entre 3 kW nominal e 3,1 kW máximo no TG3100CXR?',
        answer:
          '3 kW (3.000 W) é a potência segura de trabalho contínuo; 3,1 kW (3.100 W) é o teto máximo para picos curtos, como partida de compressores.',
      },
      {
        question: 'O gerador Toyama TG3100CXR toca chuveiro elétrico?',
        answer:
          'Não. Chuveiros elétricos comuns consomem de 4.500 W a 7.500 W, muito acima da capacidade de 3,0 kW contínuos.',
      },
    ],
  },
  {
    linkId: 'eletrificador-cerca-eletrica-rural-fortek-ef400-2-2km',
    slug: 'eletrificador-cerca-fortek-ef400-2-2km',
    pillar: 'cerca-energia',
    category: 'cerca-eletrica',
    title: 'Eletrificador Fortek EF400 2,2 km: compensa para pequenos piquetes, hortas e chácaras?',
    shortTitle: 'Eletrificador Fortek EF400 2,2 km',
    subtitle:
      'Dados coletados mostram 0,52 J acumulados, 0,41 J liberados, divergência 2,2 km vs 40 km e incompatibilidade com placa solar; foto, preço e avaliações pendentes.',
    searchIntent: 'eletrificador cerca elétrica rural fortek ef400 2.2km vale a pena',
    metaDescription:
      'Ficha técnica verificada do Fortek EF400: 0,52 J acumulados, 0,41 J liberados, alerta de 2,2 km vs 40 km e incompatibilidade solar.',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-18',
    publishedAtBr: '17/12/2026',
    updatedAtBr: '18/12/2026',
    heroVerdict:
      'O Fortek EF400 entrega 0,52 J acumulados e 0,41 J liberados — energia típica de piquetes curtos e hortas junto à rede elétrica, não de cercas longas. O anúncio apresenta divergência entre 2,2 km e 40 km, vem sem aterramento e não serve para placa solar; preço, loja e avaliações seguem pendentes.',
    heroHighlights: [
      { label: 'Para quem é', text: 'Hortas, pomares e piquetes curtos próximos de tomada.' },
      { label: 'Ponto forte', text: 'Energia declarada transparente em Joules (0,52 J / 0,41 J).' },
      { label: 'Ponto crítico', text: 'Divergência 2,2 km vs. 40 km, sem hastes e não aceita solar.' },
    ],
    quickVerdictParagraphs: [
      'A energia medida em Joules mostra o tamanho real do equipamento: 0,52 J acumulados e 0,41 J liberados colocam o Fortek EF400 na faixa compacta para cercas curtas e limpas, bem distante de aparelhos pesados de pastagem aberta.',
      'Essa leitura física ajuda a desmascarar a maior confusão do anúncio: há divergência citando 2,2 km e 40 km no mesmo conjunto de informações, além da confirmação de que não inclui hastes de aterramento e não funciona em placa solar. Foto, preço datado, loja e amostra de comentários ainda estão pendentes.',
    ],
    declaredSpecs: [
      {
        label: 'Energia por pulso declarada',
        value: '0,52 J acumulados · 0,41 J liberados',
        meaning: 'Choque de pequeno porte para perímetros curtos e fios sem encoste de mato.',
      },
      {
        label: 'Alcance declarado',
        value: '2,2 km (título/modelo EF400) vs. 40 km (campo divergente)',
        meaning: 'Com 0,41 J liberados, trate como aparelho compacto de curta distância (~2,2 km).',
        isDivergent: true,
        note: 'Divergência relevante: 0,41 J não entrega alcance real de 40 km em pastagem.',
      },
      {
        label: 'Alimentação / Painel solar',
        value: 'Rede elétrica · Não serve para placa solar',
        meaning: 'Exige ligação na rede da sede; incompatível com kit solar direto.',
      },
      {
        label: 'Aterramento e garantia',
        value: 'Sem hastes de aterramento inclusas · Garantia e itens declarados na ficha',
        meaning: 'É necessário comprar hastes cobreadas separadamente para o choque funcionar.',
      },
    ],
    includedItems: [
      'Aparelho eletrificador Fortek EF400 e itens básicos declarados no anúncio (sem hastes de aterramento)',
    ],
    unconfirmedItems: [
      'Prazo exato de garantia em meses e prazo de devolução detalhado na oferta principal',
      'Nota geral, total de avaliações e amostra lida de comentários',
      'Faixa de preço arredondada datada, desconto do dia, cupom e reputação da loja',
      'Foto local verificada do produto',
    ],
    adAnalysisParagraphs: [
      'Os valores reais de energia (0,52 J acumulados e 0,41 J liberados) confirmam que o EF400 é um eletrificador compacto de entrada — contradizendo qualquer menção comercial a 40 km no mesmo anúncio.',
      'Também está confirmado que o kit não traz aterramento incluso e não deve ser comprado pensando em placa solar para piquete isolado.',
    ],
    unclearAlertPoints: [
      'Divergência entre 2,2 km e 40 km no material do anúncio: pela energia de 0,41 J liberados, o uso real seguro é de cerca curta.',
      'Vem sem hastes de aterramento (custo adicional obrigatório na instalação).',
      'Não serve para placa solar — exige ponto de energia elétrica.',
      'Nota de compradores, preço, cupom e loja ainda aguardam varredura.',
    ],
    buyerSentiment: [
      {
        kind: 'atencao',
        label: 'Avaliações e loja pendentes de coleta',
        subtitle: 'Sem amostra de avaliações registrada até o momento',
        summary:
          'Embora energia em Joules, divergência 2,2 km vs 40 km e ausência de aterramento/solar já estejam verificadas, nota geral e comentários reais seguem pendentes.',
      },
    ],
    worthItList: [
      'Sua cerca é curta (horta, pomar ou piquete limpo próximo à casa) e há tomada por perto.',
      'Você já considera comprar isoladores e hastes de aterramento separados.',
    ],
    notWorthItList: [
      'Você precisa de alcance longo em pasto ou quer instalar com placa solar longe da rede elétrica.',
      'Esperava um aparelho de 40 km reais por causa da divergência de texto no anúncio.',
    ],
    receiptChecklist: [
      'Confira se a etiqueta do aparelho corresponde ao EF400 e verifique a tensão antes de ligar.',
      'Instale conjunto adequado de hastes de aterramento em solo úmido e mantenha o fio livre de mato.',
    ],
    closingVerdict:
      'Aparelho compacto de 0,52 J / 0,41 J adequado apenas a perímetros curtos em rede elétrica (não solar), mantido fora do sitemap enquanto concluímos foto, loja, preço e avaliações.',
    faqs: [
      {
        question: 'O Fortek EF400 funciona com placa solar longe da casa?',
        answer:
          'Não. Conforme os dados coletados do modelo, o EF400 não serve para placa solar e exige alimentação compatível junto à rede elétrica.',
      },
      {
        question: 'Por que o anúncio cita 2,2 km e 40 km?',
        answer:
          'Há divergência entre campos do anúncio. Pela energia declarada (0,52 J acumulados / 0,41 J liberados), trata-se de um modelo compacto compatível com cercas curtas na faixa de 2,2 km.',
      },
    ],
  },
  {
    linkId: 'aparelho-choque-eletrificador-cerca-eletrica-fortek-40km',
    slug: 'eletrificador-cerca-fortek-40km',
    pillar: 'cerca-energia',
    category: 'cerca-eletrica',
    title: 'Eletrificador Fortek 40 km 127/220V: potência para pastagens e piquetes maiores?',
    shortTitle: 'Eletrificador Fortek 40 km 127/220V',
    subtitle:
      'Eletrificador rural bivolt 127/220V de 40 km nominais para pastagem; energia em Joules, foto, preço, loja e avaliações ainda pendentes de varredura.',
    searchIntent: 'eletrificador cerca elétrica rural fortek 40km 127 220v gado',
    metaDescription:
      'Ficha inicial do Eletrificador Cerca Elétrica Rural Fortek 40 km 127/220V e checklist pendente de Joules, preço, loja e avaliações.',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-18',
    publishedAtBr: '17/12/2026',
    updatedAtBr: '18/12/2026',
    heroVerdict:
      'O eletrificador Fortek 40 km (127/220V) atende propriedades ligadas à rede elétrica que precisam de maior reserva de alcance nominal para pastos médios. Como a energia exata em Joules, foto, loja, preço e avaliações ainda não foram coletados, esta página segue marcada como pendente.',
    heroHighlights: [
      { label: 'Para quem é', text: 'Piquetes de pastagem ligados à rede elétrica 127V ou 220V.' },
      { label: 'Ponto forte', text: 'Alcance nominal de 40 km e compatibilidade 127/220V.' },
      { label: 'Ponto crítico', text: 'Joules reais, foto, loja, preço e avaliações ainda pendentes.' },
    ],
    quickVerdictParagraphs: [
      'No manejo de bovinos e equinos em pasto, comprar eletrificador pela distância nominal exata da cerca costuma frustrar quando o capim encosta no fio inferior após chuvas. Modelos de 40 km nominais buscam oferecer folga contra essas perdas.',
      'Entretanto, ainda não realizamos a varredura deste anúncio para confirmar energia acumulada/liberada em Joules, tipo de seleção 127/220V, preço, vendedor ou avaliações reais.',
    ],
    declaredSpecs: [
      {
        label: 'Alcance linear declarado',
        value: '40 km nominais (condições ideais de catálogo)',
        meaning: 'Alcance real depende diretamente de aterramento e limpeza sob a cerca.',
      },
      {
        label: 'Alimentação elétrica',
        value: '127V / 220V',
        meaning: 'Confirmar se a seleção é por chave manual ou automática no manual.',
      },
      {
        label: 'Energia em Joules',
        value: 'Pendente de verificação na etiqueta/manual',
        meaning: 'Em cercas rurais, a energia liberada em Joules indica a força de pulso com mais precisão técnica do que quilômetros nominais.',
      },
    ],
    includedItems: [
      'Conteúdo detalhado da caixa pendente de varredura no anúncio ativo',
    ],
    unconfirmedItems: [
      'Energia acumulada e liberada em Joules',
      'Se a seleção 127/220V é chaveada ou bivolt automático',
      'Inclusão de para-raios, hastes ou acessórios',
      'Foto local verificada, faixa de preço datada, desconto, cupom, loja, avaliações, garantia e devolução',
    ],
    adAnalysisParagraphs: [
      'Ainda não há auditoria completa da descrição deste anúncio Fortek 40 km. Nenhum dado de Joules, preço ou nota de comprador foi estimado.',
    ],
    unclearAlertPoints: [
      'Anúncio ainda sem varredura técnica completa registrada.',
      'Energia real em Joules ainda precisa ser confirmada antes de recomendar para grandes pastagens.',
      'Exige aterramento dimensionado e protetor contra raios na rede rural.',
    ],
    buyerSentiment: [
      {
        kind: 'atencao',
        label: 'Coleta de avaliações pendente',
        subtitle: 'Sem amostra de avaliações registrada até o momento',
        summary:
          'Nota de catálogo, comentários de compradores, reputação do vendedor e preço datado aguardam coleta antes da indexação.',
      },
    ],
    worthItList: [
      'Você busca um aparelho conectado à rede 127/220V com maior reserva nominal que os modelos de entrada.',
    ],
    notWorthItList: [
      'Piquetes isolados sem rede elétrica (prefira opção solar) ou muros residenciais com sirene.',
    ],
    receiptChecklist: [
      'Confira a etiqueta de Joules e a posição correta da chave 127V/220V antes de ligar na tomada.',
      'Instale em abrigo protegido de chuva direta com conjunto de hastes de aterramento.',
    ],
    closingVerdict:
      'Alternativa rural de 40 km nominais em 127/220V que permanece fora do sitemap enquanto concluímos coleta de Joules, foto, preço, vendedor e avaliações.',
    faqs: [
      {
        question: 'Um eletrificador de 40 km machuca animais em uma cerca de 3 km?',
        answer:
          'Cercas elétricas rurais trabalham com pulsos curtos de alta tensão e baixa corrente contínua apenas para efeito de condicionamento. A folga nominal ajuda a vencer fugas de vegetação ao longo da linha.',
      },
      {
        question: 'Por que o valor em Joules ainda não está listado?',
        answer:
          'Porque a varredura técnica deste anúncio ainda está pendente e não publicamos valores não confirmados na etiqueta ou manual.',
      },
    ],
  },
];

export const ARTICLES_BY_SLUG: Record<string, PriorityArticle> = ALL_ARTICLES.reduce(
  (acc, article) => {
    acc[article.slug] = article;
    return acc;
  },
  {} as Record<string, PriorityArticle>
);

export const ARTICLES_BY_LINK_ID: Record<string, PriorityArticle> = ALL_ARTICLES.reduce(
  (acc, article) => {
    acc[article.linkId] = article;
    return acc;
  },
  {} as Record<string, PriorityArticle>
);

export function getArticleByLinkId(linkId: string): PriorityArticle | undefined {
  return ARTICLES_BY_LINK_ID[linkId];
}

export function getArticlesByPillar(pillar: PillarId): PriorityArticle[] {
  return ALL_ARTICLES.filter((article) => article.pillar === pillar);
}

export function getArticlesByCategory(category: CategoryId): PriorityArticle[] {
  return ALL_ARTICLES.filter((article) => article.category === category);
}
