import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';

export interface OpcaoSeletor<Valor> {
  valor: Valor;
  texto: string;
}

@Component({
  selector: 'app-seletor-opcoes',
  imports: [],
  templateUrl: './seletor-opcoes.html',
  styleUrl: './seletor-opcoes.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SeletorOpcoes<Valor extends string> {
  readonly rotulo = input.required<string>();
  readonly opcoes = input.required<readonly OpcaoSeletor<Valor>[]>();
  readonly desativado = input(false);
  readonly valor = model.required<Valor>();
}
