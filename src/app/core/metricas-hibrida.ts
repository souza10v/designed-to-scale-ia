import { Metrica, ResultadoHibrido } from './models';

export function montaMetricasHibridas(resultado: ResultadoHibrido): Metrica[] {
  const chegou = resultado.enviados.some((fundido) => fundido.necessario);
  const posicao = resultado.posicaoDoCerto;

  return [
    {
      icone: 'corte',
      nome: 'Candidatos',
      valor: `${resultado.candidatos}`,
      quantidade: resultado.candidatos,
      tom: 'neutro',
    },
    {
      icone: 'texto',
      nome: 'Enviados',
      valor: `${resultado.enviados.length}`,
      quantidade: resultado.enviados.length,
      tom: 'neutro',
    },
    {
      icone: 'util',
      nome: 'Lugar do certo',
      valor: posicao === null ? 'fora' : `${posicao}º`,
      quantidade: posicao === null ? -Infinity : -posicao,
      tom: posicao === 1 ? 'ok' : 'erro',
    },
    {
      icone: 'fatos',
      nome: 'Trecho certo',
      valor: chegou ? 'chegou' : 'faltou',
      quantidade: chegou ? 1 : 0,
      tom: chegou ? 'ok' : 'erro',
    },
  ];
}
