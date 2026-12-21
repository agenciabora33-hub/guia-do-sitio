import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { ProductPhotoFrame } from '../components/ProductPhotoFrame';
import { getUniqueProductByOfferId } from '../data/catalog';

interface ComparativeEquipmentPageProps {
  onNavigate: (path: string) => void;
}

const COMPARATIVE_TABLE_ROWS: Array<{
  category: string;
  model: string;
  articlePath?: string;
  offerId?: string;
  spec: string;
  application: string;
  property: string;
}> = [
  {
    category: 'Roçadeira a Gasolina',
    model: 'Nakasaki 2T 78cc 3,8HP Profissional',
    articlePath: '/manutencao/rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina/',
    offerId: 'rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina',
    spec: 'Motor 2T 78cc (3,8 HP declarados) · R$ 567,30',
    application: 'Derrubada de mato alto, capoeira densa e limpeza de bordas',
    property: 'Sítios e pastagens com roçada pesada frequente',
  },
  {
    category: 'Roçadeira a Gasolina',
    model: 'Mestri M-402 52cc Lateral 4 em 1',
    articlePath: '/manutencao/rocadeira-gasolina-52cc-4-em-1-mestri-m-402/',
    offerId: 'rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402',
    spec: '52cc, 1.450 W declarados, tanque 1.200 ml · R$ 515,04',
    application: 'Roçada lateral, acabamento de bordas e tarefas mistas',
    property: 'Chácaras e sítios pequenos buscando versatilidade de entrada',
  },
  {
    category: 'Roçadeira a Gasolina',
    model: 'Fortg FG9130 43cc Semi-Profissional',
    articlePath: '/manutencao/rocadeira-fortg-fg9130-43cc-semi-profissional-2t/',
    offerId: 'rocadeira-fortg-fg9130-43cc-semiprofissional-2t-gasolina',
    spec: '43cc 2T, linha semi-profissional · R$ 1.100,09',
    application: 'Rotinas contínuas de manutenção em sítio e chácara',
    property: 'Quem prioriza marca reconhecida e previsibilidade de catálogo',
  },
  {
    category: 'Roçadeira a Gasolina',
    model: 'The Black Tools 52cc Lateral 4 em 1',
    articlePath: '/manutencao/rocadeira-lateral-4-em-1-52cc-the-black-tools/',
    offerId: 'rocadeira-lateral-gasolina-4-em-1-52cc-the-black-tools',
    spec: '52cc, 9.500 RPM declarados, tanque 1.200 ml · R$ 581,90',
    application: 'Roçada lateral, acabamento e tarefas multifuncionais',
    property: 'Chácaras e sítios buscando kit 4 em 1 na faixa intermediária de entrada',
  },
  {
    category: 'Roçadeira a Gasolina',
    model: 'Knakasaki 75cc 3,6 HP Motopoda',
    articlePath: '/artigos/rocadeira-knakasaki-75cc-motopoda/',
    offerId: 'rocadeira-gasolina-75cc-3-6hp-knakasaki-motopoda',
    spec: 'Motor 75cc (3,6 HP declarados) + haste bipartida',
    application: 'Limpeza de capim fechado, braquiária e poda de galhos',
    property: 'Sítios de médio porte com rebrota lenhosa e pomar',
  },
  {
    category: 'Roçadeira 2 Tempos',
    model: 'Yosaka 63cc Aparador + Motopoda',
    articlePath: '/artigos/rocadeira-2t-aparador-motopoda/',
    offerId: 'rocadeira-2t-gasolina-aparador-motopoda',
    spec: 'Motor 63cc 2T (mistura 25:1) + kit versátil',
    application: 'Manutenção mensal de cercas, bordas e pequenas podas',
    property: 'Chácaras de fim de semana de uso periódico',
  },
  {
    category: 'Motosserra a Gasolina',
    model: 'Stihl MS 162',
    articlePath: '/manutencao/motosserra-a-gasolina-stihl-ms-162/',
    offerId: 'motosserra-gasolina-stihl-ms-162',
    spec: 'Alimentação a gasolina · R$ 1.299,90',
    application: 'Poda em pomar, lenha e corte de galhos caídos',
    property: 'Pequenas propriedades e áreas de cultivo',
  },
  {
    category: 'Motosserra a Gasolina',
    model: 'Husqvarna 120 35cc / 14"',
    spec: 'Motor 35cc, sabre de 14" · R$ 925,00',
    application: 'Poda leve, lenha e manutenção periódica',
    property: 'Quem busca marca tradicional por menor valor inicial',
  },
  {
    category: 'Bomba Pressurizadora',
    model: 'Tssaper TBFL120 120W',
    spec: '120W, vazão 1.600 L/h, fluxostato automático',
    application: 'Pressurização silenciosa de 1 ou 2 pontos (chuveiro/torneira)',
    property: 'Casas de sítio com caixa d’água logo acima da laje',
  },
  {
    category: 'Bomba Pressurizadora',
    model: 'JST P300 220V 320W',
    spec: '320W, 220V, operação intermediária pós-caixa',
    application: 'Alimentação simultânea de múltiplos banheiros e cozinha',
    property: 'Sede rural com uso concomitante de pontos de água',
  },
  {
    category: 'Bomba Submersa Caneta',
    model: 'JST2 2,5" 1/4HP',
    spec: 'Diâmetro 2,5", elevação 32m, vazão 50 L/min',
    application: 'Captação de água limpa em poços tubulares estreitos (≥3")',
    property: 'Poços profundos onde bomba vibratória não cabe',
  },
  {
    category: 'Bomba Submersível Drenagem',
    model: 'TOHWPEF 1200W',
    spec: '1200W, boia de nível automática',
    application: 'Esgotamento de reservatórios, enxurradas e água suja',
    property: 'Drenagem de emergência e manejo de tanques',
  },
  {
    category: 'Pulverizador Costal Elétrico',
    model: 'Brudden SS20B 20L',
    spec: 'Tanque 20L, bateria 12V recarregável',
    application: 'Pulverização contínua em hortas e pomares sem bombeamento manual',
    property: 'Horticultura e manejo agrícola de médio alcance',
  },
  {
    category: 'Eletrificador de Cerca',
    model: 'Fortek EF400 2,2 km',
    spec: 'Alcance nominal 2,2 km',
    application: 'Proteção de hortas, galinheiros e piquetes curtos limpos',
    property: 'Pequenas áreas próximas à tomada da sede',
  },
  {
    category: 'Eletrificador de Potência',
    model: 'Fortek 40 km 127/220V',
    spec: 'Alcance nominal 40 km bivolt',
    application: 'Contenção de bovinos e equinos em piquetes maiores com vegetação',
    property: 'Pastagens médias e grandes com perdas na linha',
  },
  {
    category: 'Gerador a Gasolina',
    model: 'Toyama TG3100CXR 3,1 kW',
    spec: '3,1 kW max, motor 4T bivolt com AVR',
    application: 'Suporte a geladeira, freezer, lâmpadas LED e bombas leves',
    property: 'Contingência residencial rural em quedas pós-temporal',
  },
  {
    category: 'Estação de Energia',
    model: 'Bluetti 320Wh / 600W',
    spec: 'Bateria LiFePO4 320Wh, inversor 600W',
    application: 'Alimentação silenciosa de notebooks, roteadores e eletrônicos',
    property: 'Trabalho remoto e eletrônicos sensíveis no campo',
  },
];

