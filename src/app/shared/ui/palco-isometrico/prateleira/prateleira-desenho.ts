import {
  Caixa,
  Laje,
  Ponto,
  desenhaCaixa,
  desenhaLaje,
  desloca,
  ponto,
} from '../../../../core/isometria';
import { PedidoEtiqueta } from '../etiquetas';

export interface MedidasPrateleira {
  canto: Ponto;
  passo: Ponto;
  largura: Ponto;
  vagas: number;
}

export interface ItemPrateleira {
  id: string;
  vaga: number;
  nivel: number;
  classe: 'comum' | 'enviado' | 'certo' | 'faltou' | 'fora' | 'faltou fora' | 'errado';
  etiqueta: string | null;
}

export interface ColunaDesenhada extends Caixa {
  id: string;
  classe: string;
  numero: number;
  posicaoDoNumero: string;
  meio: Ponto;
}

export interface PrateleiraDesenhada {
  laje: Laje;
  colunas: ColunaDesenhada[];
  etiquetas: PedidoEtiqueta[];
}

const ALTURA_MINIMA = 6;
const ALTURA_MAXIMA = 44;
const VAO = 0.94;

export function desenhaPrateleira(
  medidas: MedidasPrateleira,
  itens: ItemPrateleira[],
): PrateleiraDesenhada {
  return {
    laje: desenhaBase(medidas),
    colunas: itens.map((item) => desenhaColuna(medidas, item)),
    etiquetas: itens.flatMap((item) => pedeEtiqueta(medidas, item)),
  };
}

function desenhaBase({ canto, passo, largura, vagas }: MedidasPrateleira): Laje {
  const fim = desloca(canto, passo.horizontal * vagas, passo.vertical * vagas);
  const cantos = [
    desloca(canto, -12, 0),
    desloca(canto, largura.horizontal, largura.vertical - 6),
    desloca(fim, largura.horizontal + 12, largura.vertical),
    desloca(fim, 0, 6),
  ];
  return desenhaLaje(cantos, 8, 10);
}

function desenhaColuna(medidas: MedidasPrateleira, item: ItemPrateleira): ColunaDesenhada {
  const { passo, largura } = medidas;
  const comprimento = ponto(passo.horizontal * VAO, passo.vertical * VAO);
  const meio = encontraMeio(medidas, item);
  return {
    ...desenhaCaixa(encontraInicio(medidas, item), comprimento, largura, calculaAltura(item)),
    id: item.id,
    classe: `coluna ${item.classe}`,
    numero: item.vaga + 1,
    meio,
    posicaoDoNumero: `translate(${meio.horizontal} ${meio.vertical + 4})`,
  };
}

function pedeEtiqueta(medidas: MedidasPrateleira, item: ItemPrateleira): PedidoEtiqueta[] {
  if (!item.etiqueta) {
    return [];
  }
  const ancora = desloca(encontraMeio(medidas, item), 10, -6);
  return [{ id: item.id, texto: item.etiqueta, ancora }];
}

function encontraInicio({ canto, passo }: MedidasPrateleira, item: ItemPrateleira): Ponto {
  return desloca(canto, passo.horizontal * item.vaga, passo.vertical * item.vaga);
}

function encontraMeio(medidas: MedidasPrateleira, item: ItemPrateleira): Ponto {
  const { passo, largura } = medidas;
  return desloca(
    encontraInicio(medidas, item),
    (passo.horizontal + largura.horizontal) / 2,
    (passo.vertical + largura.vertical) / 2 - calculaAltura(item),
  );
}

function calculaAltura(item: ItemPrateleira): number {
  return ALTURA_MINIMA + Math.max(0, item.nivel) * ALTURA_MAXIMA;
}
