import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { formataNota } from '../../../../core/metricas-embeddings';
import { Colocacao, ResultadoHibrido, TipoFusao } from '../../../../core/models';

const CASAS_DO_PLACAR: Record<TipoFusao, number> = { soma: 2, escala: 2, posicao: 4 };

@Component({
  selector: 'app-placar-fusao',
  imports: [],
  templateUrl: './placar-fusao.html',
  styleUrl: './placar-fusao.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlacarFusao {
  readonly resultado = input.required<ResultadoHibrido>();
  readonly fusao = input.required<TipoFusao>();

  protected readonly linhas = computed(() =>
    this.resultado()
      .trechos.filter((fundido) => fundido.concorre || fundido.necessario)
      .map((fundido, indice) => ({
        id: fundido.trecho.id,
        rotulo: fundido.trecho.rotulo,
        texto: fundido.trecho.texto,
        enviado: fundido.enviado,
        necessario: fundido.necessario,
        lugar: fundido.concorre ? `${indice + 1}º` : '–',
        palavras: this.descreveColocacao(fundido.palavras),
        significado: this.descreveColocacao(fundido.significado),
        total: fundido.concorre ? this.formataTotal(fundido.total) : 'fora',
      })),
  );

  private descreveColocacao(colocacao: Colocacao | null): string {
    if (!colocacao?.candidato) {
      return '–';
    }
    return `${colocacao.posicao}º (${formataNota(colocacao.nota)})`;
  }

  private formataTotal(total: number): string {
    return total.toFixed(CASAS_DO_PLACAR[this.fusao()]).replace('.', ',');
  }
}
