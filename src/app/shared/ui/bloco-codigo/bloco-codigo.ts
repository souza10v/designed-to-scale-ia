import { ChangeDetectionStrategy, Component, input, linkedSignal } from '@angular/core';
import { ExemploCodigo } from '../../../core/models';
import { Icone } from '../icone/icone';

@Component({
  selector: 'app-bloco-codigo',
  imports: [Icone],
  templateUrl: './bloco-codigo.html',
  styleUrl: './bloco-codigo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlocoCodigo {
  readonly exemplo = input.required<ExemploCodigo>();

  protected readonly rotuloCopia = linkedSignal({
    source: this.exemplo,
    computation: () => 'Copiar',
  });

  protected async copia() {
    try {
      await navigator.clipboard.writeText(this.exemplo().codigo);
      this.rotuloCopia.set('Copiado');
    } catch {
      this.rotuloCopia.set('Não foi possível copiar');
    }
  }
}
