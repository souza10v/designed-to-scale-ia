import { ChangeDetectionStrategy, Component, computed, input, model, signal } from '@angular/core';
import { montaMetricasCitacoes } from '../../../core/metricas-citacoes';
import { CenarioCitacoes, ConfiguracaoCitacoes } from '../../../core/models';
import { simulaCitacoes } from '../../../core/simulador-citacoes';
import { ItemLegenda, MolduraLaboratorio } from '../moldura-laboratorio/moldura-laboratorio';
import { FrasesFontes } from './frases-fontes/frases-fontes';
import { ListaFontes } from './lista-fontes/lista-fontes';

const LEGENDA_DIAGRAMA: ItemLegenda[] = [
  { cor: 'azul', texto: 'trecho enviado' },
  { cor: 'verde', texto: 'frase certa' },
  { cor: 'vermelho', texto: 'frase errada' },
  { cor: 'cinza', texto: 'frase barrada' },
];

@Component({
  selector: 'app-laboratorio-citacoes',
  imports: [FrasesFontes, ListaFontes, MolduraLaboratorio],
  templateUrl: './laboratorio-citacoes.html',
  styleUrl: './laboratorio-citacoes.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LaboratorioCitacoes {
  readonly cenario = input.required<CenarioCitacoes>();
  readonly configuracao = input.required<ConfiguracaoCitacoes>();
  readonly pausado = model(false);
  readonly execucao = model(0);

  protected readonly lendo = signal(false);
  protected readonly resultado = computed(() =>
    simulaCitacoes(this.cenario(), this.configuracao()),
  );
  protected readonly conferindo = computed(
    () => this.resultado().comFonte && this.configuracao().conferencia !== 'nenhuma',
  );
  protected readonly metricas = computed(() => montaMetricasCitacoes(this.resultado()));
  protected readonly legenda = computed(() => (this.lendo() ? [] : LEGENDA_DIAGRAMA));
}
