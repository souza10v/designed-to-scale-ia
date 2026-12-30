import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { Metrica, RespostaPossivel } from '../../../core/models';
import { Icone } from '../icone/icone';
import { PainelMetricas } from '../painel-metricas/painel-metricas';
import { RespostaModelo } from '../resposta-modelo/resposta-modelo';

export interface ItemLegenda {
  cor: 'azul' | 'laranja' | 'verde' | 'violeta' | 'amarelo' | 'cinza' | 'sublinhado' | 'vermelho';
  texto: string;
}

@Component({
  selector: 'app-moldura-laboratorio',
  imports: [Icone, PainelMetricas, RespostaModelo],
  templateUrl: './moldura-laboratorio.html',
  styleUrl: './moldura-laboratorio.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MolduraLaboratorio {
  readonly metricas = input.required<readonly Metrica[]>();
  readonly resposta = input.required<RespostaPossivel>();
  readonly legenda = input.required<readonly ItemLegenda[]>();
  readonly nomeLeitura = input.required<string>();
  readonly lendo = model(false);
  readonly pausado = model(false);
  readonly execucao = model(0);

  protected repete() {
    this.pausado.set(false);
    this.execucao.update((execucao) => execucao + 1);
  }

  protected alternaPausa() {
    this.pausado.update((pausado) => !pausado);
  }

  protected alternaLeitura() {
    this.lendo.update((lendo) => !lendo);
  }
}
