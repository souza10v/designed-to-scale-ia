import {
  CenarioVetorial,
  ConfiguracaoReranking,
  LeituraDoPar,
  ResultadoReranking,
  TrechoRelido,
} from './models';
import { escolheResposta } from './simulador-embeddings';
import { simulaBuscaHibrida } from './simulador-hibrido';

const PESO_DO_ASSUNTO = 0.35;
const PESO_DA_RESPOSTA = 0.65;
const SEM_RELACAO: LeituraDoPar = { assunto: 0, resposta: 0 };

export function simulaReranking(
  cenario: CenarioVetorial,
  configuracao: ConfiguracaoReranking,
): ResultadoReranking {
  const busca = simulaBuscaHibrida(cenario, {
    pergunta: configuracao.pergunta,
    fusao: 'posicao',
    pesoSignificado: 50,
    candidatos: cenario.trechos.length,
    quantidade: configuracao.candidatos,
  });
  const ligado = configuracao.reranker === 'ligado';
  const maiorTotal = busca.trechos[0].total;

  const encontrados = busca.trechos
    .filter((fundido) => fundido.concorre)
    .map((fundido, indice): TrechoRelido => {
      const leitura = busca.pergunta.leituras?.[fundido.trecho.id] ?? SEM_RELACAO;
      return {
        trecho: fundido.trecho,
        lugarNaBusca: indice + 1,
        forcaNaBusca: fundido.total / maiorTotal,
        candidato: fundido.enviado,
        leitura,
        nota: calculaNota(leitura),
        lugarFinal: null,
        enviado: false,
        necessario: fundido.necessario,
      };
    });
  const naOrdemFinal = ordenaCandidatos(encontrados, ligado).map((relido, indice) => ({
    ...relido,
    lugarFinal: indice + 1,
    enviado:
      indice < configuracao.quantidade && (!ligado || relido.nota >= configuracao.notaMinima),
  }));
  const naBusca = encontrados.map(
    (relido) =>
      naOrdemFinal.find((candidato) => candidato.trecho.id === relido.trecho.id) ?? relido,
  );
  const enviados = naOrdemFinal.filter((relido) => relido.enviado);

  return {
    pergunta: busca.pergunta,
    naBusca,
    naOrdemFinal,
    enviados,
    leituras: ligado ? naOrdemFinal.length : 0,
    certo: naBusca.find((relido) => relido.necessario) ?? null,
    resposta: escolheResposta(busca.pergunta, new Set(enviados.map((relido) => relido.trecho.id))),
  };
}

function calculaNota(leitura: LeituraDoPar): number {
  return leitura.assunto * PESO_DO_ASSUNTO + leitura.resposta * PESO_DA_RESPOSTA;
}

function ordenaCandidatos(encontrados: TrechoRelido[], ligado: boolean): TrechoRelido[] {
  const candidatos = encontrados.filter((relido) => relido.candidato);
  if (!ligado) {
    return candidatos;
  }
  return candidatos.sort(
    (primeiro, segundo) =>
      segundo.nota - primeiro.nota || primeiro.lugarNaBusca - segundo.lugarNaBusca,
  );
}
