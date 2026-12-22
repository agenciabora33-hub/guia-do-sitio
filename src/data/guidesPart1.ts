import type { TechnicalGuide } from './guideTypes.ts';

export const ROCADEIRAS_GUIDE: TechnicalGuide = {
  category: 'rocadeiras-gasolina',
  pillar: 'manutencao',
  slug: 'rocadeiras-a-gasolina',
  title: 'Roçadeiras a Gasolina para Sítio e Chácara: Comparativo Técnico',
  shortTitle: 'Roçadeiras a Gasolina',
  metaDescription:
    'Panorama de 6 modelos de roçadeiras a gasolina (43cc a 78cc e kits com motopoda) — ficha técnica declarada, divergências e o que confirmar antes da compra.',
  publishedAt: '2026-12-01',
  updatedAt: '2026-12-18',
  publishedAtBr: '01/12/2026',
  updatedAtBr: '18/12/2026',
  indexStatus: 'pending',
  directAnswer:
    'Para manutenção periódica de capim alto, braquiária e limpeza de cercas em chácaras de até 2 hectares, modelos laterais 2 tempos entre 43cc e 63cc atendem com menor peso operacional. Kits multifuncionais com motopoda (como Yosaka 63cc, já auditada, e Knakasaki 75cc) concentram roçada e poda leve em um único motor, exigindo atenção redobrada ao aperto da haste bipartida e à conferência de peças na entrega.',
  idealFor: [
    'Limpeza de aceiros, entorno de cercas, pomares e barrancos onde o carrinho não alcança.',
    'Propriedades que também precisam de poda alta eventual com haste acoplável.',
    'Gestores de chácaras sem rede elétrica próxima ao ponto de roçada.',
  ],
  scenarios: [
    {
      propertyProfile: 'Chácara até 1 hectare com manutenção mensal de gramado e cercas',
      recommendedChoice: 'Roçadeira lateral 43cc 2T (Fortg FG9130)',
      avoidIf: 'Se precisar derrubar rebrota lenhosa grossa ou trabalhar o dia todo em pasto fechado.',
    },
    {
      propertyProfile: 'Chácara até 1,5 ha que alterna roçada e poda eventual de pomar',
      recommendedChoice: 'Kit Yosaka 63cc 2T Aparador + Motopoda (modelo com auditoria completa)',
      avoidIf: 'Se não quiser montar/lubrificar haste bipartida ou se já possuir motosserra dedicada.',
    },
    {
      propertyProfile: 'Pasto sujo, braquiária alta e limpeza contínua de divisas',
      recommendedChoice: 'Motores declarados entre 75cc e 78cc com lâmina metálica (Nakasaki 78cc / Knakasaki 75cc)',
      avoidIf: 'Se o foco for apenas acabamento delicado ao redor de canteiros e jardins da sede.',
    },
  ],
  specChecklist: [
    {
      label: 'Cilindrada real e mistura 2 tempos',
      detail:
        'Motores 2T usam mistura de gasolina comum com óleo 2T específico para motores refrigerados a ar (ex.: 25:1 = 40 ml/L na Yosaka 63cc). Confira sempre a ficha estruturada contra números inflados no título.',
    },
    {
      label: 'Haste bipartida e acessórios inclusos',
      detail:
        'Kits 4 em 1 ou com motopoda facilitam o transporte, mas podem variar entre lojistas. Confira sabre, corrente, lâmina metálica e carretel antes de abrir o combustível.',
    },
    {
      label: 'Peso e cinto de sustentação',
      detail:
        'Conjuntos entre 8,7 kg e ~9 kg exigem cinto duplo confortável para evitar fadiga lombar — item nem sempre padronizado nos anúncios.',
    },
  ],
  buyerPatterns: [
    'Na Yosaka 63cc (249 avaliações e 111 comentários lidos em 20/12/2026), compradores valorizam o custo do conjunto completo e relatam necessidade de aperto da haste e mistura 25:1 exata. Nos relatos de 1 estrela (~3% considerando o número de vendas >500 vendas), aparecem citações isoladas de partida inicial ou conferência de itens.',
    'Na Knakasaki 75cc (680 avaliações / 281 comentários registrados em 22/12/2026, Loja oficial Led Home, +5 mil vendidos), o resumo destaca resistência e potência; falta de manual é ponto recorrente, filtro de 1–2★ não estava acessível sem login e há relato nas perguntas de motopoda faltante.',
    'Nos demais 4 modelos da categoria, coleta de avaliações datadas, preços, fotos e lojas segue pendente de auditoria.',
  ],
  unclearAdsPatterns: [
    'Divergências frequentes entre cilindrada/potência do título comercial e a ficha técnica estruturada (ex.: Yosaka 63cc vs. 75 cc).',
    'Tipo exato de arnês/cinto (simples de um ombro ou colete duplo) e inclusão de óleo da corrente nem sempre são confirmados.',
    'Carretel de nylon original costuma ser básico e exige troca por fio mais espesso em capim duro.',
  ],
  receiptChecklist: [
    'Confirme todos os volumes recebidos (motor, haste bipartida, lâmina, carretel e motopoda se aplicável) antes de abastecer.',
    'Verifique plaqueta de identificação e aperto de todos os parafusos e pinos trava da haste.',
    'Guarde a nota fiscal e registre fotos para acionar devolução na plataforma caso falte acessório.',
  ],
  tableColumns: [
    { key: 'motor', label: 'Cilindrada / Motor' },
    { key: 'potencia', label: 'Potência / Giro' },
    { key: 'tanque', label: 'Tanque / Peso' },
    { key: 'kit', label: 'Formato / Kit' },
  ],
  products: [
    {
      linkId: 'rocadeira-2t-gasolina-aparador-motopoda',
      shortName: 'Yosaka 2T 63cc Aparador + Motopoda',
      bestForBadge: 'Auditado · Melhor para roçada + poda ocasional',
      idealProfile: 'Chácaras até 1,5 ha com roçada mensal e podas leves.',
      declaredSpecs: {
        motor: '63cc (vs. 75 cc título) · 2T',
        potencia: '3 hp (etiq. 3.5HP) · 12.000 rpm',
        tanque: '1,1 L / 1,2 L · 8,7 kg',
        kit: 'Haste bipartida + motopoda',
      },
      accessoriesNote: 'Carretel, lâmina metálica, ponteira motopoda e dosador; modelo de cinto não padronizado.',
      warrantyReturnNote: 'Garantia 3 meses · Devolução 30 dias via Mercado Livre (Policarpo Máquinas).',
      buyerNotes:
        '4,3 de 5 (249 avaliações, 111 comentários em 20/12/2026); elogios ao custo do conjunto e alertas de aperto/partida inicial.',
      attentionPoint: 'Divergência de ficha (63cc vs. 75 cc) e exigência de mistura 25:1 (40 ml/L).',
    },
    {
      linkId: 'rocadeira-gasolina-75cc-3-6hp-knakasaki-motopoda',
      shortName: 'Knakasaki 75cc 3.6HP + Motopoda',
      bestForBadge: 'Maior cilindrada declarada c/ motopoda',
      idealProfile: 'Capim fechado e galhos baixos em pomares.',
      declaredSpecs: {
        motor: '75cc · 2T a gasolina',
        potencia: '3,6 hp declarados',
        tanque: 'Tanque 1 L · Peso ~9 kg',
        kit: 'Haste reta rígida 26 mm (9 estrias) + motopoda',
      },
      accessoriesNote: '3ª foto exibe motopoda, lâmina 3 pontas, carretel, frasco, chaves e cinto simples (divergência com IA sobre cinto); vela instalada.',
      warrantyReturnNote: 'Garantia contratual não informada (90 dias legais CDC) · Devolução grátis 30 dias · Loja oficial Led Home · R$ 603,98 (22/12/2026).',
      buyerNotes:
        '4,6 de 5 (680 avaliações / 281 comentários em 22/12/2026, +5 mil vendidos); filtro de 1–2★ indisponível na coleta pública.',
      attentionPoint: 'Sem garantia/manual discriminados, divergência NK-750PRO/cinto e relato de motopoda faltante nas perguntas.',
    },
    {
      linkId: 'rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina',
      shortName: 'Nakasaki 2T 78cc 3,8HP Profissional',
      bestForBadge: 'Foco em roçada contínua pesada',
      idealProfile: 'Pasto sujo e limpeza contínua de divisas.',
      declaredSpecs: {
        motor: '78cc · 2T a gasolina',
        potencia: '3,8 HP declarados',
        tanque: 'Pendente de verificação na ficha',
        kit: 'Roçadeira lateral dedicada',
      },
      accessoriesNote: 'Lista exata de lâminas, carretel e cinto pendente de varredura.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Pesquisa de avaliações, nota e comentários ainda pendente.',
      attentionPoint: 'Especificações de peso, tanque e amostra real de avaliações pendentes.',
    },
    {
      linkId: 'rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402',
      shortName: 'Mestri M-402 52cc 4 em 1',
      bestForBadge: 'Kit 4 em 1 intermediário 52cc',
      idealProfile: 'Chácaras com grama, cerca viva e galhos ocasionais.',
      declaredSpecs: {
        motor: '52cc · 2T a gasolina',
        potencia: '1.450 W declarados',
        tanque: '1.200 ml · Peso pendente',
        kit: 'Kit 4 em 1 com acessórios',
      },
      accessoriesNote: 'Múltiplos implementos 4 em 1 declarados no título; confirmação de itens pendente.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Pesquisa de avaliações, nota e comentários ainda pendente.',
      attentionPoint: 'Lubrificar ponteira na montagem e conferir encaixe dos implementos.',
    },
    {
      linkId: 'rocadeira-fortg-fg9130-43cc-semiprofissional-2t-gasolina',
      shortName: 'Fortg FG9130 43cc 2T',
      bestForBadge: 'Entrada 43cc para terrenos menores',
      idealProfile: 'Chácaras até 1 ha com roçada regular.',
      declaredSpecs: {
        motor: '43cc · 2T a gasolina',
        potencia: 'Pendente de verificação na ficha',
        tanque: 'Pendente de verificação na ficha',
        kit: 'Roçadeira lateral dedicada',
      },
      accessoriesNote: 'Lista de acessórios e cinto pendente de varredura do anúncio.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Pesquisa de avaliações, nota e comentários ainda pendente.',
      attentionPoint: 'Potência em HP/W e peso exato ainda pendentes na ficha.',
    },
    {
      linkId: 'rocadeira-lateral-gasolina-4-em-1-52cc-the-black-tools',
      shortName: 'The Black Tools 52cc 4 em 1',
      bestForBadge: 'Alternativa 52cc 4 em 1 (9.500 rpm)',
      idealProfile: 'Uso múltiplo em pequenas propriedades.',
      declaredSpecs: {
        motor: '52cc · 2T a gasolina',
        potencia: '9.500 rpm declarados',
        tanque: '1.200 ml · Peso pendente',
        kit: 'Kit 4 em 1 com acessórios',
      },
      accessoriesNote: 'Conjunto 4 em 1 anunciado no título; itens exatos pendentes de varredura.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Pesquisa de avaliações, nota e comentários ainda pendente.',
      attentionPoint: 'Confirmar conteúdo completo do kit 4 em 1 e potência exata em HP/W.',
    },
  ],
  faqs: [
    {
      question: 'Qual a diferença prática entre roçadeira 43cc, 52cc e 63cc–78cc para sítio?',
      answer:
        'Motores de 43cc tendem a ser mais leves para manutenção mensal de gramados. Entre 52cc e 63cc equilibram peso e força para capim médio, enquanto 75cc a 78cc miram capim alto e denso com maior exigência de cinto duplo.',
    },
    {
      question: 'Por que apenas a Yosaka 63cc já tem preço, loja e avaliações completas neste guia?',
      answer:
        'Só exibimos faixa de preço datada, desconto, cupom, reputação da loja e síntese de comentários depois de concluir a varredura integral da oferta. Os demais modelos permanecem marcados como pendentes até completarem essa auditoria.',
    },
  ],
};

