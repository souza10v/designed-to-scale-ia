import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Ponto } from '../../../../core/isometria';
import { medeEtiqueta } from '../etiquetas';

const ALTURA_DA_LINHA = 16;

@Component({
  selector: '[app-etiqueta-isometrica]',
  templateUrl: './etiqueta-isometrica.html',
  styleUrl: './etiqueta-isometrica.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EtiquetaIsometrica {
  readonly centro = input.required<Ponto>();
  readonly linhas = input.required<string[]>();
  readonly ancora = input<Ponto>();

  protected readonly largura = computed(() => medeEtiqueta(this.linhas()));
  protected readonly altura = computed(() => 8 + this.linhas().length * ALTURA_DA_LINHA);
  protected readonly textos = computed(() =>
    this.linhas().map((texto, indice) => ({
      texto,
      vertical: this.centro().vertical - this.altura() / 2 + 16 + indice * ALTURA_DA_LINHA,
    })),
  );
}
