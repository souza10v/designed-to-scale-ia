import { Ponto, ponto } from '../../../core/isometria';

export interface CaminhoExtra {
  nome: 'pergunta' | 'pedaco';
  pontos: Ponto[];
}

export interface Cena {
  largura: number;
  altura: number;
  busca: Ponto;
  modelo: Ponto;
  pessoas: Ponto | null;
  pergunta: Ponto;
  nomeColecao: Ponto;
  contextoUtil: Ponto;
  caminhoPergunta: Ponto[];
  caminhoBusca: Ponto[];
  caminhoPedacos: Ponto[];
  caminhoResposta: Ponto[] | null;
  caminhosExtras?: CaminhoExtra[];
}

export const CENA_FITA_LARGA: Cena = {
  largura: 800,
  altura: 512,
  busca: ponto(285, 318),
  modelo: ponto(655, 385),
  pessoas: ponto(122, 398),
  pergunta: ponto(134, 250),
  nomeColecao: ponto(338, 194),
  contextoUtil: ponto(655, 458),
  caminhoPergunta: [ponto(186, 367), ponto(236, 342)],
  caminhoBusca: [ponto(343, 289), ponto(494, 213)],
  caminhoPedacos: [ponto(654, 250), ponto(728, 287), ponto(676, 334)],
  caminhoResposta: [ponto(592, 398), ponto(549, 419)],
};

export const CENA_FITA_ESTREITA: Cena = {
  largura: 380,
  altura: 470,
  busca: ponto(88, 296),
  modelo: ponto(312, 356),
  pessoas: null,
  pergunta: ponto(132, 414),
  nomeColecao: ponto(88, 190),
  contextoUtil: ponto(308, 454),
  caminhoPergunta: [ponto(88, 393), ponto(88, 354)],
  caminhoBusca: [ponto(146, 267), ponto(212, 212)],
  caminhoPedacos: [ponto(312, 232), ponto(312, 300)],
  caminhoResposta: null,
};

export const CENA_MAPA_LARGA: Cena = {
  ...CENA_FITA_LARGA,
  nomeColecao: ponto(322, 222),
  caminhoBusca: [ponto(343, 289), ponto(437, 242)],
  caminhoPedacos: [ponto(672, 222), ponto(672, 332)],
};

export const CENA_MAPA_ESTREITA: Cena = {
  ...CENA_FITA_ESTREITA,
  altura: 486,
  busca: ponto(88, 312),
  modelo: ponto(312, 372),
  pergunta: ponto(132, 430),
  nomeColecao: ponto(200, 270),
  contextoUtil: ponto(308, 470),
  caminhoPergunta: [ponto(88, 409), ponto(88, 370)],
  caminhoBusca: [ponto(88, 256), ponto(88, 200)],
  caminhoPedacos: [ponto(312, 190), ponto(312, 316)],
};

export const CENA_FUSAO_LARGA: Cena = {
  ...CENA_FITA_LARGA,
  busca: ponto(600, 297),
  modelo: ponto(712, 412),
  pergunta: ponto(130, 252),
  nomeColecao: ponto(312, 262),
  contextoUtil: ponto(712, 486),
  caminhoPergunta: [ponto(172, 372), ponto(383, 267)],
  caminhoBusca: [ponto(499, 268), ponto(541, 289)],
  caminhoPedacos: [ponto(642, 334), ponto(698, 362)],
  caminhoResposta: [ponto(653, 395), ponto(604, 419), ponto(549, 419)],
  caminhosExtras: [{ nome: 'pergunta', pontos: [ponto(602, 182), ponto(602, 241)] }],
};

export const CENA_FUSAO_ESTREITA: Cena = {
  ...CENA_FITA_ESTREITA,
  altura: 536,
  busca: ponto(110, 386),
  modelo: ponto(316, 461),
  pergunta: ponto(190, 26),
  nomeColecao: ponto(52, 244),
  contextoUtil: ponto(308, 522),
  caminhoPergunta: [ponto(120, 48), ponto(120, 154)],
  caminhoBusca: [ponto(110, 242), ponto(110, 330)],
  caminhoPedacos: [ponto(169, 401), ponto(255, 444)],
  caminhosExtras: [
    { nome: 'pergunta', pontos: [ponto(290, 48), ponto(290, 148)] },
    { nome: 'pergunta', pontos: [ponto(250, 224), ponto(250, 326), ponto(170, 366)] },
  ],
};

export const CENA_RERANKING_LARGA: Cena = {
  ...CENA_FITA_LARGA,
  busca: ponto(470, 110),
  pergunta: ponto(132, 268),
  nomeColecao: ponto(470, 318),
  caminhoPergunta: [ponto(180, 370), ponto(368, 276)],
  caminhoBusca: [ponto(304, 189), ponto(411, 135)],
  caminhoPedacos: [ponto(655, 266), ponto(655, 331)],
  caminhosExtras: [{ nome: 'pedaco', pontos: [ponto(499, 150), ponto(553, 177)] }],
};

export const CENA_RERANKING_ESTREITA: Cena = {
  ...CENA_FITA_ESTREITA,
  altura: 566,
  busca: ponto(88, 346),
  modelo: ponto(110, 500),
  pergunta: ponto(190, 26),
  nomeColecao: ponto(306, 152),
  caminhoPergunta: [ponto(150, 48), ponto(150, 112)],
  caminhoBusca: [ponto(88, 196), ponto(88, 290)],
  caminhoPedacos: [ponto(250, 398), ponto(250, 500), ponto(170, 500)],
  caminhosExtras: [{ nome: 'pedaco', pontos: [ponto(147, 326), ponto(190, 340)] }],
};

export const CENA_CITACOES_LARGA: Cena = {
  ...CENA_FITA_LARGA,
  nomeColecao: ponto(172, 130),
  caminhoBusca: [ponto(343, 289), ponto(488, 217)],
  caminhosExtras: [{ nome: 'pedaco', pontos: [ponto(285, 128), ponto(285, 262)] }],
};

export const CENA_CITACOES_ESTREITA: Cena = {
  ...CENA_FITA_ESTREITA,
  altura: 494,
  busca: ponto(88, 330),
  modelo: ponto(312, 420),
  pergunta: ponto(122, 440),
  nomeColecao: ponto(74, 28),
  caminhoPergunta: [ponto(88, 418), ponto(88, 390)],
  caminhoBusca: [ponto(147, 330), ponto(240, 330), ponto(240, 206)],
  caminhoPedacos: [ponto(300, 236), ponto(300, 362)],
  caminhosExtras: [{ nome: 'pedaco', pontos: [ponto(88, 198), ponto(88, 274)] }],
};
