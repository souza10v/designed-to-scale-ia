import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { EtapaBase, Mudanca, TipoEtapa } from '../../../core/models';
import { BlocoCodigo } from '../../../shared/ui/bloco-codigo/bloco-codigo';
import { Icone } from '../../../shared/ui/icone/icone';

const ROTULOS: Record<TipoEtapa, string> = {
  problema: 'Problema',
  conceito: 'Conceito',
  tecnica: 'Técnica',
  caso: 'Caso',
  alerta: 'Cuidado',
  resumo: 'Resumo',
};

@Component({
  selector: 'app-explicacao-etapa',
  imports: [BlocoCodigo, Icone],
  templateUrl: './explicacao-etapa.html',
  styleUrl: './explicacao-etapa.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExplicacaoEtapa {
  readonly etapa = input.required<EtapaBase>();
  readonly numero = input.required<number>();
  readonly total = input.required<number>();
  readonly proxima = input<string>();
  readonly mudancas = input<readonly Mudanca[]>([]);
  readonly voltar = output();
  readonly avancar = output();

  protected readonly sinais = { melhora: '+', piora: '-', troca: '~' } as const;
  protected readonly rotuloDestaque = computed(() =>
    this.etapa().tipo === 'alerta' ? 'Cuidado' : 'Ideia principal',
  );
  protected readonly rotuloTipo = computed(() => ROTULOS[this.etapa().tipo]);
}
