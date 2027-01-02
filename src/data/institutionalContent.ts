import type { InstitutionalSlug } from '../utils/routing.ts';

export interface InstitutionalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface InstitutionalPageData {
  slug: InstitutionalSlug;
  path: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  updatedAtBr: string;
  sections: InstitutionalSection[];
}

export const INSTITUTIONAL_PAGES: Record<InstitutionalSlug, InstitutionalPageData> = {
  'politica-de-privacidade': {
    slug: 'politica-de-privacidade',
    path: '/politica-de-privacidade/',
    title: 'Política de Privacidade',
    shortTitle: 'Privacidade',
    seoTitle: 'Política de Privacidade | Guia do Sítio',
    seoDescription:
      'Saiba como o Guia do Sítio trata dados de navegação, links externos e conformidade com a LGPD no portal guiadositio.com.br.',
    intro:
      'Esta política explica de forma clara quais dados são tratados durante a navegação no Guia do Sítio e como respeitamos sua privacidade segundo a LGPD (Lei nº 13.709/2018).',
    updatedAtBr: '26/12/2026',
    sections: [
      {
        heading: 'Dados coletados durante a navegação',
        paragraphs: [
          'O Guia do Sítio não exige cadastro nem coleta senhas, CPF ou dados bancários dos visitantes.',
          'Podemos utilizar registros técnicos padrão de servidor (como endereço IP anonimizado, navegador e páginas acessadas) apenas para segurança, desempenho e diagnóstico de erros.',
        ],
      },
      {
        heading: 'Links externos para o Mercado Livre e fabricantes',
        paragraphs: [
          'Ao clicar em um botão "Valor Atual no Mercado Livre" ou em um link de manual oficial do fabricante, você sai do Guia do Sítio e passa a navegar em ambiente de terceiros, regido pela política de privacidade própria daquela plataforma.',
        ],
      },
      {
        heading: 'Contato sobre privacidade',
        paragraphs: [
          'Para dúvidas ou solicitações relacionadas à LGPD, entre em contato pelo e-mail contato@guiadositio.com.br.',
        ],
      },
    ],
  },
  'termos-de-uso': {
    slug: 'termos-de-uso',
    path: '/termos-de-uso/',
    title: 'Termos de Uso',
    shortTitle: 'Termos de Uso',
    seoTitle: 'Termos de Uso | Guia do Sítio',
    seoDescription:
      'Condições de uso do conteúdo editorial, preços de referência e links externos publicados no Guia do Sítio.',
    intro:
      'Ao acessar o Guia do Sítio (guiadositio.com.br), você concorda com as orientações abaixo sobre caráter informativo das análises, variação de preços e responsabilidade de uso.',
    updatedAtBr: '26/12/2026',
    sections: [
      {
        heading: 'Caráter editorial e informativo',
        paragraphs: [
          'Nossas análises reúnem informações públicas de anúncios, manuais oficiais dos fabricantes e relatos de compradores para apoiar a decisão de compra em sítios e chácaras.',
          'Os textos não substituem o manual físico do fabricante nem recomendações profissionais de segurança ou normas obrigatórias (como registro no IBAMA para motosserras a gasolina).',
        ],
      },
      {
        heading: 'Preços e disponibilidade',
        paragraphs: [
          'Todo valor exibido traz a data exata de verificação (20/12/2026). Preços, estoques, fretes e condições de garantia podem mudar sem aviso prévio diretamente no Mercado Livre.',
        ],
      },
    ],
  },
  'politica-de-afiliados': {
    slug: 'politica-de-afiliados',
    path: '/politica-de-afiliados/',
    title: 'Política de Afiliados e Transparência',
    shortTitle: 'Política de Afiliados',
    seoTitle: 'Política de Afiliados | Guia do Sítio',
    seoDescription:
      'Transparência sobre a participação do Guia do Sítio no Programa de Afiliados do Mercado Livre e critérios editoriais independentes.',
    intro:
      'O Guia do Sítio é gratuito para leitores e se mantém por meio de links qualificados do Programa de Afiliados do Mercado Livre, sem custo adicional para quem compra.',
    updatedAtBr: '26/12/2026',
    sections: [
      {
        heading: 'Como os links de afiliado funcionam',
        paragraphs: [
          'Os botões "Valor Atual no Mercado Livre" usam marcação técnica rel="nofollow sponsored noopener" e podem gerar comissão ao portal quando uma compra elegível é concluída.',
          'O preço exibido ao comprador no Mercado Livre é exatamente o mesmo, com ou sem link de afiliado.',
        ],
      },
      {
        heading: 'Independência editorial',
        paragraphs: [
          'Nenhuma loja ou fabricante paga para remover críticas, divergências entre manual e anúncio, limitações de garantia ou alertas sobre produtos que não atendem determinado uso.',
        ],
      },
    ],
  },
  contato: {
    slug: 'contato',
    path: '/contato/',
    title: 'Contato',
    shortTitle: 'Contato',
    seoTitle: 'Contato | Guia do Sítio',
    seoDescription:
      'Fale com a equipe editorial do Guia do Sítio (Cláudio Ribeiro) para correções técnicas, dúvidas ou sugestões de pauta.',
    intro:
      'Encontrou alguma divergência de ficha, manual atualizado ou link fora do ar? Escreva para nossa equipe editorial.',
    updatedAtBr: '01/01/2027',
    sections: [
      {
        heading: 'Canais oficiais',
        paragraphs: [
          'O Guia do Sítio é editado por Cláudio Ribeiro, com foco em curadoria técnica para propriedades rurais no Brasil.',
        ],
        bullets: [
          'E-mail editorial: contato@guiadositio.com.br',
          'Instagram oficial: @guiadositio (https://www.instagram.com/guiadositio/)',
          'YouTube oficial: @Guia-Do-Sítio (https://www.youtube.com/@Guia-Do-S%C3%ADtio)',
          'Pinterest oficial: @guiadositio (https://br.pinterest.com/guiadositio/)',
          'Atendimento editorial: resposta em dias úteis para correções de fichas e manuais.',
        ],
      },
    ],
  },
};