const COMPARATIVE_FAQS = [
  {
    question: 'Como escolher entre uma roçadeira lateral comum e um kit com motopoda?',
    answer:
      'Se a propriedade exige apenas a roçada de grama e capim rasteiro, a roçadeira lateral comum entre 43cc e 52cc é suficiente e mais leve. No entanto, se houver necessidade frequente de aparar galhos baixos de pomares ou cercas vivas, o kit multifuncional com haste bipartida e motopoda (como os modelos de 63cc ou 75cc) evita a compra e manutenção de um segundo motor dedicado.',
  },
  {
    question: 'Por que a bomba pressurizadora de 120W não liga ao abrir a torneira?',
    answer:
      'Modelos compactos de 120W com fluxostato (como a Tssaper TBFL120) necessitam de um fluxo mínimo de água passando pela tubulação para acionar o sensor magnético. Se a caixa d’água estiver no mesmo nível da torneira ou se houver tubulação obstruída sem gravidade inicial, o fluxostato não dispara. Nesses casos, exige-se ajuste de altura ou o uso de bombas com acionamento por pressostato.',
  },
  {
    question: 'Qual a vantagem da bomba caneta de 2,5 polegadas em relação à bomba vibratória tipo sapo?',
    answer:
      'A bomba tipo caneta de 2,5" (como a JST2 1/4HP) foi projetada especificamente para entrar em tubos de revestimento estreitos de 3 polegadas ou mais em poços profundos, entregando água limpa com vazão constante de até 50 L/min a 32 metros de altura. As bombas vibratórias comuns possuem diâmetro maior e travam em tubos estreitos, além de suspenderem areia no fundo do poço.',
  },
  {
    question: 'O que considerar ao comprar um gerador a gasolina para o sítio?',
    answer:
      'O fator crítico no dimensionamento de geradores para uso rural é a corrente de partida dos motores elétricos (compressores de geladeira, freezer e bombas d’água), que pode demandar até o triplo da potência nominal de operação. Um gerador de 3,1 kW com regulador automático de tensão (AVR), como o Toyama TG3100CXR, oferece a folga necessária para suportar esses picos de partida sem queimar os eletrodomésticos.',
  },
  {
    question: 'Qual o critério técnico de avaliação adotado pelo Guia do Sítio?',
    answer:
      'O Guia do Sítio não realiza nem simula testes presenciais de campo não executados. Todas as nossas análises fundamentam-se no estudo detalhado das especificações técnicas declaradas pelos fabricantes e no mapeamento de relatos e avaliações de compradores verificados no Mercado Livre. As indicações de compra contêm links de afiliados que direcionam ao vendedor oficial sem alterar o valor final para o comprador.',
  },
];

