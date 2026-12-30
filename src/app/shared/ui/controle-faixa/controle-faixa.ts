import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';

@Component({
  selector: 'app-controle-faixa',
  imports: [],
  templateUrl: './controle-faixa.html',
  styleUrl: './controle-faixa.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ControleFaixa {
  readonly rotulo = input.required<string>();
  readonly minimo = input(0);
  readonly maximo = input.required<number>();
  readonly passo = input(1);
  readonly desativado = input(false);
  readonly valor = model.required<number>();

  protected readonly valorFormatado = computed(() => `${this.valor()}`.replace('.', ','));

  protected muda(evento: Event) {
    this.valor.set(Number((evento.target as HTMLInputElement).value));
  }
}