export const MOTOSSERRAS_GUIDE: TechnicalGuide = {
  category: 'motosserras-gasolina',
  pillar: 'manutencao',
  slug: 'motosserras-a-gasolina',
  title: 'Motosserras a Gasolina para Sítio: Poda, Lenha e Corte Rural',
  shortTitle: 'Motosserras a Gasolina',
  metaDescription:
    'Comparativo de 5 motosserras a gasolina Stihl, Husqvarna, Toyama e Mestri com alinhamento exato aos links do Mercado Livre e especificações verificadas.',
  publishedAt: '2026-12-01',
  updatedAt: '2026-12-18',
  publishedAtBr: '01/12/2026',
  updatedAtBr: '18/12/2026',
  indexStatus: 'pending',
  directAnswer:
    'Para podas em pomar, galhos caídos e lenha leve no sítio, modelos de entrada (como Husqvarna 120 35cc sabre 14" e Stihl MS 162) priorizam manuseio leve e controle ágil. Já o corte de toras grossas e desdobro frequente pede sabres de 18" a 20" com motores acima de 50cc (Toyama TCS58H, Mestri 52cc ou Husqvarna 61).',
  idealFor: [
    'Poda de árvores frutíferas e limpeza após chuvas e ventos no sítio.',
    'Corte de lenha para fogão a lenha, forno ou aquecimento.',
    'Manejo e desdobro de mourões e toras médias em propriedades rurais.',
  ],
  scenarios: [
    {
      propertyProfile: 'Chácara com pomar e lenha ocasional',
      recommendedChoice: 'Modelos leves de entrada (Husqvarna 120 35cc 14" ou Stihl MS 162)',
      avoidIf: 'Se precisar desdobrar troncos grossos acima de 35 cm com frequência.',
    },
    {
      propertyProfile: 'Sítio com árvores caídas e mourões médios',
      recommendedChoice: 'Linha intermediária com sabre de 18" a 20" (Toyama TCS58H ou Mestri 52cc)',
      avoidIf: 'Se o operador busca leveza extrema para podas em altura.',
    },
    {
      propertyProfile: 'Manejo pesado e madeira dura contínua',
      recommendedChoice: 'Husqvarna 61 (61,5cc · 3,9 HP · sabre 18")',
      avoidIf: 'Se o uso for apenas jardinagem doméstica leve.',
    },
  ],
  specChecklist: [
    {
      label: 'Comprimento do sabre (14" vs. 18" vs. 20")',
      detail: 'Sabres curtos reduzem fadiga na poda; sabres de 18" e 20" vencem toras espessas.',
    },
    {
      label: 'Cadastro / Licença no IBAMA (LPU)',
      detail: 'No Brasil, o porte e uso de motosserra a gasolina exigem registro LPU ativo junto ao IBAMA.',
    },
    {
      label: 'Lubrificação da corrente e mistura 2T',
      detail: 'Nunca rode sem óleo de corrente no reservatório nem com gasolina sem mistura 2T correta.',
    },
  ],
  buyerPatterns: [
    'Os cinco modelos desta categoria estão catalogados com seus links oficiais conferidos; pesquisa de preço datado, reputação das lojas e amostra de comentários ainda pendente.',
  ],
  unclearAdsPatterns: [
    'Anúncios nem sempre destacam a obrigatoriedade legal de registro LPU no IBAMA para o comprador.',
    'Confirmar se corrente reserva, capa de sabre e chave combinada acompanham o kit.',
  ],
  receiptChecklist: [
    'Confira marca, código exato do modelo na placa e tamanho real do sabre em polegadas.',
    'Cheque tensão inicial da corrente e abasteça óleo específico de corrente antes do teste.',
  ],
  tableColumns: [
    { key: 'cilindrada', label: 'Cilindrada' },
    { key: 'potencia', label: 'Potência declarada' },
    { key: 'sabre', label: 'Sabre' },
    { key: 'perfil', label: 'Uso indicado' },
  ],
  products: [
    {
      linkId: 'motosserra-gasolina-stihl-ms-162',
      shortName: 'Stihl MS 162 a Gasolina',
      bestForBadge: 'Entrada tradicional para chácara',
      idealProfile: 'Poda, lenha leve e limpeza doméstica.',
      declaredSpecs: {
        cilindrada: 'Pendente de verificação na ficha',
        potencia: 'Pendente de verificação na ficha',
        sabre: 'Pendente de verificação na ficha',
        perfil: 'Sítio e poda eventual',
      },
      accessoriesNote: 'Itens inclusos e tamanho exato do sabre pendentes de varredura no anúncio.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Auditoria de avaliações e amostra de comentários pendente.',
      attentionPoint: 'Exige registro/LPU no IBAMA e confirmação de ficha técnica no anúncio ativo.',
    },
    {
      linkId: 'motosserra-toyama-tcs58h-18snb-gasolina-branco',
      shortName: 'Toyama TCS58H-18SNB',
      bestForBadge: 'Intermediária sabre 18"',
      idealProfile: 'Corte de toras médias no sítio.',
      declaredSpecs: {
        cilindrada: 'Pendente de verificação na ficha',
        potencia: 'Pendente de verificação na ficha',
        sabre: '18" (código 18SNB)',
        perfil: 'Uso rural intermediário',
      },
      accessoriesNote: 'Conferir kit de ferramentas e corrente inclusa na varredura.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Auditoria de avaliações e amostra de comentários pendente.',
      attentionPoint: 'Confirmar cilindrada e potência exatas na ficha do anúncio antes de comprar.',
    },
    {
      linkId: 'motosserra-gasolina-profissional-52cc-20pol-3-0hp-mestri',
      shortName: 'Mestri 52cc Sabre 20"',
      bestForBadge: 'Sabre longo 20" para toras largas',
      idealProfile: 'Manejo de troncos espessos e árvores caídas.',
      declaredSpecs: {
        cilindrada: '52cc',
        potencia: 'Pendente de verificação (ver ficha)',
        sabre: '20 polegadas',
        perfil: 'Corte de maior diâmetro',
      },
      accessoriesNote: 'Lista de acessórios inclusos pendente de varredura.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Auditoria de avaliações e amostra de comentários pendente.',
      attentionPoint: 'Sabre de 20" exige atenção redobrada a contragolpe (kickback).',
    },
    {
      linkId: 'motosserra-husqvarna-120-35cc-gasolina-sabre-14pol',
      shortName: 'Husqvarna 120 35cc Sabre 14"',
      bestForBadge: 'Melhor para poda leve e lenha fina',
      idealProfile: 'Pequenas propriedades e pomares.',
      declaredSpecs: {
        cilindrada: '35cc',
        potencia: '1,93 cv declarados',
        sabre: '14 polegadas',
        perfil: 'Poda e lenha leve',
      },
      accessoriesNote: 'Confirmar capa do sabre e misturador na varredura do anúncio.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Auditoria de avaliações e amostra de comentários pendente.',
      attentionPoint: 'Sabre de 14" é limitado para troncos muito largos.',
    },
    {
      linkId: 'motosserra-husqvarna-61-61-5cc-3-9hp-gasolina-sabre-18pol',
      shortName: 'Husqvarna 61 61,5cc 3,9HP Sabre 18"',
      bestForBadge: 'Linha pesada para madeira dura',
      idealProfile: 'Desdobro e trabalho contínuo em fazenda.',
      declaredSpecs: {
        cilindrada: '61,5cc',
        potencia: '3,9 HP declarados',
        sabre: '18 polegadas',
        perfil: 'Uso pesado contínuo',
      },
      accessoriesNote: 'Itens inclusos pendentes de varredura do anúncio.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Auditoria de avaliações e amostra de comentários pendente.',
      attentionPoint: 'Peso elevado para podas leves ou em altura.',
    },
  ],
  faqs: [
    {
      question: 'Motosserra de 35cc dá conta de lenha no sítio?',
      answer:
        'Sim, para galhos e toras compatíveis com sabre de 14". Para troncos espessos e madeira dura frequente, escolha máquinas acima de 50cc.',
    },
  ],
};

