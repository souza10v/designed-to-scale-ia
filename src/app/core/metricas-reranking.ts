import { Metrica, ResultadoReranking } from './models';

export function montaMetricasReranking(resultado: ResultadoReranking): Metrica[] {
  return [
    {
      icone: 'corte',
      nome: 'Releituras',
      valor: `${resultado.leituras}`,
      quantidade: resultado.leituras,
      tom: 'neutro',
    },
    {
      icone: 'texto',
      nome: 'Enviados',
      valor: `${resultado.enviados.length}`,
      quantidade: resultado.enviados.length,
      tom: 'neutro',
    },
    montaLugar(resultado),
    montaChegada(resultado),
  ];
}

function montaLugar(resultado: ResultadoReranking): Metrica {
  const comum = { icone: 'util', nome: 'Lugar do certo' } as const;
  const { certo, leituras } = resultado;
  if (!certo) {
    return { ...comum, valor: 'não existe', quantidade: 0, tom: 'neutro' };
  }
  if (certo.lugarFinal === null) {
    return {
      ...comum,
      valor: `${certo.lugarNaBusca}º → fora`,
      valorCurto: 'fora',
      quantidade: -Infinity,
      tom: 'erro',
    };
  }
  return {
    ...comum,
    valor:
      leituras > 0 ? `${certo.lugarNaBusca}º → ${certo.lugarFinal}º` : `${certo.lugarNaBusca}º`,
    valorCurto: `${certo.lugarFinal}º`,
    quantidade: -certo.lugarFinal,
    tom: certo.lugarFinal === 1 ? 'ok' : 'erro',
  };
}

function montaChegada(resultado: ResultadoReranking): Metrica {
  const comum = { icone: 'fatos', nome: 'Trecho certo' } as const;
  if (!resultado.certo) {
    return { ...comum, valor: 'não existe', quantidade: 0, tom: 'neutro' };
  }
  const chegou = resultado.certo.enviado;
  return {
    ...comum,
    valor: chegou ? 'chegou' : 'faltou',
    quantidade: chegou ? 1 : 0,
    tom: chegou ? 'ok' : 'erro',
  };
}
