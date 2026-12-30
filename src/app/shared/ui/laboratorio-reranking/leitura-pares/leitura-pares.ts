import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { formataNota } from '../../../../core/metricas-embeddings';
import { ResultadoReranking } from '../../../../core/models';

@Component({
  selector: 'app-leitura-pares',
  imports: [],
  templateUrl: './leitura-pares.html',
  styleUrl: './leitura-pares.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LeituraPares {
  readonly resultado = input.required<ResultadoReranking>();

  protected readonly ligado = computed(() => this.resultado().leituras > 0);
  protected readonly linhas = computed(() =>
    this.resultado().naOrdemFinal.map((relido) => ({
      id: relido.trecho.id,
      rotulo: relido.trecho.rotulo,
      texto: relido.trecho.texto,
      enviado: relido.enviado,
      necessario: relido.necessario,
      lugares: `${relido.lugarNaBusca}º → ${relido.lugarFinal}º`,
      assunto: this.formata(relido.leitura.assunto),
      resposta: this.formata(relido.leitura.resposta),
      nota: this.formata(relido.nota),
    })),
  );

  private formata(valor: number): string {
    return this.ligado() ? formataNota(valor) : '–';
  }
}
