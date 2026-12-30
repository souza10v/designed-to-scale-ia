import { CENARIO_MANUAL } from './conteudo/cenario-manual';
import { afastaVizinhos, medeDistancia, projetaVetor } from './mapa-vetorial';

describe('mapa vetorial', () => {
  it('separa os pontos o bastante para não ficarem um em cima do outro', () => {
    const posicoes = afastaVizinhos(
      CENARIO_MANUAL.trechos.map((trecho) => projetaVetor(trecho.vetor)),
    );

    posicoes.forEach((primeira, indice) => {
      posicoes.slice(indice + 1).forEach((segunda) => {
        expect(medeDistancia(primeira, segunda)).toBeGreaterThan(0.08);
      });
    });
  });
});
