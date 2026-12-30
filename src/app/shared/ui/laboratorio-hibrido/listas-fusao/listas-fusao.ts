import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Ponto, ponto } from '../../../../core/isometria';
import {
  CenarioVetorial,
  Colocacao,
  ResultadoHibrido,
  TrechoFundido,
} from '../../../../core/models';
import { observaTelaEstreita } from '../../../../core/tela-estreita';
import { CENA_FUSAO_ESTREITA, CENA_FUSAO_LARGA } from '../../palco-isometrico/cenas';
import { EtiquetaIsometrica } from '../../palco-isometrico/etiqueta-isometrica/etiqueta-isometrica';
import { EtiquetasAncoradas } from '../../palco-isometrico/etiquetas-ancoradas/etiquetas-ancoradas';
import { distribuiEtiquetas } from '../../palco-isometrico/etiquetas';
import { PalcoIsometrico } from '../../palco-isometrico/palco-isometrico';
import { Prateleira } from '../../palco-isometrico/prateleira/prateleira';
import {
  ItemPrateleira,
  desenhaPrateleira,
} from '../../palco-isometrico/prateleira/prateleira-desenho';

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
  imports: [EtiquetaIsometrica, EtiquetasAncoradas, PalcoIsometrico, Prateleira],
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
      this.listas().flatMap((lista) => lista.desenho.etiquetas),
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

    const { passo, largura } = this.medidas();
    const colunas = itens.map((item) => this.montaItem(nome, item, maior));
    return {
      nome,
      desenho: desenhaPrateleira({ canto, passo, largura, vagas: COLUNAS }, colunas),
    };
  }

  private montaItem(
    nome: string,
    { fundido, colocacao }: ItemDaLista,
    maior: number,
  ): ItemPrateleira {
    const destacado = fundido.enviado || fundido.necessario;
    return {
      id: `${nome}-${fundido.trecho.id}`,
      vaga: colocacao.posicao - 1,
      nivel: colocacao.nota / maior,
      classe: this.escolheClasse(fundido, colocacao),
      etiqueta: destacado ? `${fundido.trecho.rotulo} ${colocacao.posicao}º` : null,
    };
  }

  private escolheClasse(fundido: TrechoFundido, colocacao: Colocacao): ItemPrateleira['classe'] {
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
