import { LICAO_CHUNKING } from './conteudo/licao-chunking';
import { LICAO_EMBEDDINGS } from './conteudo/licao-embeddings';
import { LICAO_RERANKING } from './conteudo/licao-reranking';
import { listaMudancas } from './mudancas';

describe('listaMudancas', () => {
  it('não mostra mudança na primeira etapa', () => {
    expect(listaMudancas(LICAO_CHUNKING, 1)).toEqual([]);
  });

  it('compara a etapa com a anterior', () => {
    expect(listaMudancas(LICAO_CHUNKING, 2)).toEqual([
      { tipo: 'troca', texto: 'Palavras 54 → 28' },
      { tipo: 'melhora', texto: 'Contexto útil 26% → 50%' },
    ]);
  });

  it('mostra só o lugar final do trecho certo no reranking', () => {
    const textos = listaMudancas(LICAO_RERANKING, 3).map((mudanca) => mudanca.texto);

    expect(textos).toContain('Lugar do certo 3º → 1º');
  });

  it('não compara etapas com perguntas diferentes', () => {
    const numero = LICAO_EMBEDDINGS.etapas.findIndex((etapa) => etapa.rotulo === 'Sem limite');

    expect(listaMudancas(LICAO_EMBEDDINGS, numero + 1)).toEqual([]);
  });
});
