import { CenarioRag } from '../models';

export const CENARIO_SUPORTE: CenarioRag = {
  documento: 'Guia de planos',
  publico: 'clientes',
  secoes: [
    {
      titulo: 'Plano Básico',
      texto:
        'Inclui três usuários e relatórios mensais. O suporte atende por e-mail em dias úteis ' +
        'e responde em até 48 horas.',
    },
    {
      titulo: 'Plano Pro',
      texto:
        'Inclui vinte usuários e relatórios diários. O suporte atende por e-mail e chat todos os ' +
        'dias e responde em até 4 horas.',
    },
    {
      titulo: 'Plano Empresas',
      texto:
        'Inclui usuários ilimitados e relatórios sob medida. O suporte atende por telefone a ' +
        'qualquer hora e responde em até 1 hora.',
    },
    {
      titulo: 'Mudança de plano',
      texto:
        'A troca vale a partir do próximo mês. Os dados e os usuários são mantidos, e a diferença ' +
        'aparece na fatura seguinte.',
    },
  ],
  pergunta: 'Em quanto tempo o suporte responde no plano Pro?',
  fatos: [
    {
      id: 'prazo',
      nome: 'O prazo junto com o nome do plano Pro',
      trecho:
        'Plano Pro Inclui vinte usuários e relatórios diários. O suporte atende por e-mail e ' +
        'chat todos os dias e responde em até 4 horas.',
    },
  ],
  respostas: [
    {
      exige: ['prazo'],
      situacao: 'certa',
      texto: 'No plano Pro, o suporte responde em até 4 horas.',
    },
    {
      exige: [],
      situacao: 'errada',
      texto: 'O suporte responde em até 48 horas.',
    },
  ],
};
