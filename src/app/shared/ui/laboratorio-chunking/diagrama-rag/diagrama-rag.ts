import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import {
  Ponto,
  desenhaLaje,
  desloca,
  interpola,
  ponto,
  tracaPoligono,
} from '../../../../core/isometria';
import { escolheTom } from '../../../../core/metricas-rag';
import { CenarioRag, Medidor, Pedaco, ResultadoRag } from '../../../../core/models';
import { observaTelaEstreita } from '../../../../core/tela-estreita';
import { CENA_FITA_ESTREITA, CENA_FITA_LARGA } from '../../palco-isometrico/cenas';
import { EtiquetaIsometrica } from '../../palco-isometrico/etiqueta-isometrica/etiqueta-isometrica';
import { distribuiEtiquetas } from '../../palco-isometrico/etiquetas';
import { PalcoIsometrico } from '../../palco-isometrico/palco-isometrico';

interface FatiaDesenhada {
  indice: number;
  numero: number;
  classe: string;
  tampa: string;
  frente: string;
  lado: string;
  repetido: string | null;
  posicaoNumero: string | null;
}

interface Fita {
  inicio: Ponto;
  fim: Ponto;
}

const FITA_LARGA: Fita = { inicio: ponto(330, 130), fim: ponto(610, 270) };
const FITA_ESTREITA: Fita = { inicio: ponto(16, 112), fim: ponto(266, 237) };
const LARGURA_DA_FITA = ponto(84, -42);
const ESPESSURA = 9;
const ALTURA_MAXIMA = 44;
const MENOR_VAO_COM_NUMERO = 15;

@Component({
  selector: 'app-diagrama-rag',
  imports: [EtiquetaIsometrica, PalcoIsometrico],
  templateUrl: './diagrama-rag.html',
  styleUrl: './diagrama-rag.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DiagramaRag {
  readonly cenario = input.required<CenarioRag>();
  readonly resultado = input.required<ResultadoRag>();
  readonly pausado = input(false);
  readonly execucao = input(0);

  private readonly estreita = observaTelaEstreita();
  private readonly fita = computed(() => (this.estreita() ? FITA_ESTREITA : FITA_LARGA));

  protected readonly cena = computed(() =>
    this.estreita() ? CENA_FITA_ESTREITA : CENA_FITA_LARGA,
  );
  protected readonly base = computed(() => this.desenhaBase(this.fita()));
  protected readonly fatias = computed(() => this.desenhaFatias(this.resultado().pedacos));
  protected readonly etiquetas = computed(() => this.posicionaEtiquetas(this.resultado().pedacos));
  protected readonly medidor = computed((): Medidor => {
    const percentual = this.resultado().percentualUtil;
    return {
      rotulo: 'útil',
      percentual,
      valor: `${percentual}%`,
      tom: escolheTom(percentual),
    };
  });
  protected readonly descricao = computed(() => this.descreve(this.resultado()));

  private desenhaFatias(pedacos: readonly Pedaco[]): FatiaDesenhada[] {
    const total = pedacos[pedacos.length - 1].fim;

    return pedacos.map((pedaco, indice) => {
      const seguinte = pedacos[indice + 1];
      const anterior = pedacos[indice - 1];
      const inicio = pedaco.inicio / total;
      const fim = (seguinte?.inicio ?? pedaco.fim) / total - 0.004;
      const altura = this.calculaAltura(pedaco);
      const vao = (fim - inicio) * (this.fita().fim.horizontal - this.fita().inicio.horizontal);
      const temRepeticao = anterior !== undefined && anterior.fim > pedaco.inicio;

      return {
        indice,
        numero: indice + 1,
        classe: this.escolheClasse(pedaco),
        tampa: this.tracaTampa(inicio, fim, altura),
        frente: tracaPoligono([
          this.localiza(inicio, 0, altura),
          this.localiza(fim, 0, altura),
          this.localiza(fim, 0, 0),
          this.localiza(inicio, 0, 0),
        ]),
        lado: tracaPoligono([
          this.localiza(fim, 0, altura),
          this.localiza(fim, 1, altura),
          this.localiza(fim, 1, 0),
          this.localiza(fim, 0, 0),
        ]),
        repetido: temRepeticao
          ? this.tracaTampa(inicio, Math.min(fim, anterior.fim / total), altura)
          : null,
        posicaoNumero:
          vao >= MENOR_VAO_COM_NUMERO ? this.posicionaNumero(inicio, fim, altura) : null,
      };
    });
  }

  private escolheClasse(pedaco: Pedaco): string {
    if (!pedaco.escolhido) {
      return 'comum';
    }
    return pedaco.fatos.length > 0 ? 'completo' : 'enviado';
  }

  private calculaAltura(pedaco: Pedaco): number {
    return ESPESSURA + pedaco.relevancia * ALTURA_MAXIMA;
  }

  private localiza(aoLongo: number, atraves: number, altura: number): Ponto {
    const naBorda = interpola(this.fita().inicio, this.fita().fim, aoLongo);
    return desloca(
      naBorda,
      LARGURA_DA_FITA.horizontal * atraves,
      LARGURA_DA_FITA.vertical * atraves - altura,
    );
  }

  private tracaTampa(inicio: number, fim: number, altura: number): string {
    return tracaPoligono([
      this.localiza(inicio, 0, altura),
      this.localiza(inicio, 1, altura),
      this.localiza(fim, 1, altura),
      this.localiza(fim, 0, altura),
    ]);
  }

  private posicionaNumero(inicio: number, fim: number, altura: number): string {
    const centro = this.localiza((inicio + fim) / 2, 0.5, altura);
    return `translate(${centro.horizontal} ${centro.vertical + 4})`;
  }

  private posicionaEtiquetas(pedacos: readonly Pedaco[]) {
    const total = pedacos[pedacos.length - 1].fim;
    const pedidos = pedacos
      .filter((pedaco) => pedaco.escolhido)
      .map((pedaco) => {
        const fim = pedacos[pedaco.indice + 1]?.inicio ?? pedaco.fim;
        const meio = (pedaco.inicio + fim) / 2 / total;
        return {
          id: `${pedaco.indice}`,
          texto: `#${pedaco.indice + 1} ${Math.round(pedaco.relevancia * 100)}%`,
          ancora: this.localiza(meio, 0.75, this.calculaAltura(pedaco)),
        };
      });
    return distribuiEtiquetas(pedidos, this.cena().largura);
  }

  private desenhaBase(fita: Fita) {
    const cantos = [
      desloca(fita.inicio, -14, 0),
      desloca(fita.inicio, LARGURA_DA_FITA.horizontal, LARGURA_DA_FITA.vertical - 7),
      desloca(fita.fim, LARGURA_DA_FITA.horizontal + 14, LARGURA_DA_FITA.vertical),
      desloca(fita.fim, 0, 7),
    ];
    return desenhaLaje(cantos, ESPESSURA, 12);
  }

  private descreve(resultado: ResultadoRag): string {
    const escolhidos = resultado.escolhidos.map((pedaco) => pedaco.indice + 1).join(', ');
    return (
      `${this.cenario().documento} dividido em ${resultado.pedacos.length} pedaços. ` +
      `A busca enviou ao modelo: ${escolhidos}. ` +
      `${resultado.percentualUtil}% desse contexto é útil.`
    );
  }
}
