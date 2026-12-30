import { ChangeDetectionStrategy, Component, computed, input, model, output } from '@angular/core';
import { ConfiguracaoVetorial, TipoBusca } from '../../../core/models';
import { ControleFaixa } from '../../../shared/ui/controle-faixa/controle-faixa';
import { OpcaoSeletor, SeletorOpcoes } from '../../../shared/ui/seletor-opcoes/seletor-opcoes';

@Component({
  selector: 'app-controles-embeddings',
  imports: [ControleFaixa, SeletorOpcoes],
  templateUrl: './controles-embeddings.html',
  styleUrl: './controles-embeddings.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ControlesEmbeddings {
  readonly configuracao = model.required<ConfiguracaoVetorial>();
  readonly totalRegioes = input.required<number>();
  readonly alterada = input(false);
  readonly restaurar = output();

  protected readonly buscas: OpcaoSeletor<TipoBusca>[] = [
    { valor: 'palavras', texto: 'Palavras' },
    { valor: 'significado', texto: 'Significado' },
  ];
  protected readonly porPalavras = computed(() => this.configuracao().busca === 'palavras');

  protected muda(alteracao: Partial<ConfiguracaoVetorial>) {
    this.configuracao.update((configuracao) => ({ ...configuracao, ...alteracao }));
  }

  protected mudaVigentes(evento: Event) {
    this.muda({ somenteVigentes: (evento.target as HTMLInputElement).checked });
  }
}
