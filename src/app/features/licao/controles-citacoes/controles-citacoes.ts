import { ChangeDetectionStrategy, Component, computed, input, model, output } from '@angular/core';
import { Conferencia, ConfiguracaoCitacoes, Instrucao } from '../../../core/models';
import { OpcaoSeletor, SeletorOpcoes } from '../../../shared/ui/seletor-opcoes/seletor-opcoes';

@Component({
  selector: 'app-controles-citacoes',
  imports: [SeletorOpcoes],
  templateUrl: './controles-citacoes.html',
  styleUrl: './controles-citacoes.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ControlesCitacoes {
  readonly configuracao = model.required<ConfiguracaoCitacoes>();
  readonly alterada = input(false);
  readonly restaurar = output();

  protected readonly instrucoes: OpcaoSeletor<Instrucao>[] = [
    { valor: 'livre', texto: 'Livre' },
    { valor: 'citar', texto: 'Citar' },
    { valor: 'recusar', texto: 'Citar ou não sei' },
  ];
  protected readonly conferencias: OpcaoSeletor<Conferencia>[] = [
    { valor: 'nenhuma', texto: 'Nenhuma' },
    { valor: 'citacao', texto: 'Citação' },
    { valor: 'sentido', texto: 'Sentido' },
  ];
  protected readonly semFonte = computed(() => this.configuracao().instrucao === 'livre');

  protected muda(alteracao: Partial<ConfiguracaoCitacoes>) {
    this.configuracao.update((configuracao) => ({ ...configuracao, ...alteracao }));
  }
}
