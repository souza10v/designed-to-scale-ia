import { CENARIO_MANUAL } from './conteudo/cenario-manual';
import { EXERCICIO_TROCA_DE_MODELO } from './conteudo/exercicio-troca-de-modelo';
import { LICAO_EMBEDDINGS } from './conteudo/licao-embeddings';
import { ConfiguracaoVetorial, SituacaoResposta } from './models';
import { simulaBuscaVetorial } from './simulador-embeddings';

interface Esperado {
  situacao: SituacaoResposta;
  primeiro: string | undefined;
  enviados: number;
  comparacoes: number;
}

const ESPERADO_POR_ETAPA: Record<string, Esperado> = {
  Palavras: { situacao: 'errada', primeiro: 'hotel-2026', enviados: 1, comparacoes: 18 },
  'O vetor': { situacao: 'certa', primeiro: 'taxi', enviados: 1, comparacoes: 18 },
  'A nota': { situacao: 'certa', primeiro: 'taxi', enviados: 3, comparacoes: 18 },
  'Sem limite': { situacao: 'errada', primeiro: 'e4012', enviados: 3, comparacoes: 18 },
  'O corte': { situacao: 'certa', primeiro: undefined, enviados: 0, comparacoes: 18 },
  Edições: { situacao: 'errada', primeiro: 'hotel-2024', enviados: 1, comparacoes: 18 },
  'O filtro': { situacao: 'certa', primeiro: 'hotel-2026', enviados: 1, comparacoes: 17 },
  'O índice': { situacao: 'certa', primeiro: 'taxi', enviados: 3, comparacoes: 9 },
  Fronteira: { situacao: 'errada', primeiro: 'frigobar', enviados: 2, comparacoes: 9 },
  Códigos: { situacao: 'errada', primeiro: 'e4012', enviados: 1, comparacoes: 18 },
  Escolha: { situacao: 'certa', primeiro: 'taxi', enviados: 3, comparacoes: 17 },
};

function configuracaoDaEtapa(rotulo: string): ConfiguracaoVetorial {
  const etapa = LICAO_EMBEDDINGS.etapas.find((candidata) => candidata.rotulo === rotulo);
  if (!etapa) {
    throw new Error(`Etapa "${rotulo}" não encontrada.`);
  }
  return etapa.configuracao;
}

function simula(configuracao: ConfiguracaoVetorial) {
  return simulaBuscaVetorial(CENARIO_MANUAL, configuracao);
}

describe('simulaBuscaVetorial', () => {
  it.each(LICAO_EMBEDDINGS.etapas)('confirma o que a etapa "$rotulo" afirma', (etapa) => {
    const resultado = simula(etapa.configuracao);

    expect({
      situacao: resultado.resposta.situacao,
      primeiro: resultado.enviados[0]?.trecho.id,
      enviados: resultado.enviados.length,
      comparacoes: resultado.comparacoes,
    }).toEqual(ESPERADO_POR_ETAPA[etapa.rotulo]);
  });

  it.each([
    ['Palavras', { busca: 'significado' }],
    ['Sem limite', { notaMinima: 0.75 }],
    ['Fronteira', { regioes: 2 }],
    ['Códigos', { busca: 'palavras' }],
  ] as const)('acerta quando a pessoa segue a sugestão de "%s"', (rotulo, alteracao) => {
    const resultado = simula({ ...configuracaoDaEtapa(rotulo), ...alteracao });

    expect(resultado.resposta.situacao).toBe('certa');
  });

  it('dá a maior nota ao trecho que o índice deixou de visitar', () => {
    const resultado = simula(configuracaoDaEtapa('Fronteira'));
    const maior = Math.max(...resultado.trechos.map((avaliado) => avaliado.nota));

    expect(resultado.trechos.find((avaliado) => avaliado.necessario)?.nota).toBe(maior);
  });

  it.each(EXERCICIO_TROCA_DE_MODELO.opcoes)('confirma o veredito de "$texto"', (opcao) => {
    const resultado = simula(opcao.configuracao);

    expect(resultado.resposta.situacao === 'certa').toBe(opcao.certa);
  });

  it('mantém as notas quando pergunta e trechos usam o mesmo modelo', () => {
    const antes = simula({ ...EXERCICIO_TROCA_DE_MODELO.configuracao, modeloPergunta: 'antigo' });
    const depois = simula({ ...EXERCICIO_TROCA_DE_MODELO.configuracao, modeloTrechos: 'novo' });

    depois.trechos.forEach((avaliado, indice) => {
      expect(avaliado.nota).toBeCloseTo(antes.trechos[indice].nota);
    });
  });
});
