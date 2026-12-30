import { montaMetricasVetoriais } from './metricas-embeddings';
import { montaMetricasHibridas } from './metricas-hibrida';
import { montaMetricas } from './metricas-rag';
import { LicaoCompleta, Metrica, Mudanca } from './models';
import { simulaRag } from './simulador-chunking';
import { simulaBuscaVetorial } from './simulador-embeddings';
import { simulaBuscaHibrida } from './simulador-hibrido';

interface Medicao {
  pergunta: string;
  metricas: Metrica[];
}

export function listaMudancas(licao: LicaoCompleta, numero: number): Mudanca[] {
  if (numero < 2) {
    return [];
  }
  const anterior = medeEtapa(licao, numero - 2);
  const atual = medeEtapa(licao, numero - 1);
  if (anterior.pergunta !== atual.pergunta) {
    return [];
  }
  return comparaMetricas(anterior.metricas, atual.metricas);
}

function medeEtapa(licao: LicaoCompleta, indice: number): Medicao {
  switch (licao.assunto) {
    case 'chunking': {
      const { configuracao } = licao.etapas[indice];
      return {
        pergunta: licao.cenario.pergunta,
        metricas: montaMetricas(simulaRag(licao.cenario, configuracao)),
      };
    }
    case 'embeddings': {
      const { configuracao } = licao.etapas[indice];
      return {
        pergunta: configuracao.pergunta,
        metricas: montaMetricasVetoriais(simulaBuscaVetorial(licao.cenario, configuracao)),
      };
    }
    case 'hibrida': {
      const { configuracao } = licao.etapas[indice];
      return {
        pergunta: configuracao.pergunta,
        metricas: montaMetricasHibridas(simulaBuscaHibrida(licao.cenario, configuracao)),
      };
    }
  }
}

function comparaMetricas(antes: Metrica[], depois: Metrica[]): Mudanca[] {
  return depois.flatMap((metrica, indice) => {
    const anterior = antes[indice];
    if (anterior.valor === metrica.valor) {
      return [];
    }
    return [
      {
        tipo: escolheTipo(anterior, metrica),
        texto: `${metrica.nome} ${anterior.valor} → ${metrica.valor}`,
      },
    ];
  });
}

function escolheTipo(anterior: Metrica, atual: Metrica): Mudanca['tipo'] {
  if (atual.tom === 'neutro') {
    return 'troca';
  }
  return atual.quantidade > anterior.quantidade ? 'melhora' : 'piora';
}
