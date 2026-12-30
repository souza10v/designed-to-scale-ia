import {
  CenarioCitacoes,
  Conferencia,
  ConfiguracaoCitacoes,
  FraseConferida,
  FraseDoModelo,
  PerguntaCitada,
  RespostaPossivel,
  ResultadoCitacoes,
  TrechoVetorial,
} from './models';

export function simulaCitacoes(
  cenario: CenarioCitacoes,
  configuracao: ConfiguracaoCitacoes,
): ResultadoCitacoes {
  const pergunta = encontraPergunta(cenario, configuracao.pergunta);
  const enviados = pergunta.enviados.map((id) => encontraTrecho(cenario, id));
  const comFonte = configuracao.instrucao !== 'livre';
  const conferencia = comFonte ? configuracao.conferencia : 'nenhuma';

  const frases = pergunta.frases
    .filter((frase) => configuracao.instrucao !== 'recusar' || !frase.chute)
    .map((frase) => confereFrase(frase, enviados, conferencia));

  return {
    pergunta,
    enviados,
    frases,
    comFonte,
    resposta: montaResposta(pergunta, frases, configuracao.instrucao === 'recusar', comFonte),
  };
}

export function contemCitacao(texto: string, citacao: string): boolean {
  return simplifica(texto).includes(simplifica(citacao));
}

function encontraPergunta(cenario: CenarioCitacoes, id: string): PerguntaCitada {
  const pergunta = cenario.perguntas.find((candidata) => candidata.id === id);
  if (!pergunta) {
    throw new Error(`A pergunta "${id}" não está no cenário.`);
  }
  return pergunta;
}

function encontraTrecho(cenario: CenarioCitacoes, id: string): TrechoVetorial {
  const trecho = cenario.trechos.find((candidato) => candidato.id === id);
  if (!trecho) {
    throw new Error(`O trecho "${id}" não está no cenário.`);
  }
  return trecho;
}

function confereFrase(
  frase: FraseDoModelo,
  enviados: TrechoVetorial[],
  conferencia: Conferencia,
): FraseConferida {
  const indice = enviados.findIndex((trecho) => trecho.id === frase.fonte);
  if (indice === -1) {
    throw new Error(`A frase "${frase.id}" cita um trecho que não foi enviado.`);
  }
  const trechoDaFonte = enviados[indice];
  const citacaoExiste = contemCitacao(trechoDaFonte.texto, frase.citacao);
  const barrada = !passaNaConferencia(frase, citacaoExiste, conferencia);
  const refeita = barrada && conferencia === 'sentido' ? frase.refeita : undefined;

  return {
    frase,
    texto: refeita ?? frase.texto,
    numeroDaFonte: indice + 1,
    trechoDaFonte,
    citacaoExiste,
    barrada,
    mostrada: !barrada || refeita !== undefined,
    verdadeira: frase.verdadeira || refeita !== undefined,
  };
}

function passaNaConferencia(
  frase: FraseDoModelo,
  citacaoExiste: boolean,
  conferencia: Conferencia,
): boolean {
  if (conferencia === 'citacao') {
    return citacaoExiste;
  }
  if (conferencia === 'sentido') {
    return frase.sustentada;
  }
  return true;
}

function montaResposta(
  pergunta: PerguntaCitada,
  frases: FraseConferida[],
  podeRecusar: boolean,
  comFonte: boolean,
): RespostaPossivel {
  const mostradas = frases.filter((conferida) => conferida.mostrada);
  if (mostradas.length === 0) {
    return {
      exige: [],
      situacao: pergunta.temResposta ? 'vazia' : 'certa',
      texto: pergunta.semFrases,
    };
  }

  const temErro = mostradas.some((conferida) => !conferida.verdadeira);
  const avisaLacuna = podeRecusar || frases.some((conferida) => conferida.barrada);
  const partes = mostradas.map((conferida) =>
    comFonte ? `${conferida.texto} [${conferida.numeroDaFonte}]` : conferida.texto,
  );
  if (pergunta.lacuna && avisaLacuna && !temErro) {
    partes.push(pergunta.lacuna);
  }
  return { exige: [], situacao: temErro ? 'errada' : 'certa', texto: partes.join(' ') };
}

function simplifica(texto: string): string {
  return texto.toLowerCase().replace(/\s+/g, ' ').trim();
}
