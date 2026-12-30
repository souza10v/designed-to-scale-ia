import { Ponto, ponto } from '../../../core/isometria';

export interface PedidoEtiqueta {
  id: string;
  texto: string;
  ancora: Ponto;
}

export interface EtiquetaPosicionada extends PedidoEtiqueta {
  centro: Ponto;
}

const LARGURA_DO_CARACTERE = 7.3;
const FOLGA = 20;
const ALTURA = 24;
const RESPIRO = 3;

export function medeEtiqueta(linhas: string[]): number {
  const maior = Math.max(...linhas.map((linha) => linha.length));
  return maior * LARGURA_DO_CARACTERE + FOLGA;
}

export function distribuiEtiquetas(
  pedidos: PedidoEtiqueta[],
  larguraDaCena: number,
): EtiquetaPosicionada[] {
  const colocadas: EtiquetaPosicionada[] = [];
  for (const pedido of pedidos) {
    const margem = medeEtiqueta([pedido.texto]) / 2 + 2;
    const horizontal = Math.min(Math.max(pedido.ancora.horizontal, margem), larguraDaCena - margem);
    const etiqueta = { ...pedido, centro: ponto(horizontal, pedido.ancora.vertical - ALTURA) };
    while (colocadas.some((outra) => encosta(outra, etiqueta))) {
      etiqueta.centro = ponto(horizontal, etiqueta.centro.vertical - 4);
    }
    colocadas.push(etiqueta);
  }
  return colocadas.reverse();
}

function encosta(primeira: EtiquetaPosicionada, segunda: EtiquetaPosicionada): boolean {
  const larguras = medeEtiqueta([primeira.texto]) + medeEtiqueta([segunda.texto]);
  const distanciaHorizontal = Math.abs(primeira.centro.horizontal - segunda.centro.horizontal);
  const distanciaVertical = Math.abs(primeira.centro.vertical - segunda.centro.vertical);
  return distanciaHorizontal < larguras / 2 + RESPIRO && distanciaVertical < ALTURA + RESPIRO;
}
