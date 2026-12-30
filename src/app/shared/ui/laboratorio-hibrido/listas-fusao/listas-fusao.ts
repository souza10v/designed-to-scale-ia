import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import {
  Caixa,
  Ponto,
  desenhaCaixa,
  desenhaLaje,
  desloca,
  ponto,
} from '../../../../core/isometria';
import {
  CenarioVetorial,
  Colocacao,
  ResultadoHibrido,
  TrechoFundido,
} from '../../../../core/models';
import { observaTelaEstreita } from '../../../../core/tela-estreita';
import { CENA_FUSAO_ESTREITA, CENA_FUSAO_LARGA } from '../../palco-isometrico/cenas';
import { EtiquetaIsometrica } from '../../palco-isometrico/etiqueta-isometrica/etiqueta-isometrica';
import { PedidoEtiqueta, distribuiEtiquetas } from '../../palco-isometrico/etiquetas';
import { PalcoIsometrico } from '../../palco-isometrico/palco-isometrico';

interface Coluna extends Caixa {
  id: string;
  posicao: number;
  classe: string;
  numero: string;
  etiqueta: PedidoEtiqueta | null;
}

interface Medidas {
  palavras: Ponto;
  significado: Ponto;
  passo: Ponto;
  largura: Ponto;
  nomeSignificado: Ponto;
  atalho: string | null;
}

interface ItemDaLista {
  fundido: TrechoFundido;
  colocacao: Colocacao;
}

const COLUNAS = 6;
const ALTURA_MINIMA = 6;
const ALTURA_MAXIMA = 44;
const VAO = 0.94;

const MEDIDAS_LARGAS: Medidas = {
  palavras: ponto(265, 205),
  significado: ponto(395, 100),
  passo: ponto(30, 15),
  largura: ponto(56, -28),
  nomeSignificado: ponto(694, 176),
  atalho: 'M215 240L444 125.500',
};
const MEDIDAS_ESTREITAS: Medidas = {
  palavras: ponto(8, 186),
  significado: ponto(186, 186),
  passo: ponto(22, 11),
  largura: ponto(48, -24),
  nomeSignificado: ponto(322, 278),
  atalho: null,
};

@Component({
  selector: 'app-listas-fusao',
  imports: [EtiquetaIsometrica, PalcoIsometrico],
  templateUrl: './listas-fusao.html',
  styleUrl: './listas-fusao.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListasFusao {
  readonly cenario = input.required<CenarioVetorial>();
  readonly resultado = input.required<ResultadoHibrido>();
  readonly pausado = input(false);
  readonly execucao = input(0);

  private readonly estreita = observaTelaEstreita();

  protected readonly cena = computed(() =>
    this.estreita() ? CENA_FUSAO_ESTREITA : CENA_FUSAO_LARGA,
  );
  protected readonly medidas = computed(() =>
    this.estreita() ? MEDIDAS_ESTREITAS : MEDIDAS_LARGAS,
  );
  protected readonly listas = computed(() => [
    this.montaLista('significado', this.medidas().significado),
    this.montaLista('palavras', this.medidas().palavras),
  ]);
  protected readonly etiquetas = computed(() =>
    distribuiEtiquetas(
      this.listas()
        .flatMap((lista) => lista.colunas)
        .flatMap((coluna) => coluna.etiqueta ?? []),
      this.cena().largura,
    ),
  );
  protected readonly descricao = computed(() => this.descreve(this.resultado()));

  private montaLista(nome: 'palavras' | 'significado', canto: Ponto) {
    const itens = this.resultado()
      .trechos.flatMap((fundido): ItemDaLista[] => {
        const colocacao = fundido[nome];
        return colocacao && colocacao.posicao <= COLUNAS ? [{ fundido, colocacao }] : [];
      })
      .sort((primeiro, segundo) => primeiro.colocacao.posicao - segundo.colocacao.posicao);
    const maior = Math.max(1, ...itens.map((item) => item.colocacao.nota));

    return {
      nome,
      laje: this.desenhaBase(canto),
      colunas: itens.map((item) => this.desenhaColuna(nome, canto, item, maior)),
    };
  }

  private desenhaBase(canto: Ponto) {
    const { passo, largura } = this.medidas();
    const fim = desloca(canto, passo.horizontal * COLUNAS, passo.vertical * COLUNAS);
    const cantos = [
      desloca(canto, -12, 0),
      desloca(canto, largura.horizontal, largura.vertical - 6),
      desloca(fim, largura.horizontal + 12, largura.vertical),
      desloca(fim, 0, 6),
    ];
    return desenhaLaje(cantos, 8, 10);
  }

  private desenhaColuna(
    nome: string,
    canto: Ponto,
    { fundido, colocacao }: ItemDaLista,
    maior: number,
  ): Coluna {
    const { passo, largura } = this.medidas();
    const avanco = colocacao.posicao - 1;
    const inicio = desloca(canto, passo.horizontal * avanco, passo.vertical * avanco);
    const altura = ALTURA_MINIMA + (Math.max(0, colocacao.nota) / maior) * ALTURA_MAXIMA;
    const meio = desloca(
      inicio,
      (passo.horizontal + largura.horizontal) / 2,
      (passo.vertical + largura.vertical) / 2 - altura,
    );
    const destacada = fundido.enviado || fundido.necessario;

    return {
      ...desenhaCaixa(inicio, ponto(passo.horizontal * VAO, passo.vertical * VAO), largura, altura),
      id: `${nome}-${fundido.trecho.id}`,
      posicao: colocacao.posicao,
      classe: `coluna ${this.escolheClasse(fundido, colocacao)}`,
      numero: `translate(${meio.horizontal} ${meio.vertical + 4})`,
      etiqueta: destacada
        ? {
            id: `${nome}-${fundido.trecho.id}`,
            texto: `${fundido.trecho.rotulo} ${colocacao.posicao}º`,
            ancora: desloca(meio, 10, -6),
          }
        : null,
    };
  }

  private escolheClasse(fundido: TrechoFundido, colocacao: Colocacao): string {
    if (!colocacao.candidato) {
      return fundido.necessario ? 'faltou fora' : 'fora';
    }
    if (fundido.enviado) {
      return fundido.necessario ? 'certo' : 'enviado';
    }
    return fundido.necessario ? 'faltou' : 'comum';
  }

  private descreve(resultado: ResultadoHibrido): string {
    const enviados = resultado.enviados.map((fundido) => fundido.trecho.rotulo).join(', ');
    const certo =
      resultado.posicaoDoCerto === null
        ? 'O trecho certo não ficou entre os candidatos.'
        : `O trecho certo ficou em ${resultado.posicaoDoCerto}º lugar.`;
    return (
      `Duas listas, por palavras e por significado, se juntam em ${resultado.candidatos} ` +
      `candidatos. Enviados ao modelo: ${enviados}. ${certo}`
    );
  }
}
