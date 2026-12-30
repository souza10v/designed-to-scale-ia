import { Metrica, ResultadoCitacoes } from './models';

export function montaMetricasCitacoes(resultado: ResultadoCitacoes): Metrica[] {
  const mostradas = resultado.frases.filter((conferida) => conferida.mostrada);
  const barradas = resultado.frases.filter((conferida) => conferida.barrada).length;
  const erradas = mostradas.filter((conferida) => !conferida.verdadeira).length;

  return [
    {
      icone: 'texto',
      nome: 'Frases na tela',
      valor: `${mostradas.length}`,
      quantidade: mostradas.length,
      tom: 'neutro',
    },
    {
      icone: 'util',
      nome: 'Com fonte',
      valor: resultado.comFonte ? 'sim' : 'não',
      quantidade: resultado.comFonte ? 1 : 0,
      tom: resultado.comFonte ? 'ok' : 'erro',
    },
    {
      icone: 'corte',
      nome: 'Barradas',
      valor: `${barradas}`,
      quantidade: barradas,
      tom: 'neutro',
    },
    {
      icone: 'fatos',
      nome: 'Erradas na tela',
      valor: `${erradas}`,
      quantidade: -erradas,
      tom: erradas === 0 ? 'ok' : 'erro',
    },
  ];
}
