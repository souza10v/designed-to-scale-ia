import { ChangeDetectionStrategy, Component, computed, input, model, signal } from '@angular/core';
import { montaMetricasReranking } from '../../../core/metricas-reranking';
import { CenarioVetorial, ConfiguracaoReranking } from '../../../core/models';
import { simulaReranking } from '../../../core/simulador-reranking';
import { ItemLegenda, MolduraLaboratorio } from '../moldura-laboratorio/moldura-laboratorio';
import { DuasOrdens } from './duas-ordens/duas-ordens';
import { LeituraPares } from './leitura-pares/leitura-pares';

const LEGENDA_LEITURA: ItemLegenda[] = [
  { cor: 'amarelo', texto: 'trecho certo' },
  { cor: 'verde', texto: 'enviado ao modelo' },
];
const LEGENDA_DIAGRAMA: ItemLegenda[] = [
  { cor: 'azul', texto: 'candidato' },
  { cor: 'laranja', texto: 'enviado' },
  { cor: 'verde', texto: 'enviado e certo' },
  { cor: 'amarelo', texto: 'trecho certo' },
  { cor: 'cinza', texto: 'não foi relido' },
];

@Component({
  selector: 'app-laboratorio-reranking',
  imports: [DuasOrdens, LeituraPares, MolduraLaboratorio],
  templateUrl: './laboratorio-reranking.html',
  styleUrl: './laboratorio-reranking.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LaboratorioReranking {
  readonly cenario = input.required<CenarioVetorial>();
  readonly configuracao = input.required<ConfiguracaoReranking>();
  readonly pausado = model(false);
  readonly execucao = model(0);

  protected readonly lendo = signal(false);
  protected readonly resultado = computed(() =>
    simulaReranking(this.cenario(), this.configuracao()),
  );
  protected readonly metricas = computed(() => montaMetricasReranking(this.resultado()));
  protected readonly legenda = computed(() => (this.lendo() ? LEGENDA_LEITURA : LEGENDA_DIAGRAMA));
}
