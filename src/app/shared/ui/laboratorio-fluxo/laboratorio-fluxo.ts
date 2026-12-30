import { ChangeDetectionStrategy, Component, computed, input, model, signal } from '@angular/core';
import { CenarioFluxo, ConfiguracaoFluxo } from '../../../core/models';
import { resolveEstado } from '../../../core/simulador-fluxo';
import { ItemLegenda, MolduraLaboratorio } from '../moldura-laboratorio/moldura-laboratorio';
import { DetalhesPecas } from './detalhes-pecas/detalhes-pecas';
import { DuasPrateleiras } from './duas-prateleiras/duas-prateleiras';

const LEGENDA_DIAGRAMA: ItemLegenda[] = [
  { cor: 'azul', texto: 'peça' },
  { cor: 'laranja', texto: 'em uso' },
  { cor: 'verde', texto: 'correto' },
  { cor: 'vermelho', texto: 'problema' },
  { cor: 'amarelo', texto: 'faltou' },
  { cor: 'cinza', texto: 'fora' },
];

@Component({
  selector: 'app-laboratorio-fluxo',
  imports: [DetalhesPecas, DuasPrateleiras, MolduraLaboratorio],
  templateUrl: './laboratorio-fluxo.html',
  styleUrl: './laboratorio-fluxo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LaboratorioFluxo {
  readonly cenario = input.required<CenarioFluxo>();
  readonly configuracao = input.required<ConfiguracaoFluxo>();
  readonly pausado = model(false);
  readonly execucao = model(0);

  protected readonly lendo = signal(false);
  protected readonly estado = computed(() => resolveEstado(this.cenario(), this.configuracao()));
  protected readonly legenda = computed(() => (this.lendo() ? [] : LEGENDA_DIAGRAMA));
}
