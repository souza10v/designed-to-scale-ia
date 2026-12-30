export interface Ponto {
  horizontal: number;
  vertical: number;
}

export interface Caixa {
  tampa: string;
  frente: string;
  lado: string;
}

export interface Laje {
  tampa: string;
  sombra: string;
}

export function ponto(horizontal: number, vertical: number): Ponto {
  return { horizontal, vertical };
}

export function desloca(origem: Ponto, horizontal: number, vertical: number): Ponto {
  return ponto(origem.horizontal + horizontal, origem.vertical + vertical);
}

export function interpola(inicio: Ponto, fim: Ponto, fracao: number): Ponto {
  return ponto(
    inicio.horizontal + (fim.horizontal - inicio.horizontal) * fracao,
    inicio.vertical + (fim.vertical - inicio.vertical) * fracao,
  );
}

export function tracaPoligono(pontos: Ponto[]): string {
  return `M${pontos.map(escreve).join('L')}Z`;
}

export function tracaPoligonoArredondado(pontos: Ponto[], raio: number): string {
  const trechos = pontos.map((vertice, indice) => {
    const anterior = pontos[(indice + pontos.length - 1) % pontos.length];
    const seguinte = pontos[(indice + 1) % pontos.length];
    const entrada = aproxima(vertice, anterior, raio);
    const saida = aproxima(vertice, seguinte, raio);
    const comando = indice === 0 ? 'M' : 'L';
    return `${comando}${escreve(entrada)}Q${escreve(vertice)} ${escreve(saida)}`;
  });
  return `${trechos.join('')}Z`;
}

export function tracaLinhaArredondada(pontos: Ponto[], raio: number): string {
  const trechos = pontos.map((vertice, indice) => {
    if (indice === 0) {
      return `M${escreve(vertice)}`;
    }
    if (indice === pontos.length - 1) {
      return `L${escreve(vertice)}`;
    }
    const entrada = aproxima(vertice, pontos[indice - 1], raio);
    const saida = aproxima(vertice, pontos[indice + 1], raio);
    return `L${escreve(entrada)}Q${escreve(vertice)} ${escreve(saida)}`;
  });
  return trechos.join('');
}

export function desenhaLaje(cantos: Ponto[], espessura: number, raio: number): Laje {
  const abaixo = cantos.map((canto) => desloca(canto, 0, espessura));
  return {
    tampa: tracaPoligonoArredondado(cantos, raio),
    sombra: tracaPoligonoArredondado(abaixo, raio),
  };
}

export function desenhaCaixa(canto: Ponto, aoLongo: Ponto, atraves: Ponto, altura: number): Caixa {
  const base = (longo: number, largo: number, acima: number) =>
    desloca(
      canto,
      aoLongo.horizontal * longo + atraves.horizontal * largo,
      aoLongo.vertical * longo + atraves.vertical * largo - acima,
    );
  return {
    tampa: tracaPoligono([
      base(0, 0, altura),
      base(0, 1, altura),
      base(1, 1, altura),
      base(1, 0, altura),
    ]),
    frente: tracaPoligono([base(0, 0, altura), base(1, 0, altura), base(1, 0, 0), base(0, 0, 0)]),
    lado: tracaPoligono([base(1, 0, altura), base(1, 1, altura), base(1, 1, 0), base(1, 0, 0)]),
  };
}

function aproxima(origem: Ponto, destino: Ponto, distancia: number): Ponto {
  const comprimento = Math.hypot(
    destino.horizontal - origem.horizontal,
    destino.vertical - origem.vertical,
  );
  return interpola(origem, destino, Math.min(0.5, distancia / comprimento));
}

function escreve(local: Ponto): string {
  return `${arredonda(local.horizontal)} ${arredonda(local.vertical)}`;
}

function arredonda(valor: number): number {
  return Math.round(valor * 10) / 10;
}
