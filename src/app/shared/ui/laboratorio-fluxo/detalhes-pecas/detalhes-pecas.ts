import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CenarioFluxo, EstadoFluxo } from '../../../../core/models';

@Component({
  selector: 'app-detalhes-pecas',
  imports: [],
  templateUrl: './detalhes-pecas.html',
  styleUrl: './detalhes-pecas.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DetalhesPecas {
  readonly cenario = input.required<CenarioFluxo>();
  readonly estado = input.required<EstadoFluxo>();

  protected readonly tabelas = computed(() => [
    { titulo: this.cenario().nomeOrigem, pecas: this.estado().origem },
    { titulo: this.cenario().nomeDestino, pecas: this.estado().destino },
  ]);
}
