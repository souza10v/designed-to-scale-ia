import { ChangeDetectionStrategy, Component, computed, input, model, output } from '@angular/core';
import { ConfiguracaoChunking, Estrategia } from '../../../core/models';
import { ControleFaixa } from '../../../shared/ui/controle-faixa/controle-faixa';
import { OpcaoSeletor, SeletorOpcoes } from '../../../shared/ui/seletor-opcoes/seletor-opcoes';

const MAIOR_SOBREPOSICAO = 12;

@Component({
  selector: 'app-controles-chunking',
  imports: [ControleFaixa, SeletorOpcoes],
  templateUrl: './controles-chunking.html',
  styleUrl: './controles-chunking.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ControlesChunking {
  readonly configuracao = model.required<ConfiguracaoChunking>();
  readonly alterada = input(false);
  readonly restaurar = output();

  protected readonly estrategias: OpcaoSeletor<Estrategia>[] = [
    { valor: 'tamanho', texto: 'Por tamanho' },
    { valor: 'secao', texto: 'Por seção' },
  ];
  protected readonly porSecao = computed(() => this.configuracao().estrategia === 'secao');
  protected readonly limiteSobreposicao = computed(() =>
    this.calculaLimite(this.configuracao().tamanho),
  );

  protected muda(alteracao: Partial<ConfiguracaoChunking>) {
    this.configuracao.update((configuracao) => ({ ...configuracao, ...alteracao }));
  }

  protected mudaTamanho(tamanho: number) {
    const sobreposicao = Math.min(this.configuracao().sobreposicao, this.calculaLimite(tamanho));
    this.muda({ tamanho, sobreposicao });
  }

  private calculaLimite(tamanho: number): number {
    return Math.min(MAIOR_SOBREPOSICAO, Math.floor(tamanho / 8) * 4);
  }
}
