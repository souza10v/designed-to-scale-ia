import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import { ConfiguracaoFluxo, ControleFluxo } from '../../../core/models';
import { SeletorOpcoes } from '../../../shared/ui/seletor-opcoes/seletor-opcoes';

@Component({
  selector: 'app-controles-fluxo',
  imports: [SeletorOpcoes],
  templateUrl: './controles-fluxo.html',
  styleUrl: './controles-fluxo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ControlesFluxo {
  readonly controles = input.required<readonly ControleFluxo[]>();
  readonly configuracao = model.required<ConfiguracaoFluxo>();
  readonly alterada = input(false);
  readonly restaurar = output();

  protected muda(id: string, valor: string) {
    this.configuracao.update((configuracao) => ({ ...configuracao, [id]: valor }));
  }
}
