import { CENARIO_MANUAL } from './conteudo/cenario-manual';
import { EXERCICIO_FUSAO_DESIGUAL } from './conteudo/exercicio-fusao-desigual';
import { LICAO_BUSCA_HIBRIDA } from './conteudo/licao-busca-hibrida';
import { ConfiguracaoHibrida, SituacaoResposta } from './models';
import { simulaBuscaHibrida } from './simulador-hibrido';

interface Esperado {
  situacao: SituacaoResposta;
  primeiro: string;
  posicaoDoCerto: number | null;
}

const ESPERADO_POR_ETAPA: Record<string, Esperado> = {
  Palavras: { situacao: 'errada', primeiro: 'adiantamento', posicaoDoCerto: 2 },
  Sentido: { situacao: 'errada', primeiro: 'periodos', posicaoDoCerto: 2 },
  Juntar: { situacao: 'certa', primeiro: 'ferias', posicaoDoCerto: 1 },
  'A soma': { situacao: 'errada', primeiro: 'adiantamento', posicaoDoCerto: 2 },
  'A escala': { situacao: 'certa', primeiro: 'ferias', posicaoDoCerto: 1 },
  Posição: { situacao: 'certa', primeiro: 'ferias', posicaoDoCerto: 1 },
  Candidatos: { situacao: 'errada', primeiro: 'periodos', posicaoDoCerto: null },
  Empate: { situacao: 'errada', primeiro: 'e4012', posicaoDoCerto: 2 },
  'O peso': { situacao: 'errada', primeiro: 'hotel-2026', posicaoDoCerto: 2 },
  Escolha: { situacao: 'certa', primeiro: 'ferias', posicaoDoCerto: 1 },
};

function configuracaoDaEtapa(rotulo: string): ConfiguracaoHibrida {
  const etapa = LICAO_BUSCA_HIBRIDA.etapas.find((candidata) => candidata.rotulo === rotulo);
  if (!etapa) {
    throw new Error(`Etapa "${rotulo}" não encontrada.`);
  }
  return etapa.configuracao;
}

function simula(configuracao: ConfiguracaoHibrida) {
  return simulaBuscaHibrida(CENARIO_MANUAL, configuracao);
}

describe('simulaBuscaHibrida', () => {
  it.each(LICAO_BUSCA_HIBRIDA.etapas)('confirma o que a etapa "$rotulo" afirma', (etapa) => {
    const resultado = simula(etapa.configuracao);

    expect({
      situacao: resultado.resposta.situacao,
      primeiro: resultado.enviados[0].trecho.id,
      posicaoDoCerto: resultado.posicaoDoCerto,
    }).toEqual(ESPERADO_POR_ETAPA[etapa.rotulo]);
  });

  it.each([
    ['Sentido', { pesoSignificado: 50 }],
    ['Candidatos', { candidatos: 2 }],
    ['Empate', { fusao: 'escala' }],
    ['Empate', { quantidade: 2 }],
    ['O peso', { pesoSignificado: 60 }],
  ] as const)('acerta quando a pessoa segue a sugestão de "%s"', (rotulo, alteracao) => {
    const resultado = simula({ ...configuracaoDaEtapa(rotulo), ...alteracao });

    expect(resultado.resposta.situacao).toBe('certa');
  });

  it('empata os dois códigos na fusão por posição', () => {
    const [primeiro, segundo] = simula(configuracaoDaEtapa('Empate')).trechos;

    expect(primeiro.total).toBeCloseTo(segundo.total, 10);
  });

  it('dá às férias o dobro dos pontos do segundo colocado na fusão por posição', () => {
    const [primeiro, segundo] = simula(configuracaoDaEtapa('Posição')).trechos;

    expect(primeiro.total / segundo.total).toBeCloseTo(2, 1);
  });

  it.each(EXERCICIO_FUSAO_DESIGUAL.opcoes)('confirma o veredito de "$texto"', (opcao) => {
    expect(simula(opcao.configuracao).resposta.situacao === 'certa').toBe(opcao.certa);
  });
});
