import { CENARIO_SUPORTE } from './conteudo/cenario-suporte';
import { CENARIO_VIAGENS } from './conteudo/cenario-viagens';
import { EXERCICIO_PLANO_ERRADO } from './conteudo/exercicio-plano-errado';
import { LICAO_CHUNKING } from './conteudo/licao-chunking';
import { SituacaoResposta } from './models';
import { simulaRag } from './simulador-chunking';

interface Esperado {
  situacao: SituacaoResposta;
  palavras: number;
  util: number;
}

const ESPERADO_POR_ETAPA: Record<string, Esperado> = {
  'O erro': { situacao: 'errada', palavras: 54, util: 26 },
  'O caminho': { situacao: 'errada', palavras: 28, util: 50 },
  'Enviar mais': { situacao: 'errada', palavras: 82, util: 17 },
  Pequenos: { situacao: 'vazia', palavras: 24, util: 0 },
  Grandes: { situacao: 'certa', palavras: 138, util: 20 },
  Sobreposição: { situacao: 'certa', palavras: 56, util: 50 },
  'O limite': { situacao: 'errada', palavras: 40, util: 35 },
  'Por seção': { situacao: 'certa', palavras: 31, util: 90 },
  'Sem títulos': { situacao: 'certa', palavras: 96, util: 29 },
  Escolha: { situacao: 'certa', palavras: 31, util: 90 },
};

describe('simulaRag', () => {
  it.each(LICAO_CHUNKING.etapas)('confirma o que a etapa "$rotulo" afirma', (etapa) => {
    const resultado = simulaRag(CENARIO_VIAGENS, etapa.configuracao);

    expect({
      situacao: resultado.resposta.situacao,
      palavras: resultado.palavrasContexto,
      util: resultado.percentualUtil,
    }).toEqual(ESPERADO_POR_ETAPA[etapa.rotulo]);
  });

  it('não encontra a exceção na etapa "O limite" nem com cinco pedaços', () => {
    const resultado = simulaRag(CENARIO_VIAGENS, {
      estrategia: 'tamanho',
      tamanho: 20,
      sobreposicao: 8,
      quantidade: 5,
    });

    expect(resultado.fatos.find((fato) => fato.id === 'excecao')?.encontrado).toBe(false);
  });

  it.each(EXERCICIO_PLANO_ERRADO.opcoes)('confirma o veredito de "$texto"', (opcao) => {
    const resultado = simulaRag(CENARIO_SUPORTE, opcao.configuracao);

    expect(resultado.resposta.situacao === 'certa').toBe(opcao.certa);
  });

  it('deixa o prazo de 4 horas sem o nome do plano no incidente', () => {
    const resultado = simulaRag(CENARIO_SUPORTE, EXERCICIO_PLANO_ERRADO.configuracao);
    const textos = resultado.escolhidos.map((pedaco) => pedaco.texto);

    expect(textos[0]).toMatch(/48 horas\. Plano Pro$/);
    expect(textos[1]).toContain('4 horas');
    expect(textos[1]).not.toContain('Plano Pro');
  });

  it('coloca o plano Pro em primeiro lugar quando divide por seção', () => {
    const resultado = simulaRag(CENARIO_SUPORTE, {
      estrategia: 'secao',
      tamanho: 24,
      sobreposicao: 0,
      quantidade: 1,
    });

    expect(resultado.escolhidos[0].texto).toMatch(/^Plano Pro/);
  });

  it('mostra o documento inteiro, sem perder nem repetir palavras', () => {
    const resultado = simulaRag(CENARIO_VIAGENS, {
      estrategia: 'tamanho',
      tamanho: 28,
      sobreposicao: 8,
      quantidade: 2,
    });
    const mostrado = resultado.secoes.map((secao) => ({
      titulo: secao.titulo.map((segmento) => segmento.texto).join(' '),
      texto: secao.corpo.map((segmento) => segmento.texto).join(' '),
    }));

    expect(mostrado).toEqual(CENARIO_VIAGENS.secoes);
  });
});
