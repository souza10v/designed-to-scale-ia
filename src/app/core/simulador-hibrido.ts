import { pontuaPorPalavras } from './busca-palavras';
import {
  CenarioVetorial,
  Colocacao,
  ConfiguracaoHibrida,
  ResultadoHibrido,
  TipoFusao,
  TrechoFundido,
  TrechoVetorial,
} from './models';
import { calculaSemelhanca, encontraPergunta, escolheResposta } from './simulador-embeddings';

const AMORTECIMENTO = 60;

interface Lista {
  colocacoes: (Colocacao | null)[];
  peso: number;
}

export function simulaBuscaHibrida(
  cenario: CenarioVetorial,
  configuracao: ConfiguracaoHibrida,
): ResultadoHibrido {
  const pergunta = encontraPergunta(cenario, configuracao.pergunta);
  const trechos = cenario.trechos.filter((trecho) => trecho.vigente);
  const notasPalavras = pontuaPorPalavras(
    trechos.map((trecho) => trecho.texto),
    pergunta.texto,
  );
  const notasSignificado = trechos.map((trecho) => calculaSemelhanca(pergunta.vetor, trecho.vetor));
  const peso = configuracao.pesoSignificado / 100;
  const palavras: Lista = {
    colocacoes: classifica(notasPalavras, configuracao.candidatos),
    peso: 1 - peso,
  };
  const significado: Lista = {
    colocacoes: classifica(notasSignificado, configuracao.candidatos),
    peso,
  };

  const fundidos = trechos
    .map((trecho, indice) =>
      funde(trecho, indice, palavras, significado, configuracao.fusao, pergunta.necessarios),
    )
    .sort(comparaFundidos);
  const concorrentes = fundidos.filter((fundido) => fundido.concorre);
  const enviados = concorrentes.slice(0, configuracao.quantidade);
  const idsEnviados = new Set(enviados.map((fundido) => fundido.trecho.id));
  const indiceDoCerto = concorrentes.findIndex((fundido) => fundido.necessario);

  return {
    pergunta,
    trechos: fundidos.map((fundido) => ({
      ...fundido,
      enviado: idsEnviados.has(fundido.trecho.id),
    })),
    enviados: enviados.map((fundido) => ({ ...fundido, enviado: true })),
    candidatos: concorrentes.length,
    posicaoDoCerto: indiceDoCerto === -1 ? null : indiceDoCerto + 1,
    resposta: escolheResposta(pergunta, idsEnviados),
  };
}

function classifica(notas: number[], candidatos: number): (Colocacao | null)[] {
  const ordem = notas
    .map((nota, indice) => ({ nota, indice }))
    .sort((primeira, segunda) => segunda.nota - primeira.nota)
    .map((item) => item.indice);

  return notas.map((nota, indice) => {
    if (nota <= 0) {
      return null;
    }
    const posicao = ordem.indexOf(indice) + 1;
    return { posicao, nota, candidato: posicao <= candidatos };
  });
}

function funde(
  trecho: TrechoVetorial,
  indice: number,
  palavras: Lista,
  significado: Lista,
  fusao: TipoFusao,
  necessarios: string[],
): TrechoFundido {
  const listas = [palavras, significado];
  const total = listas.reduce((soma, lista) => soma + lista.peso * pontua(lista, indice, fusao), 0);
  return {
    trecho,
    palavras: palavras.colocacoes[indice],
    significado: significado.colocacoes[indice] ?? { posicao: 0, nota: 0, candidato: false },
    total,
    concorre: listas.some((lista) => lista.peso > 0 && lista.colocacoes[indice]?.candidato),
    enviado: false,
    necessario: necessarios.includes(trecho.id),
  };
}

function pontua(lista: Lista, indice: number, fusao: TipoFusao): number {
  const colocacao = lista.colocacoes[indice];
  if (!colocacao?.candidato) {
    return 0;
  }
  if (fusao === 'posicao') {
    return 1 / (AMORTECIMENTO + colocacao.posicao);
  }
  if (fusao === 'soma') {
    return colocacao.nota;
  }
  return colocaNaEscala(colocacao.nota, lista);
}

function colocaNaEscala(nota: number, lista: Lista): number {
  const notas = lista.colocacoes
    .filter((colocacao) => colocacao?.candidato)
    .map((colocacao) => colocacao?.nota ?? 0);
  const menor = Math.min(...notas);
  const maior = Math.max(...notas);
  return maior === menor ? 1 : (nota - menor) / (maior - menor);
}

function comparaFundidos(primeiro: TrechoFundido, segundo: TrechoFundido): number {
  if (primeiro.concorre !== segundo.concorre) {
    return primeiro.concorre ? -1 : 1;
  }
  const diferenca = segundo.total - primeiro.total;
  const empatados = Math.abs(diferenca) < 1e-9;
  return empatados ? segundo.significado.nota - primeiro.significado.nota : diferenca;
}
