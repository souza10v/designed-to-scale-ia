import { Metrica, ResultadoVetorial } from './models';

export function montaMetricasVetoriais(resultado: ResultadoVetorial): Metrica[] {
  const maiorNota = resultado.enviados[0]?.nota ?? 0;

  return [
    {
      icone: 'corte',
      nome: 'Comparações',
      valor: `${resultado.comparacoes}`,
      quantidade: resultado.comparacoes,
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
      nome: 'Maior nota',
      valor: resultado.enviados.length > 0 ? formataNota(maiorNota) : '–',
      quantidade: maiorNota,
      tom: 'neutro',
    },
    montaMetricaDoTrecho(resultado),
  ];
}

export function formataNota(nota: number): string {
  return nota.toFixed(2).replace('.', ',');
}

function montaMetricaDoTrecho(resultado: ResultadoVetorial): Metrica {
  const comum = {
    icone: 'fatos',
    nome: 'Trecho certo',
    quantidade: resultado.encontrados,
  } as const;
  if (resultado.pergunta.necessarios.length === 0) {
    return { ...comum, valor: 'não existe', tom: 'neutro' };
  }
  const encontrou = resultado.encontrados === resultado.pergunta.necessarios.length;
  return { ...comum, valor: encontrou ? 'chegou' : 'faltou', tom: encontrou ? 'ok' : 'erro' };
}
