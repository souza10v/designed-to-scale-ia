import { CenarioRag } from '../models';

export const CENARIO_VIAGENS: CenarioRag = {
  documento: 'Política de viagens',
  publico: 'colaboradores',
  secoes: [
    {
      titulo: 'Antes da viagem',
      texto:
        'Todo pedido de viagem é feito no portal com dez dias de antecedência. ' +
        'O gestor aprova o roteiro e o centro de custo.',
    },
    {
      titulo: 'Passagens',
      texto:
        'As passagens são compradas pela agência em classe econômica. ' +
        'Mudanças de voo por motivo pessoal ficam por conta do colaborador.',
    },
    {
      titulo: 'Hospedagem',
      texto:
        'A diária de hotel é coberta até 350 reais. ' +
        'Frigobar, lavanderia e estacionamento não entram.',
    },
    {
      titulo: 'Táxi e aplicativo',
      texto:
        'Corridas de táxi para o aeroporto têm reembolso de até 80 reais por trecho. ' +
        'Aos domingos e feriados, a corrida só é paga com aprovação prévia do gestor.',
    },
    {
      titulo: 'Alimentação',
      texto:
        'O limite diário de refeições é de 120 reais. ' + 'Bebidas alcoólicas não têm reembolso.',
    },
    {
      titulo: 'Prestação de contas',
      texto:
        'Envie as notas fiscais em até cinco dias depois da volta. ' +
        'Sem nota fiscal, não há reembolso. O pagamento cai na conta junto com o salário.',
    },
  ],
  pergunta: 'Peguei um táxi para o aeroporto no domingo. Tenho reembolso?',
  fatos: [
    {
      id: 'regra',
      nome: 'A regra: até 80 reais por trecho',
      trecho: 'Corridas de táxi para o aeroporto têm reembolso de até 80 reais por trecho.',
    },
    {
      id: 'excecao',
      nome: 'A exceção: domingo exige aprovação',
      trecho: 'Aos domingos e feriados, a corrida só é paga com aprovação prévia do gestor.',
    },
  ],
  respostas: [
    {
      exige: ['regra', 'excecao'],
      situacao: 'certa',
      texto:
        'Só se o gestor aprovou antes. A corrida até o aeroporto tem reembolso de até 80 reais, ' +
        'mas aos domingos ela exige aprovação prévia.',
    },
    {
      exige: ['regra'],
      situacao: 'errada',
      texto: 'Sim! Corridas de táxi para o aeroporto têm reembolso de até 80 reais por trecho.',
    },
    {
      exige: ['excecao'],
      situacao: 'errada',
      texto: 'Depende da aprovação prévia do gestor. Não encontrei o valor do reembolso.',
    },
    {
      exige: [],
      situacao: 'vazia',
      texto: 'Não encontrei essa informação na política de viagens.',
    },
  ],
};
