import { CENARIO_CITACOES } from './conteudo/cenario-citacoes';
import { EXERCICIO_FONTE_SEM_RESPALDO } from './conteudo/exercicio-fonte-sem-respaldo';
import { LICAO_CITACOES } from './conteudo/licao-citacoes';
import { ConfiguracaoCitacoes, SituacaoResposta } from './models';
import { contemCitacao, simulaCitacoes } from './simulador-citacoes';

interface Esperado {
  situacao: SituacaoResposta;
  mostradas: number;
  barradas: number;
}

const ESPERADO_POR_ETAPA: Record<string, Esperado> = {
  Confiança: { situacao: 'errada', mostradas: 3, barradas: 0 },
  'A fonte': { situacao: 'errada', mostradas: 3, barradas: 0 },
  Conferir: { situacao: 'certa', mostradas: 2, barradas: 1 },
  'Sem apoio': { situacao: 'errada', mostradas: 1, barradas: 0 },
  'O juiz': { situacao: 'certa', mostradas: 0, barradas: 1 },
  'O chute': { situacao: 'errada', mostradas: 1, barradas: 0 },
  'Não sei': { situacao: 'certa', mostradas: 0, barradas: 0 },
  Metade: { situacao: 'certa', mostradas: 1, barradas: 0 },
  Rigor: { situacao: 'vazia', mostradas: 0, barradas: 1 },
  Escolha: { situacao: 'certa', mostradas: 2, barradas: 0 },
};

function configuracaoDaEtapa(rotulo: string): ConfiguracaoCitacoes {
  const etapa = LICAO_CITACOES.etapas.find((candidata) => candidata.rotulo === rotulo);
  if (!etapa) {
    throw new Error(`Etapa "${rotulo}" não encontrada.`);
  }
  return etapa.configuracao;
}

function simula(configuracao: ConfiguracaoCitacoes) {
  return simulaCitacoes(CENARIO_CITACOES, configuracao);
}

describe('simulaCitacoes', () => {
  it.each(LICAO_CITACOES.etapas)('confirma o que a etapa "$rotulo" afirma', (etapa) => {
    const resultado = simula(etapa.configuracao);

    expect({
      situacao: resultado.resposta.situacao,
      mostradas: resultado.frases.filter((conferida) => conferida.mostrada).length,
      barradas: resultado.frases.filter((conferida) => conferida.barrada).length,
    }).toEqual(ESPERADO_POR_ETAPA[etapa.rotulo]);
  });

  it.each([
    ['Sem apoio', { conferencia: 'sentido' }, 'certa'],
    ['O chute', { instrucao: 'recusar' }, 'certa'],
    ['Metade', { instrucao: 'citar' }, 'errada'],
    ['Rigor', { conferencia: 'sentido' }, 'certa'],
  ] as const)('reage à sugestão de "%s"', (rotulo, alteracao, situacao) => {
    const resultado = simula({ ...configuracaoDaEtapa(rotulo), ...alteracao });

    expect(resultado.resposta.situacao).toBe(situacao);
  });

  it('responde a parte que existe e avisa o que faltou', () => {
    expect(simula(configuracaoDaEtapa('Metade')).resposta.texto).toBe(
      'Táxi tem reembolso de até 80 reais por trecho. [1] O manual não fala de carro alugado.',
    );
  });

  it('procura a citação sem ligar para maiúsculas e espaços', () => {
    expect(contemCitacao('Envie as  notas fiscais', 'envie as notas')).toBe(true);
    expect(contemCitacao('em até cinco dias', 'em até 5 dias')).toBe(false);
  });

  it.each(EXERCICIO_FONTE_SEM_RESPALDO.opcoes)('confirma o veredito de "$texto"', (opcao) => {
    expect(simula(opcao.configuracao).resposta.situacao === 'certa').toBe(opcao.certa);
  });
});