export function ComparativeEquipmentPage({ onNavigate }: ComparativeEquipmentPageProps) {
  return (
    <article className="mx-auto max-w-[900px] px-4 py-8 sm:px-6 lg:py-14 space-y-11">
      <nav aria-label="Caminho de navegação" className="text-sm text-[#3D3A34] flex flex-wrap items-center gap-1.5">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="font-medium hover:text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4"
        >
          Início
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-[#1C1B18] font-bold">Comparativo Técnico de Equipamentos Rurais</span>
      </nav>

      <header className="space-y-4 border-b border-[#D6CFC2] pb-8">
        <p className="text-sm font-bold uppercase tracking-wide text-[#C85A17]">
          Matriz de Decisão Rural · guiadositio.com.br
        </p>
        <h1 className="font-display text-[2rem] font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl lg:text-[2.25rem] leading-[1.12]">
          Comparativo Técnico de Equipamentos Rurais para Sítios e Chácaras
        </h1>
        <p className="text-base leading-[1.6] text-[#1C1B18]">
          O Guia do Sítio analisa e compara tecnicamente os principais equipamentos para manutenção de
          terreno, pressurização de água, cerca elétrica e geração de energia em propriedades rurais no
          Brasil, utilizando fichas técnicas oficiais e avaliações de compradores verificados.
        </p>
      </header>

      <section className="space-y-5">
        <h2 className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug">
          Matriz Comparativa de Equipamentos e Soluções Rurais
        </h2>

        {/* Mobile Stacked Cards (zero horizontal scroll) */}
        <div className="grid gap-4 md:hidden">
          {COMPARATIVE_TABLE_ROWS.map((row, idx) => {
            const productImage = row.offerId
              ? getUniqueProductByOfferId(row.offerId)?.image
              : undefined;
            return (
              <div
                key={idx}
                className="rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm space-y-3"
              >
                {productImage && (
                  <div className="max-w-[200px]">
                    <ProductPhotoFrame image={productImage} productName={row.model} compact />
                  </div>
                )}
                <div className="space-y-1 border-b border-[#D6CFC2] pb-3">
                  <p className="text-sm font-bold uppercase tracking-wide text-[#C85A17]">
                    {row.category}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#1E4D2B] leading-snug">
                    {row.articlePath ? (
                      <a
                        href={row.articlePath}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(row.articlePath!);
                        }}
                        className="text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4 hover:text-[#C85A17]"
                      >
                        {row.model}
                      </a>
                    ) : (
                      row.model
                    )}
                  </h3>
                </div>
                <div className="space-y-2 text-[15px] font-normal leading-[1.6] text-[#3D3A34]">
                  <p>
                    <strong className="font-semibold text-[#1C1B18]">Especificação:</strong> {row.spec}
                  </p>
                  <p>
                    <strong className="font-semibold text-[#1C1B18]">Aplicação:</strong> {row.application}
                  </p>
                  <p className="rounded-lg border border-[#D6CFC2] bg-[#FEF6EE] px-3.5 py-2.5 text-sm font-normal leading-[1.6] text-[#3D3A34]">
                    <strong className="font-semibold text-[#1E4D2B]">Perfil ideal:</strong> {row.property}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Matrix Table */}
        <div className="hidden md:block overflow-hidden rounded-xl border border-[#D6CFC2] bg-white shadow-sm">
          <table className="w-full text-left text-sm text-[#1C1B18]">
            <thead className="bg-[#FEF6EE] text-sm font-bold text-[#1E4D2B] border-b border-[#D6CFC2]">
              <tr>
                <th className="p-4">Categoria</th>
                <th className="p-4">Modelo Destacado</th>
                <th className="p-4">Especificação Chave</th>
                <th className="p-4">Aplicação Principal</th>
                <th className="p-4">Perfil de Propriedade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D6CFC2]">
              {COMPARATIVE_TABLE_ROWS.map((row, idx) => {
                const productImage = row.offerId
                  ? getUniqueProductByOfferId(row.offerId)?.image
                  : undefined;
                return (
                  <tr key={idx} className="hover:bg-[#FEF6EE]/50 transition-colors align-top">
                    <td className="p-4 font-bold text-[#1C1B18]">{row.category}</td>
                    <td className="p-4 font-semibold text-[#1E4D2B]">
                      <div className="space-y-2">
                        {productImage && (
                          <div className="w-24">
                            <ProductPhotoFrame image={productImage} productName={row.model} compact />
                          </div>
                        )}
                        {row.articlePath ? (
                          <a
                            href={row.articlePath}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(row.articlePath!);
                            }}
                            className="text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4 hover:text-[#C85A17]"
                          >
                            {row.model}
                          </a>
                        ) : (
                          row.model
                        )}
                      </div>
                    </td>
                    <td className="p-4 text-sm text-[#3D3A34]">{row.spec}</td>
                    <td className="p-4 text-sm text-[#1C1B18]">{row.application}</td>
                    <td className="p-4 text-sm text-[#3D3A34]">{row.property}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-5 pt-2">
        <h2 className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug">
          Perguntas Frequentes sobre Equipamentos Rurais (FAQ)
        </h2>
        <div className="space-y-4">
          {COMPARATIVE_FAQS.map((faq, i) => (
            <div key={i} className="rounded-xl border border-[#D6CFC2] bg-white p-5 sm:p-6 shadow-sm space-y-2.5">
              <h3 className="font-display text-lg font-bold text-[#1C1B18] leading-snug">{faq.question}</h3>
              <p className="text-base leading-[1.6] text-[#1C1B18]">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="rounded-xl border border-[#D6CFC2] bg-[#FEF6EE] p-5 shadow-sm text-sm leading-[1.6] text-[#1C1B18] space-y-1">
        <p className="font-semibold">Página editada e verificada pelo responsável editorial Cláudio Ribeiro.</p>
        <p className="text-[#3D3A34]">Última atualização de dados técnicos: Dezembro de 2026.</p>
      </footer>

      <AffiliateDisclosure onNavigate={onNavigate} />
    </article>
  );
}
