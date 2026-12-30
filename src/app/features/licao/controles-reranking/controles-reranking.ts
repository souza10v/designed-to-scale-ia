import { ChangeDetectionStrategy, Component, computed, input, model, output } from '@angular/core';
import { ConfiguracaoReranking } from '../../../core/models';
import { ControleFaixa } from '../../../shared/ui/controle-faixa/controle-faixa';
import { OpcaoSeletor, SeletorOpcoes } from '../../../shared/ui/seletor-opcoes/seletor-opcoes';

@Component({
  selector: 'app-controles-reranking',
  imports: [ControleFaixa, SeletorOpcoes],
  templateUrl: './controles-reranking.html',
  styleUrl: './controles-reranking.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ControlesReranking {
  readonly configuracao = model.required<ConfiguracaoReranking>();
  readonly alterada = input(false);
  readonly restaurar = output();

  protected readonly estados: OpcaoSeletor<ConfiguracaoReranking['reranker']>[] = [
    { valor: 'desligado', texto: 'Só busca' },
    { valor: 'ligado', texto: 'Com reranker' },
  ];
  protected readonly desligado = computed(() => this.configuracao().reranker === 'desligado');

  protected muda(alteracao: Partial<ConfiguracaoReranking>) {
    this.configuracao.update((configuracao) => ({ ...configuracao, ...alteracao }));
  }
}
