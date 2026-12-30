import { pontuaPorPalavras } from './busca-palavras';
import {
  CenarioRag,
  ConfiguracaoChunking,
  FatoNecessario,
  PalavraDocumento,
  Pedaco,
  RespostaPossivel,
  ResultadoRag,
  SecaoDocumento,
  SecaoFatiada,
  SegmentoTexto,
} from './models';

interface Intervalo {
  inicio: number;
  fim: number;
}

interface FatoLocalizado extends Intervalo {
  id: string;
  nome: string;
}

export function simulaRag(cenario: CenarioRag, configuracao: ConfiguracaoChunking): ResultadoRag {
  const palavras = separaPalavras(cenario.secoes);
  const intervalos = fatiaDocumento(palavras, configuracao);
  const relevancias = calculaRelevancias(palavras, intervalos, cenario.pergunta);
  const fatos = cenario.fatos.map((fato) => localizaFato(palavras, fato));
  const indicesEscolhidos = escolheIndices(relevancias, configuracao.quantidade);

  const pedacos = intervalos.map((intervalo, indice): Pedaco => {
    return {
      indice,
      inicio: intervalo.inicio,
      fim: intervalo.fim,
      texto: juntaPalavras(palavras.slice(intervalo.inicio, intervalo.fim)),
      relevancia: relevancias[indice],
      escolhido: indicesEscolhidos.includes(indice),
      fatos: fatos.filter((fato) => contem(intervalo, fato)).map((fato) => fato.id),
    };
  });

  const escolhidos = indicesEscolhidos.map((indice) => pedacos[indice]);
  const encontrados = new Set(escolhidos.flatMap((pedaco) => pedaco.fatos));

  return {
    pedacos,
    escolhidos,
    secoes: montaSecoes(palavras, pedacos, fatos),
    fatos: fatos.map((fato) => ({
      id: fato.id,
      nome: fato.nome,
      encontrado: encontrados.has(fato.id),
    })),
    resposta: escolheResposta(cenario.respostas, encontrados),
    palavrasContexto: contaPalavras(escolhidos),
    percentualUtil: calculaPercentualUtil(escolhidos, fatos),
  };
}

function separaPalavras(secoes: SecaoDocumento[]): PalavraDocumento[] {
  return secoes.flatMap((secao, indice) => {
    const titulo = secao.titulo.split(' ').map((texto) => ({ texto, secao: indice, titulo: true }));
    const corpo = secao.texto.split(' ').map((texto) => ({ texto, secao: indice, titulo: false }));
    return [...titulo, ...corpo];
  });
}

function fatiaDocumento(
  palavras: PalavraDocumento[],
  configuracao: ConfiguracaoChunking,
): Intervalo[] {
  if (configuracao.estrategia === 'secao') {
    return fatiaPorSecao(palavras);
  }
  return fatiaPorTamanho(palavras.length, configuracao.tamanho, configuracao.sobreposicao);
}

function fatiaPorSecao(palavras: PalavraDocumento[]): Intervalo[] {
  const intervalos: Intervalo[] = [];
  palavras.forEach((palavra, indice) => {
    const comecaSecao = indice === 0 || palavras[indice - 1].secao !== palavra.secao;
    if (comecaSecao) {
      intervalos.push({ inicio: indice, fim: indice });
    }
    intervalos[intervalos.length - 1].fim = indice + 1;
  });
  return intervalos;
}

function fatiaPorTamanho(total: number, tamanho: number, sobreposicao: number): Intervalo[] {
  const passo = Math.max(1, tamanho - sobreposicao);
  const intervalos: Intervalo[] = [];
  let inicio = 0;
  let fim = 0;
  while (fim < total) {
    fim = Math.min(total, inicio + tamanho);
    intervalos.push({ inicio, fim });
    inicio += passo;
  }
  return intervalos;
}

function calculaRelevancias(
  palavras: PalavraDocumento[],
  intervalos: Intervalo[],
  pergunta: string,
): number[] {
  const textos = intervalos.map((intervalo) =>
    juntaPalavras(palavras.slice(intervalo.inicio, intervalo.fim)),
  );
  const pontuacoes = pontuaPorPalavras(textos, pergunta);
  const maior = Math.max(...pontuacoes);
  return pontuacoes.map((pontuacao) => (maior === 0 ? 0 : pontuacao / maior));
}

