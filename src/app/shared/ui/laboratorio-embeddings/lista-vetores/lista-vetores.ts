import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { formataNota } from '../../../../core/metricas-embeddings';
import { ResultadoVetorial } from '../../../../core/models';

interface Barra {
  dimensao: string;
  altura: number;
  negativa: boolean;
}

@Component({
  selector: 'app-lista-vetores',
  imports: [NgTemplateOutlet],
  templateUrl: './lista-vetores.html',
  styleUrl: './lista-vetores.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListaVetores {
  readonly dimensoes = input.required<readonly string[]>();
  readonly resultado = input.required<ResultadoVetorial>();

  protected readonly barrasPergunta = computed(() =>
    this.montaBarras(this.resultado().vetorPergunta),
  );
  protected readonly linhas = computed(() =>
    [...this.resultado().trechos]
      .sort((primeiro, segundo) => segundo.nota - primeiro.nota)
      .map((avaliado) => ({
        ...avaliado,
        notaFormatada: formataNota(avaliado.nota),
        barras: this.montaBarras(avaliado.vetor),
      })),
  );

  private montaBarras(vetor: number[]): Barra[] {
    return vetor.map((valor, indice) => ({
      dimensao: this.dimensoes()[indice],
      altura: Math.min(100, Math.abs(valor) * 100),
      negativa: valor < 0,
    }));
  }
}
