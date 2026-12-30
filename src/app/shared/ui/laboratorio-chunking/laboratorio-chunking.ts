import { ChangeDetectionStrategy, Component, computed, input, model, signal } from '@angular/core';
import { montaMetricas } from '../../../core/metricas-rag';
import { CenarioRag, ConfiguracaoChunking } from '../../../core/models';
import { simulaRag } from '../../../core/simulador-chunking';
import { ItemLegenda, MolduraLaboratorio } from '../moldura-laboratorio/moldura-laboratorio';
import { DiagramaRag } from './diagrama-rag/diagrama-rag';
import { DocumentoFatiado } from './documento-fatiado/documento-fatiado';

const LEGENDA_LEITURA: ItemLegenda[] = [
  { cor: 'amarelo', texto: 'fato necessário' },
  { cor: 'sublinhado', texto: 'enviado ao modelo' },
];
const LEGENDA_DIAGRAMA: ItemLegenda[] = [
  { cor: 'azul', texto: 'pedaço' },
  { cor: 'laranja', texto: 'enviado' },
  { cor: 'verde', texto: 'enviado com fato completo' },
];
const LEGENDA_REPETICAO: ItemLegenda = { cor: 'violeta', texto: 'trecho repetido' };

@Component({
  selector: 'app-laboratorio-chunking',
  imports: [DiagramaRag, DocumentoFatiado, MolduraLaboratorio],
  templateUrl: './laboratorio-chunking.html',
  styleUrl: './laboratorio-chunking.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LaboratorioChunking {
  readonly cenario = input.required<CenarioRag>();
  readonly configuracao = input.required<ConfiguracaoChunking>();
  readonly pausado = model(false);
  readonly execucao = model(0);

  protected readonly lendo = signal(false);
  protected readonly resultado = computed(() => simulaRag(this.cenario(), this.configuracao()));
  protected readonly metricas = computed(() => montaMetricas(this.resultado()));
  protected readonly legenda = computed(() => this.escolheLegenda());

  private escolheLegenda(): ItemLegenda[] {
    if (this.lendo()) {
      return LEGENDA_LEITURA;
    }
    const configuracao = this.configuracao();
    const temRepeticao = configuracao.estrategia === 'tamanho' && configuracao.sobreposicao > 0;
    return temRepeticao ? [...LEGENDA_DIAGRAMA, LEGENDA_REPETICAO] : LEGENDA_DIAGRAMA;
  }
}
