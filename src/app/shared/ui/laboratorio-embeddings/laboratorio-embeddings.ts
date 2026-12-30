import { ChangeDetectionStrategy, Component, computed, input, model, signal } from '@angular/core';
import { montaMetricasVetoriais } from '../../../core/metricas-embeddings';
import { CenarioVetorial, ConfiguracaoVetorial } from '../../../core/models';
import { simulaBuscaVetorial } from '../../../core/simulador-embeddings';
import { ItemLegenda, MolduraLaboratorio } from '../moldura-laboratorio/moldura-laboratorio';
import { ListaVetores } from './lista-vetores/lista-vetores';
import { MapaVetores } from './mapa-vetores/mapa-vetores';

const LEGENDA_LEITURA: ItemLegenda[] = [
  { cor: 'amarelo', texto: 'trecho certo' },
  { cor: 'azul', texto: 'valor positivo' },
  { cor: 'laranja', texto: 'valor negativo' },
];
const LEGENDA_DIAGRAMA: ItemLegenda[] = [
  { cor: 'azul', texto: 'trecho' },
  { cor: 'laranja', texto: 'enviado' },
  { cor: 'verde', texto: 'enviado e certo' },
  { cor: 'amarelo', texto: 'certo, mas faltou' },
];
const LEGENDA_FORA: ItemLegenda = { cor: 'cinza', texto: 'não consultado' };

@Component({
  selector: 'app-laboratorio-embeddings',
  imports: [ListaVetores, MapaVetores, MolduraLaboratorio],
  templateUrl: './laboratorio-embeddings.html',
  styleUrl: './laboratorio-embeddings.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LaboratorioEmbeddings {
  readonly cenario = input.required<CenarioVetorial>();
  readonly configuracao = input.required<ConfiguracaoVetorial>();
  readonly pausado = model(false);
  readonly execucao = model(0);

  protected readonly lendo = signal(false);
  protected readonly resultado = computed(() =>
    simulaBuscaVetorial(this.cenario(), this.configuracao()),
  );
  protected readonly metricas = computed(() => montaMetricasVetoriais(this.resultado()));
  protected readonly legenda = computed(() => this.escolheLegenda());

  private escolheLegenda(): ItemLegenda[] {
    if (this.lendo()) {
      return LEGENDA_LEITURA;
    }
    const temForaDaBusca = this.resultado().trechos.some((avaliado) => !avaliado.consultado);
    return temForaDaBusca ? [...LEGENDA_DIAGRAMA, LEGENDA_FORA] : LEGENDA_DIAGRAMA;
  }
}
