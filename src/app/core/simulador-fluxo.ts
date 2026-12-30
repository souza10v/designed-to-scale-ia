import { CenarioFluxo, ConfiguracaoFluxo, EstadoFluxo } from './models';

export function resolveEstado(cenario: CenarioFluxo, configuracao: ConfiguracaoFluxo): EstadoFluxo {
  const estado = cenario.estados.find((candidato) =>
    Object.entries(candidato.quando).every(([chave, valor]) => configuracao[chave] === valor),
  );
  if (!estado) {
    throw new Error(`Nenhum resultado para ${JSON.stringify(configuracao)}.`);
  }
  return estado;
}
