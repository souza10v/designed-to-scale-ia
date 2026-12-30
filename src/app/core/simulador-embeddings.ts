import { pontuaPorPalavras } from './busca-palavras';
import {
  CenarioVetorial,
  ConfiguracaoVetorial,
  ModeloEmbedding,
  PerguntaVetorial,
  RespostaPossivel,
  ResultadoVetorial,
  TrechoAvaliado,
  TrechoVetorial,
} from './models';

const SINAIS_DO_MODELO_NOVO = [1, -1, 1, -1, 1, -1, 1, 1];

interface Regiao {
  nome: string;
  centro: number[];
}

export function simulaBuscaVetorial(
  cenario: CenarioVetorial,
  configuracao: ConfiguracaoVetorial,
): ResultadoVetorial {
  const pergunta = encontraPergunta(cenario, configuracao.pergunta);
  const vetorPergunta = aplicaModelo(pergunta.vetor, configuracao.modeloPergunta);
  const trechos =
    configuracao.busca === 'palavras'
      ? avaliaPorPalavras(cenario.trechos, pergunta, configuracao)
      : avaliaPorSignificado(cenario.trechos, pergunta, vetorPergunta, configuracao);

  const candidatos = trechos
    .filter((avaliado) => avaliado.consultado && avaliado.nota > 0)
    .filter((avaliado) => passaNaNota(avaliado, configuracao))
    .sort((primeiro, segundo) => segundo.nota - primeiro.nota)
    .slice(0, configuracao.quantidade);
  const idsEnviados = new Set(candidatos.map((avaliado) => avaliado.trecho.id));
  const avaliados = trechos.map((avaliado) => ({
    ...avaliado,
    enviado: idsEnviados.has(avaliado.trecho.id),
  }));
  const enviados = avaliados
    .filter((avaliado) => avaliado.enviado)
    .sort((primeiro, segundo) => segundo.nota - primeiro.nota);

  return {
    pergunta,
    vetorPergunta,
    trechos: avaliados,
    enviados,
    comparacoes: contaComparacoes(cenario.trechos, trechos, configuracao),
    encontrados: pergunta.necessarios.filter((id) => idsEnviados.has(id)).length,
    resposta: escolheResposta(pergunta, idsEnviados),
  };
}

export function calculaSemelhanca(primeiro: number[], segundo: number[]): number {
  const produto = primeiro.reduce((soma, valor, indice) => soma + valor * segundo[indice], 0);
  return produto / (medeVetor(primeiro) * medeVetor(segundo));
}

export function listaRegioes(trechos: TrechoVetorial[]): string[] {
  return [...new Set(trechos.map((trecho) => trecho.regiao))];
}

export function encontraPergunta(cenario: CenarioVetorial, id: string): PerguntaVetorial {
  const pergunta = cenario.perguntas.find((candidata) => candidata.id === id);
  if (!pergunta) {
    throw new Error(`A pergunta "${id}" não está no cenário.`);
  }
  return pergunta;
}

function aplicaModelo(vetor: number[], modelo: ModeloEmbedding): number[] {
  if (modelo === 'antigo') {
    return vetor;
  }
  return vetor.map((_, linha) => {
    const soma = vetor.reduce(
      (total, valor, coluna) =>
        total + valor * SINAIS_DO_MODELO_NOVO[coluna] * sinalDeHadamard(linha, coluna),
      0,
    );
    return soma / Math.sqrt(vetor.length);
  });
}

function sinalDeHadamard(linha: number, coluna: number): number {
  const bitsEmComum = (linha & coluna).toString(2).replaceAll('0', '').length;
  return bitsEmComum % 2 === 0 ? 1 : -1;
}

function avaliaPorPalavras(
  trechos: TrechoVetorial[],
  pergunta: PerguntaVetorial,
  configuracao: ConfiguracaoVetorial,
): TrechoAvaliado[] {
  const pontuacoes = pontuaPorPalavras(
    trechos.map((trecho) => trecho.texto),
    pergunta.texto,
  );
  return trechos.map((trecho, indice) => ({
    trecho,
    vetor: aplicaModelo(trecho.vetor, configuracao.modeloTrechos),
    nota: pontuacoes[indice],
    consultado: passaNoFiltro(trecho, configuracao),
    enviado: false,
    necessario: pergunta.necessarios.includes(trecho.id),
  }));
}

function avaliaPorSignificado(
  trechos: TrechoVetorial[],
  pergunta: PerguntaVetorial,
  vetorPergunta: number[],
  configuracao: ConfiguracaoVetorial,
): TrechoAvaliado[] {
  const visitadas = escolheRegioes(trechos, vetorPergunta, configuracao);
  return trechos.map((trecho) => {
    const vetor = aplicaModelo(trecho.vetor, configuracao.modeloTrechos);
    return {
      trecho,
      vetor,
      nota: calculaSemelhanca(vetorPergunta, vetor),
      consultado: visitadas.includes(trecho.regiao) && passaNoFiltro(trecho, configuracao),
      enviado: false,
      necessario: pergunta.necessarios.includes(trecho.id),
    };
  });
}

function escolheRegioes(
  trechos: TrechoVetorial[],
  vetorPergunta: number[],
  configuracao: ConfiguracaoVetorial,
): string[] {
  return montaRegioes(trechos, configuracao.modeloTrechos)
    .map((regiao) => ({
      nome: regiao.nome,
      semelhanca: calculaSemelhanca(vetorPergunta, regiao.centro),
    }))
    .sort((primeira, segunda) => segunda.semelhanca - primeira.semelhanca)
    .slice(0, configuracao.regioes)
    .map((regiao) => regiao.nome);
}

function montaRegioes(trechos: TrechoVetorial[], modelo: ModeloEmbedding): Regiao[] {
  return listaRegioes(trechos).map((nome) => {
    const vetores = trechos
      .filter((trecho) => trecho.regiao === nome)
      .map((trecho) => aplicaModelo(trecho.vetor, modelo));
    const centro = vetores[0].map(
      (_, indice) => vetores.reduce((soma, vetor) => soma + vetor[indice], 0) / vetores.length,
    );
    return { nome, centro };
  });
}

function passaNoFiltro(trecho: TrechoVetorial, configuracao: ConfiguracaoVetorial): boolean {
  return trecho.vigente || !configuracao.somenteVigentes;
}

function passaNaNota(avaliado: TrechoAvaliado, configuracao: ConfiguracaoVetorial): boolean {
  return configuracao.busca === 'palavras' || avaliado.nota >= configuracao.notaMinima;
}

function contaComparacoes(
  trechos: TrechoVetorial[],
  avaliados: TrechoAvaliado[],
  configuracao: ConfiguracaoVetorial,
): number {
  const consultados = avaliados.filter((avaliado) => avaliado.consultado).length;
  const totalDeRegioes = listaRegioes(trechos).length;
  const usaIndice = configuracao.busca === 'significado' && configuracao.regioes < totalDeRegioes;
  return usaIndice ? consultados + totalDeRegioes : consultados;
}

export function escolheResposta(
  pergunta: PerguntaVetorial,
  enviados: Set<string>,
): RespostaPossivel {
  if (enviados.size === 0) {
    return pergunta.semTrechos;
  }
  const resposta = pergunta.respostas.find((possivel) =>
    possivel.exige.every((id) => enviados.has(id)),
  );
  if (!resposta) {
    throw new Error('A pergunta precisa de uma resposta que não exija nenhum trecho.');
  }
  return resposta;
}

function medeVetor(vetor: number[]): number {
  return Math.sqrt(vetor.reduce((soma, valor) => soma + valor * valor, 0));
}
