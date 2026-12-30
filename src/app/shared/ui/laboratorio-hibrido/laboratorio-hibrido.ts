import { ChangeDetectionStrategy, Component, computed, input, model, signal } from '@angular/core';
import { montaMetricasHibridas } from '../../../core/metricas-hibrida';
import { CenarioVetorial, ConfiguracaoHibrida } from '../../../core/models';
import { simulaBuscaHibrida } from '../../../core/simulador-hibrido';
import { ItemLegenda, MolduraLaboratorio } from '../moldura-laboratorio/moldura-laboratorio';
import { ListasFusao } from './listas-fusao/listas-fusao';
import { PlacarFusao } from './placar-fusao/placar-fusao';

const LEGENDA_LEITURA: ItemLegenda[] = [
  { cor: 'amarelo', texto: 'trecho certo' },
  { cor: 'verde', texto: 'enviado ao modelo' },
];
const LEGENDA_DIAGRAMA: ItemLegenda[] = [
  { cor: 'azul', texto: 'candidato' },
  { cor: 'laranja', texto: 'enviado' },
  { cor: 'verde', texto: 'enviado e certo' },
  { cor: 'amarelo', texto: 'certo, mas faltou' },
  { cor: 'cinza', texto: 'fora dos candidatos' },
];

@Component({
  selector: 'app-laboratorio-hibrido',
  imports: [ListasFusao, MolduraLaboratorio, PlacarFusao],
  templateUrl: './laboratorio-hibrido.html',
  styleUrl: './laboratorio-hibrido.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LaboratorioHibrido {
  readonly cenario = input.required<CenarioVetorial>();
  readonly configuracao = input.required<ConfiguracaoHibrida>();
  readonly pausado = model(false);
  readonly execucao = model(0);

  protected readonly lendo = signal(false);
  protected readonly resultado = computed(() =>
    simulaBuscaHibrida(this.cenario(), this.configuracao()),
  );
  protected readonly metricas = computed(() => montaMetricasHibridas(this.resultado()));
  protected readonly legenda = computed(() => (this.lendo() ? LEGENDA_LEITURA : LEGENDA_DIAGRAMA));
}
