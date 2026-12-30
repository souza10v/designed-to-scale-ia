import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import { ConfiguracaoHibrida, TipoFusao } from '../../../core/models';
import { ControleFaixa } from '../../../shared/ui/controle-faixa/controle-faixa';
import { OpcaoSeletor, SeletorOpcoes } from '../../../shared/ui/seletor-opcoes/seletor-opcoes';

@Component({
  selector: 'app-controles-hibrida',
  imports: [ControleFaixa, SeletorOpcoes],
  templateUrl: './controles-hibrida.html',
  styleUrl: './controles-hibrida.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ControlesHibrida {
  readonly configuracao = model.required<ConfiguracaoHibrida>();
  readonly alterada = input(false);
  readonly restaurar = output();

  protected readonly fusoes: OpcaoSeletor<TipoFusao>[] = [
    { valor: 'soma', texto: 'Soma' },
    { valor: 'escala', texto: 'Escala' },
    { valor: 'posicao', texto: 'Posição' },
  ];

  protected muda(alteracao: Partial<ConfiguracaoHibrida>) {
    this.configuracao.update((configuracao) => ({ ...configuracao, ...alteracao }));
  }
}
