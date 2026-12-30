import { CENARIO_MANUAL } from './conteudo/cenario-manual';
import { EXERCICIO_RERANKER_SEM_ESCOLHA } from './conteudo/exercicio-reranker-sem-escolha';
import { LICAO_RERANKING } from './conteudo/licao-reranking';
import { ConfiguracaoReranking, SituacaoResposta } from './models';
import { simulaReranking } from './simulador-reranking';

interface Esperado {
  situacao: SituacaoResposta;
  naBusca: number | undefined;
  noFinal: number | null | undefined;
  enviados: number;
}

const ESPERADO_POR_ETAPA: Record<string, Esperado> = {
  'Quase lá': { situacao: 'errada', naBusca: 3, noFinal: 3, enviados: 1 },
  'Mandar três': { situacao: 'certa', naBusca: 3, noFinal: 3, enviados: 3 },
  Reler: { situacao: 'certa', naBusca: 3, noFinal: 1, enviados: 1 },
  'Os pares': { situacao: 'certa', naBusca: 3, noFinal: 1, enviados: 1 },
  'O funil': { situacao: 'certa', naBusca: 3, noFinal: 1, enviados: 2 },
  'De fora': { situacao: 'errada', naBusca: 3, noFinal: null, enviados: 1 },
  'A exceção': { situacao: 'certa', naBusca: 2, noFinal: 1, enviados: 1 },
  'O corte': { situacao: 'certa', naBusca: undefined, noFinal: undefined, enviados: 0 },
  'O custo': { situacao: 'certa', naBusca: 2, noFinal: 1, enviados: 1 },
  Escolha: { situacao: 'certa', naBusca: 3, noFinal: 1, enviados: 2 },
};

function configuracaoDaEtapa(rotulo: string): ConfiguracaoReranking {
  const etapa = LICAO_RERANKING.etapas.find((candidata) => candidata.rotulo === rotulo);
  if (!etapa) {
    throw new Error(`Etapa "${rotulo}" não encontrada.`);
  }
  return etapa.configuracao;
}

function simula(configuracao: ConfiguracaoReranking) {
  return simulaReranking(CENARIO_MANUAL, configuracao);
}

describe('simulaReranking', () => {
  it.each(LICAO_RERANKING.etapas)('confirma o que a etapa "$rotulo" afirma', (etapa) => {
    const resultado = simula(etapa.configuracao);

    expect({
      situacao: resultado.resposta.situacao,
      naBusca: resultado.certo?.lugarNaBusca,
      noFinal: resultado.certo?.lugarFinal,
      enviados: resultado.enviados.length,
    }).toEqual(ESPERADO_POR_ETAPA[etapa.rotulo]);
  });

  it.each([
    ['Quase lá', { reranker: 'ligado' }, 'certa'],
    ['De fora', { candidatos: 3 }, 'certa'],
    ['A exceção', { reranker: 'desligado' }, 'errada'],
    ['O corte', { notaMinima: 0 }, 'errada'],
    ['O custo', { candidatos: 1 }, 'errada'],
  ] as const)('reage à sugestão de "%s"', (rotulo, alteracao, situacao) => {
    const resultado = simula({ ...configuracaoDaEtapa(rotulo), ...alteracao });

    expect(resultado.resposta.situacao).toBe(situacao);
  });

  it('dá no máximo 0,17 a quem não responde sobre o wi-fi', () => {
    const [primeiro] = simula(configuracaoDaEtapa('O corte')).naOrdemFinal;

    expect(primeiro.nota).toBeCloseTo(0.17, 2);
  });

  it('deixa o trecho do exercício entre o quarto e o oitavo lugar da busca', () => {
    const lugar = simula(EXERCICIO_RERANKER_SEM_ESCOLHA.configuracao).certo?.lugarNaBusca;

    expect(lugar).toBeGreaterThan(3);
    expect(lugar).toBeLessThanOrEqual(8);
  });

  it.each(EXERCICIO_RERANKER_SEM_ESCOLHA.opcoes)('confirma o veredito de "$texto"', (opcao) => {
    expect(simula(opcao.configuracao).resposta.situacao === 'certa').toBe(opcao.certa);
  });
});