function escolheIndices(relevancias: number[], quantidade: number): number[] {
  return relevancias
    .map((relevancia, indice) => ({ relevancia, indice }))
    .filter((candidato) => candidato.relevancia > 0)
    .sort((primeiro, segundo) => segundo.relevancia - primeiro.relevancia)
    .slice(0, quantidade)
    .map((candidato) => candidato.indice);
}

function localizaFato(palavras: PalavraDocumento[], fato: FatoNecessario): FatoLocalizado {
  const procuradas = fato.trecho.split(' ');
  const inicio = palavras.findIndex((_, indice) =>
    procuradas.every((procurada, posicao) => palavras[indice + posicao]?.texto === procurada),
  );
  if (inicio === -1) {
    throw new Error(`O fato "${fato.id}" não está no documento.`);
  }
  return { id: fato.id, nome: fato.nome, inicio, fim: inicio + procuradas.length };
}

function contem(intervalo: Intervalo, fato: Intervalo): boolean {
  return intervalo.inicio <= fato.inicio && intervalo.fim >= fato.fim;
}

function escolheResposta(
  respostas: RespostaPossivel[],
  encontrados: Set<string>,
): RespostaPossivel {
  const resposta = respostas.find((possivel) =>
    possivel.exige.every((fato) => encontrados.has(fato)),
  );
  if (!resposta) {
    throw new Error('O cenário precisa de uma resposta que não exija nenhum fato.');
  }
  return resposta;
}

function contaPalavras(pedacos: Pedaco[]): number {
  return pedacos.reduce((soma, pedaco) => soma + pedaco.fim - pedaco.inicio, 0);
}

function calculaPercentualUtil(escolhidos: Pedaco[], fatos: FatoLocalizado[]): number {
  const total = contaPalavras(escolhidos);
  if (total === 0) {
    return 0;
  }
  const uteis = new Set<number>();
  for (const pedaco of escolhidos) {
    for (const fato of fatos.filter((candidato) => contem(pedaco, candidato))) {
      for (let posicao = fato.inicio; posicao < fato.fim; posicao++) {
        uteis.add(posicao);
      }
    }
  }
  return Math.round((uteis.size / total) * 100);
}

function montaSecoes(
  palavras: PalavraDocumento[],
  pedacos: Pedaco[],
  fatos: FatoLocalizado[],
): SecaoFatiada[] {
  const secoes: SecaoFatiada[] = [];
  let anterior: SegmentoTexto | undefined;

  palavras.forEach((palavra, posicao) => {
    if (!secoes[palavra.secao]) {
      secoes[palavra.secao] = { indice: palavra.secao, titulo: [], corpo: [] };
    }
    const secao = secoes[palavra.secao];
    const linha = palavra.titulo ? secao.titulo : secao.corpo;
    const segmento = criaSegmento(palavra, posicao, pedacos, fatos);

    if (anterior && linha.includes(anterior) && podeJuntar(anterior, segmento)) {
      anterior.texto += ` ${segmento.texto}`;
      return;
    }
    linha.push(segmento);
    anterior = segmento;
  });

  return secoes;
}

function criaSegmento(
  palavra: PalavraDocumento,
  posicao: number,
  pedacos: Pedaco[],
  fatos: FatoLocalizado[],
): SegmentoTexto {
  const donos = pedacos.filter((pedaco) => pedaco.inicio <= posicao && pedaco.fim > posicao);
  const dono = donos[donos.length - 1];
  return {
    texto: palavra.texto,
    inicio: posicao,
    pedaco: dono.indice,
    comecaPedaco: dono.inicio === posicao,
    escolhido: donos.some((pedaco) => pedaco.escolhido),
    fato: fatos.some((fato) => fato.inicio <= posicao && fato.fim > posicao),
  };
}

function podeJuntar(anterior: SegmentoTexto, atual: SegmentoTexto): boolean {
  return (
    !atual.comecaPedaco &&
    anterior.pedaco === atual.pedaco &&
    anterior.escolhido === atual.escolhido &&
    anterior.fato === atual.fato
  );
}

function juntaPalavras(palavras: PalavraDocumento[]): string {
  return palavras.map((palavra) => palavra.texto).join(' ');
}
