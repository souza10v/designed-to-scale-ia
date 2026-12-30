const TAMANHO_DO_RADICAL = 5;
const SATURACAO = 1.2;
const PESO_DO_COMPRIMENTO = 0.75;

const PALAVRAS_IGNORADAS = new Set(
  (
    'a o as os um uma de do da dos das em no na nos nas por para com sem e ou que se ' +
    'ao aos ate eu tenho mesmo mas nao sao qual quanto'
  ).split(' '),
);

export function pontuaPorPalavras(textos: string[], pergunta: string): number[] {
  const termosPergunta = [...new Set(extraiTermos(pergunta))];
  const termosPorTexto = textos.map((texto) => extraiTermos(texto));
  const totalDeTermos = termosPorTexto.reduce((soma, termos) => soma + termos.length, 0);
  const comprimentoMedio = totalDeTermos / textos.length;

  return termosPorTexto.map((termos) => {
    const proporcao = termos.length / comprimentoMedio;
    const correcao = 1 - PESO_DO_COMPRIMENTO + PESO_DO_COMPRIMENTO * proporcao;
    return termosPergunta.reduce((soma, termoPergunta) => {
      const frequencia = termos.filter((termo) => termo === termoPergunta).length;
      const raridade = calculaRaridade(termoPergunta, termosPorTexto);
      const peso = (frequencia * (SATURACAO + 1)) / (frequencia + SATURACAO * correcao);
      return soma + raridade * peso;
    }, 0);
  });
}

function calculaRaridade(termoPergunta: string, termosPorTexto: string[][]): number {
  const total = termosPorTexto.length;
  const presentes = termosPorTexto.filter((termos) => termos.includes(termoPergunta)).length;
  return Math.log(1 + (total - presentes + 0.5) / (presentes + 0.5));
}

function extraiTermos(texto: string): string[] {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-z0-9]+/)
    .filter((termo) => termo !== '' && !PALAVRAS_IGNORADAS.has(termo))
    .map((termo) => termo.slice(0, TAMANHO_DO_RADICAL));
}