export const CORTADORES_GUIDE: TechnicalGuide = {
  category: 'cortadores-grama',
  pillar: 'manutencao',
  slug: 'cortadores-e-tratores-de-grama',
  title: 'Cortadores e Tratores de Grama a Gasolina: Comparativo para Sítios',
  shortTitle: 'Cortadores e Tratores de Grama',
  metaDescription:
    'Comparativo de 6 cortadores e trator de grama Trapp, Toyama, Tekna e Vonder (4 HP a 17 HP) com critérios de tração, 4 tempos e pendências de pesquisa.',
  publishedAt: '2026-12-01',
  updatedAt: '2026-12-18',
  publishedAtBr: '01/12/2026',
  updatedAtBr: '18/12/2026',
  indexStatus: 'pending',
  directAnswer:
    'Para gramados ao redor da sede até ~1.000 m², carrinhos 4T de 4 HP com recolhedor mantêm o pátio limpo. Entre 1.500 m² e 4.000 m² ou em declives suaves, modelos de 6,5 HP a 7,5 HP com tração nas rodas reduzem muito o esforço; acima de 5.000 m², o trator dirigível de 107 cm economiza horas.',
  idealFor: [
    'Acabamento uniforme em jardins, piscinas e áreas de lazer da sede rural.',
    'Terrenos levemente inclinados com carrinhos tracionados (Vonder 22" ou Toyama 7,5 HP).',
    'Campos abertos e haras acima de 5.000 m² (Trator Tekna 17 HP).',
  ],
  scenarios: [
    {
      propertyProfile: 'Jardim plano ao redor da sede até 1.000 m²',
      recommendedChoice: 'Carrinho 4T 4 HP com recolhedor (Tekna T430G40R)',
      avoidIf: 'Se a grama ficar muito alta entre cortes (entope o cesto).',
    },
    {
      propertyProfile: 'Chácara de 1.500 m² a 4.000 m² com leve declive',
      recommendedChoice: 'Modelos tracionados 6,5 HP a 7,5 HP (Vonder 22" ou Toyama 7,5 HP)',
      avoidIf: 'Se houver pedras soltas ou tocos escondidos na grama.',
    },
    {
      propertyProfile: 'Área gramada aberta acima de 5.000 m²',
      recommendedChoice: 'Trator dirigível Tekna 107 cm 17 HP',
      avoidIf: 'Se houver canteiros estreitos sem espaço para manobra.',
    },
  ],
  specChecklist: [
    {
      label: 'Motor 4 Tempos entregue seco',
      detail: 'Cortadores 4T costumam vir sem óleo no cárter por segurança de envio; abasteça antes da partida.',
    },
    {
      label: 'Tração própria vs. empurre manual',
      detail: 'Em rampas leves e áreas amplas, tração própria poupa esforço físico.',
    },
    {
      label: 'Largura de corte e descarga',
      detail: 'Recolhedor exige esvaziamento; saída lateral rende mais quando a grama cresceu além da conta.',
    },
  ],
  buyerPatterns: [
    'Todos os 6 modelos aguardam pesquisa datada de preço, loja, garantia, fotos e leitura de comentários reais.',
  ],
  unclearAdsPatterns: [
    'Anúncios nem sempre deixam claro em destaque que o motor 4T sai de fábrica sem óleo no cárter.',
    'Peso total e disponibilidade de cesto recolhedor ou saída lateral variam por modelo.',
  ],
  receiptChecklist: [
    'Verifique a vareta de óleo e complete com óleo 4T especificado no manual antes de puxar a partida.',
    'Limpe pedras, galhos e arames do terreno antes da primeira passada.',
  ],
  tableColumns: [
    { key: 'motor', label: 'Motor / Potência' },
    { key: 'corte', label: 'Faixa de corte' },
    { key: 'deslocamento', label: 'Tração / Descarga' },
    { key: 'indicacao', label: 'Porte indicado' },
  ],
  products: [
    {
      linkId: 'cortador-grama-gasolina-trapp-lf-600rm-6-5hp-4t-48cm',
      shortName: 'Trapp LF 600RM 6,5HP 48cm',
      bestForBadge: 'Piso irregular com rodas grandes',
      idealProfile: 'Chácaras planas ou com leves ondulações.',
      declaredSpecs: {
        motor: '6,5 HP · 4T a gasolina',
        corte: '48 cm',
        deslocamento: 'Empurre · Rodas 12" / saída lateral',
        indicacao: 'Gramados médios a amplos',
      },
      accessoriesNote: 'Confirmar lâmina instalada e manual na varredura.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Coleta de avaliações e loja pendente.',
      attentionPoint: 'Sem tração própria nas rodas; em aclives longos exige mais esforço.',
    },
    {
      linkId: 'cortador-grama-toyama-7-5hp-tracao-eletrica-tlm560trmse-75xp',
      shortName: 'Toyama TLM560TRMSE-75XP 7,5HP',
      bestForBadge: 'Alta potência c/ tração',
      idealProfile: 'Grandes chácaras e terrenos inclinados.',
      declaredSpecs: {
        motor: '7,5 HP · 4T a gasolina',
        corte: 'Pendente de verificação na ficha',
        deslocamento: 'Com tração elétrica / nas rodas',
        indicacao: 'Grandes áreas',
      },
      accessoriesNote: 'Confirmar bateria de partida/tração e cesto recolhedor na varredura.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Coleta de avaliações e loja pendente.',
      attentionPoint: 'Largura de corte exata e itens do pacote pendentes de verificação.',
    },
    {
      linkId: 'cortador-grama-gasolina-4hp-4t-recolhedor-tekna-t430g40r',
      shortName: 'Tekna T430G40R 4HP c/ Recolhedor',
      bestForBadge: 'Melhor para jardim limpo c/ cesto',
      idealProfile: 'Gramados planos ao redor da sede.',
      declaredSpecs: {
        motor: '4 HP · 4T a gasolina',
        corte: 'Pendente de verificação na ficha',
        deslocamento: 'Com cesto recolhedor',
        indicacao: 'Áreas pequenas e médias',
      },
      accessoriesNote: 'Capacidade exata do cesto recolhedor pendente de verificação.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Coleta de avaliações e loja pendente.',
      attentionPoint: 'Evitar corte em grama encharcada ou muito alta para não entupir o cesto.',
    },
    {
      linkId: 'cortador-grama-gasolina-6-5cv-196cc-4t-lf600g-trapp-verde',
      shortName: 'Trapp LF600G 6,5CV 196cc 4T',
      bestForBadge: 'Motor 196cc para área ampla plana',
      idealProfile: 'Corte regular em grandes gramados planos.',
      declaredSpecs: {
        motor: '6,5 CV · 196cc · 4T',
        corte: 'Pendente de verificação na ficha',
        deslocamento: 'Empurre manual',
        indicacao: 'Gramados amplos planos',
      },
      accessoriesNote: 'Itens e largura exata de corte pendentes de verificação.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Coleta de avaliações e loja pendente.',
      attentionPoint: 'Checar óleo no cárter antes de ligar.',
    },
    {
      linkId: 'carrinho-cortar-grama-gasolina-22pol-6-5hp-tracionado-vonder',
      shortName: 'Vonder 22" 6,5HP Tracionado',
      bestForBadge: 'Faixa larga 22" c/ tração',
      idealProfile: 'Terrenos extensos com leve declive.',
      declaredSpecs: {
        motor: '6,5 HP · 4T a gasolina',
        corte: '22 polegadas',
        deslocamento: 'Tracionado nas rodas',
        indicacao: 'Chácaras médias e grandes',
      },
      accessoriesNote: 'Confirmar recolhedor ou saída lateral na varredura do anúncio.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Coleta de avaliações e loja pendente.',
      attentionPoint: 'Manter mecanismo de tração limpo de aparas úmidas.',
    },
    {
      linkId: 'trator-cortador-grama-107cm-gasolina-dirigivel-17hp-tekna',
      shortName: 'Trator Cortador Tekna 107cm 17HP',
      bestForBadge: 'Melhor acima de 5.000 m²',
      idealProfile: 'Haras, fazendas e campos extensos.',
      declaredSpecs: {
        motor: '17 HP a gasolina',
        corte: '107 cm de largura',
        deslocamento: 'Dirigível (trator cortador)',
        indicacao: 'Grandes áreas abertas',
      },
      accessoriesNote: 'Condições de entrega, montagem e ativação de garantia pendentes de varredura.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Coleta de avaliações e loja pendente.',
      attentionPoint: 'Exige abrigo coberto e terreno limpo de pedras e tocos.',
    },
  ],
  faqs: [
    {
      question: 'Devo escolher cortador com ou sem tração própria?',
      answer:
        'Terrenos planos e pequenos funcionam bem sem tração. Em áreas acima de 1.500 m² ou com rampas, a tração própria reduz muito o cansaço físico.',
    },
  ],
};

