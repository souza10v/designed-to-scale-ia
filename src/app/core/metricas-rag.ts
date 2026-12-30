import { Metrica, ResultadoRag } from './models';

const UTIL_BOM = 50;
const UTIL_RUIM = 25;

export function montaMetricas(resultado: ResultadoRag): Metrica[] {
  const encontrados = contaFatos(resultado);
  const total = resultado.fatos.length;

  return [
    {
      icone: 'corte',
      nome: 'Pedaços',
      valor: `${resultado.pedacos.length}`,
      quantidade: resultado.pedacos.length,
      tom: 'neutro',
    },
    {
      icone: 'texto',
      nome: 'Palavras',
      valor: `${resultado.palavrasContexto}`,
      quantidade: resultado.palavrasContexto,
      tom: 'neutro',
    },
    {
      icone: 'util',
      nome: 'Contexto útil',
      valor: `${resultado.percentualUtil}%`,
      quantidade: resultado.percentualUtil,
      tom: escolheTom(resultado.percentualUtil),
    },
    {
      icone: 'fatos',
      nome: 'Fatos',
      valor: `${encontrados} / ${total}`,
      quantidade: encontrados,
      tom: encontrados === total ? 'ok' : 'erro',
    },
  ];
}

export function escolheTom(percentual: number): Metrica['tom'] {
  if (percentual >= UTIL_BOM) {
    return 'ok';
  }
  if (percentual >= UTIL_RUIM) {
    return 'aviso';
  }
  return 'erro';
}

function contaFatos(resultado: ResultadoRag): number {
  return resultado.fatos.filter((fato) => fato.encontrado).length;
}
