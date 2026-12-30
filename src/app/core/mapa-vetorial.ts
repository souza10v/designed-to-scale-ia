export interface PosicaoNoMapa {
  direita: number;
  cima: number;
}

const DIRECOES_EM_GRAUS = [0, 55, 110, 320, 285, 185, 200, 250];
const ALCANCE = 0.4;
const DISTANCIA_MINIMA = 0.105;
const RODADAS = 40;
const BORDA = 0.05;

export function projetaVetor(vetor: number[]): PosicaoNoMapa {
  const comprimento = Math.hypot(...vetor);
  const soma = vetor.reduce(
    (total, valor, indice) => {
      const angulo = (DIRECOES_EM_GRAUS[indice] * Math.PI) / 180;
      return {
        direita: total.direita + valor * Math.cos(angulo),
        cima: total.cima + valor * Math.sin(angulo),
      };
    },
    { direita: 0, cima: 0 },
  );
  return {
    direita: limita(0.5 + (soma.direita / comprimento) * ALCANCE),
    cima: limita(0.5 + (soma.cima / comprimento) * ALCANCE),
  };
}

export function afastaVizinhos(posicoes: PosicaoNoMapa[]): PosicaoNoMapa[] {
  const ajustadas = posicoes.map((posicao) => ({ ...posicao }));
  for (let rodada = 0; rodada < RODADAS; rodada++) {
    ajustadas.forEach((primeira, indice) => {
      ajustadas.slice(indice + 1).forEach((segunda) => afastaPar(primeira, segunda));
    });
  }
  return ajustadas;
}

export function medeDistancia(primeira: PosicaoNoMapa, segunda: PosicaoNoMapa): number {
  return Math.hypot(primeira.direita - segunda.direita, primeira.cima - segunda.cima);
}

function afastaPar(primeira: PosicaoNoMapa, segunda: PosicaoNoMapa) {
  const distancia = medeDistancia(primeira, segunda);
  if (distancia >= DISTANCIA_MINIMA) {
    return;
  }
  const passo = (DISTANCIA_MINIMA - distancia) / 2;
  const direita = distancia === 0 ? 1 : (segunda.direita - primeira.direita) / distancia;
  const cima = distancia === 0 ? 0 : (segunda.cima - primeira.cima) / distancia;
  primeira.direita = limita(primeira.direita - direita * passo);
  primeira.cima = limita(primeira.cima - cima * passo);
  segunda.direita = limita(segunda.direita + direita * passo);
  segunda.cima = limita(segunda.cima + cima * passo);
}

function limita(valor: number): number {
  return Math.min(1 - BORDA, Math.max(BORDA, valor));
}