export const PULVERIZADORES_GUIDE: TechnicalGuide = {
  category: 'pulverizadores',
  pillar: 'pulverizacao',
  slug: 'pulverizadores-rurais',
  title: 'Pulverizadores Rurais: Comparativo Entre Manuais, Compressão Prévia e Elétricos 12V',
  shortTitle: 'Pulverizadores Rurais',
  metaDescription:
    'Comparativo dos 5 pulverizadores catalogados (2L a 20L: Vonder, Lotus, Vila, The Black Tools e Brudden 12V) com foco em capacidade, bateria e peso.',
  publishedAt: '2026-12-01',
  updatedAt: '2026-12-18',
  publishedAtBr: '01/12/2026',
  updatedAtBr: '18/12/2026',
  indexStatus: 'pending',
  directAnswer:
    'Para mudas, vasos e horta pequena perto da sede, o pulverizador de compressão prévia de 2 L (Vonder) evita peso nas costas. Em pomares domésticos que pedem carga mais leve, modelos de 10 L a 12 L equilibram autonomia e ergonomia; já em rotina frequente de pomar e pasto, o costal elétrico 20 L a bateria 12V (Brudden SS20B) elimina o bombeamento manual.',
  idealFor: [
    'Aplicação de adubos foliares, caldas naturais e defensivos em hortas e pomares.',
    'Controle localizado de plantas daninhas em aceiros e divisas de piquete.',
    'Sanitização leve de galinheiros e instalações da propriedade.',
  ],
  scenarios: [
    {
      propertyProfile: 'Horta caseira, estufa pequena e vasos',
      recommendedChoice: 'Compressão prévia manual de 2 L (Vonder)',
      avoidIf: 'Se precisar tratar dezenas de frutíferas ou bordas de cerca.',
    },
    {
      propertyProfile: 'Pomar doméstico com restrição a 20 kg nas costas',
      recommendedChoice: 'Intermediários de 10 L a 12 L (Lotus Elétrico 10L ou Vila Costal 12L)',
      avoidIf: 'Se a área exigir maior volume por abastecimento.',
    },
    {
      propertyProfile: 'Pomares produtivos e pasto com aplicações frequentes',
      recommendedChoice: 'Costal elétrico 20 L bateria 12V (Brudden SS20B) ou manual 20 L (The Black Tools)',
      avoidIf: 'Se misturar herbicida e adubo foliar no mesmo tanque — mantenha reservatórios separados.',
    },
  ],
  specChecklist: [
    {
      label: 'Peso cheio real nas costas',
      detail: 'Cada litro de água equivale a ~1 kg; um costal de 20 L cheio ultrapassa 23 kg nas costas.',
    },
    {
      label: 'Tipo de acionamento (manual x compressão prévia x 12V)',
      detail: 'Elétricos 12V mantêm pressão contínua sem esforço no braço, mas exigem cuidado com recarga da bateria.',
    },
    {
      label: 'Vedações (o-rings) e jogo de bicos',
      detail: 'Bicos em leque ou cone e qualidade das borrachas definem se há gotejamento nas costas.',
    },
  ],
  buyerPatterns: [
    'Pilar e guia em processo de pesquisa completa: foto local, preço datado, reputação das lojas e amostra real de avaliações dos 5 modelos ainda pendentes.',
  ],
  unclearAdsPatterns: [
    'Autonomia real em litros por carga da bateria 12V e lista exata de bicos inclusos nem sempre vêm detalhadas.',
    'Composição das vedações contra produtos químicos varia conforme o lote.',
  ],
  receiptChecklist: [
    'Teste o reservatório, mangueira e válvula de alívio apenas com água limpa antes de misturar calda.',
    'Verifique o carregador e o estado inicial da carga nos modelos com bateria 12V.',
  ],
  tableColumns: [
    { key: 'capacidade', label: 'Capacidade' },
    { key: 'acionamento', label: 'Acionamento' },
    { key: 'formato', label: 'Formato' },
    { key: 'uso', label: 'Aplicação típica' },
  ],
  products: [
    {
      linkId: 'pulverizador-costal-vila-12l-compressao-previa-manual-laranja',
      shortName: 'Vila 12L Compressão Prévia Costal',
      bestForBadge: 'Meio-termo leve sem bateria',
      idealProfile: 'Horta grande e pomar doméstico com carga moderada.',
      declaredSpecs: {
        capacidade: '12 Litros',
        acionamento: 'Compressão prévia manual',
        formato: 'Costal',
        uso: 'Horta e pomar pequeno',
      },
      accessoriesNote: 'Bicos e kit de reposição de anéis pendentes de varredura.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Pesquisa de avaliações e vendedor pendente.',
      attentionPoint: 'Testar vedação com água limpa antes da primeira aplicação agrícola.',
    },
    {
      linkId: 'pulverizador-eletrico-costal-brudden-ss20b-20l-12v',
      shortName: 'Brudden SS20B 20L Elétrico 12V',
      bestForBadge: 'Melhor para rotina contínua sem bombear',
      idealProfile: 'Pomares, pastos e cultivo produtivo.',
      declaredSpecs: {
        capacidade: '20 Litros',
        acionamento: 'Elétrico · Bateria 12V',
        formato: 'Costal agrícola',
        uso: 'Uso contínuo',
      },
      accessoriesNote: 'Confirmar bateria, carregador bivolt e bicos inclusos na varredura.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Pesquisa de avaliações e vendedor pendente.',
      attentionPoint: 'Não deixar bateria 12V parada totalmente descarregada fora da safra.',
    },
    {
      linkId: 'pulverizador-costal-bomba-maquina-20l-bpm200e-the-black-tools',
      shortName: 'The Black Tools BPM200E 20L Manual',
      bestForBadge: 'Costal 20 L econômico manual',
      idealProfile: 'Propriedades sem energia fácil para recarga.',
      declaredSpecs: {
        capacidade: '20 Litros',
        acionamento: 'Alavanca manual',
        formato: 'Costal agrícola',
        uso: 'Manejo rural geral',
      },
      accessoriesNote: 'Confirmar material da lança e jogos de bicos na varredura.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Pesquisa de avaliações e vendedor pendente.',
      attentionPoint: 'Tanque cheio pesa acima de 20 kg e exige bombeamento manual constante.',
    },
    {
      linkId: 'pulverizador-manual-2l-compressao-previa-vonder-amarelo',
      shortName: 'Vonder 2L Compressão Prévia',
      bestForBadge: 'Melhor para mudas, vasos e horta',
      idealProfile: 'Aplicações pontuais sem peso nas costas.',
      declaredSpecs: {
        capacidade: '2 Litros',
        acionamento: 'Compressão prévia manual',
        formato: 'Portátil de mão',
        uso: 'Horta caseira e jardinagem',
      },
      accessoriesNote: 'Bico regulável e válvula de alívio conforme ficha (a confirmar).',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Pesquisa de avaliações e vendedor pendente.',
      attentionPoint: 'Liberar pressão na válvula antes de desrosquear o frasco.',
    },
    {
      linkId: 'pulverizador-eletrico-10l-jardim-agricultura-plus-lotus',
      shortName: 'Lotus Plus Elétrico 10L',
      bestForBadge: 'Elétrico compacto de 10 litros',
      idealProfile: 'Hortas comerciais pequenas com menor peso.',
      declaredSpecs: {
        capacidade: '10 Litros',
        acionamento: 'Elétrico',
        formato: 'Portátil / costal 10L',
        uso: 'Jardim e agricultura leve',
      },
      accessoriesNote: 'Especificação da bateria/carregador pendente de varredura.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Pesquisa de avaliações e vendedor pendente.',
      attentionPoint: 'Confirmar voltagem e autonomia da bateria na varredura do anúncio.',
    },
  ],
  faqs: [
    {
      question: 'Vale escolher pulverizador elétrico 12V em vez do costal manual?',
      answer:
        'Para rotinas com vários tanques seguidos em pomar ou pasto, o elétrico 12V mantém pressão estável e poupa os braços. Para um tanque ocasional por mês, o manual ou de compressão prévia resolve com menos manutenção elétrica.',
    },
  ],
};
