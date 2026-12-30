import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ResultadoCitacoes } from '../../../../core/models';
import { Icone } from '../../icone/icone';

@Component({
  selector: 'app-lista-fontes',
  imports: [Icone],
  templateUrl: './lista-fontes.html',
  styleUrl: './lista-fontes.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListaFontes {
  readonly resultado = input.required<ResultadoCitacoes>();

  protected readonly vazia = computed(() => this.resultado().frases.length === 0);
}
