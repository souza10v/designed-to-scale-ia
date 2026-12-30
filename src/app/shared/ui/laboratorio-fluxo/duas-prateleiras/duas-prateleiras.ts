import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Ponto, ponto } from '../../../../core/isometria';
import { CenarioFluxo, EstadoFluxo, Peca } from '../../../../core/models';
import { observaTelaEstreita } from '../../../../core/tela-estreita';
import { CENA_RERANKING_ESTREITA, CENA_RERANKING_LARGA } from '../../palco-isometrico/cenas';
import { EtiquetaIsometrica } from '../../palco-isometrico/etiqueta-isometrica/etiqueta-isometrica';
import { distribuiEtiquetas } from '../../palco-isometrico/etiquetas';
import { EtiquetasAncoradas } from '../../palco-isometrico/etiquetas-ancoradas/etiquetas-ancoradas';
import { PalcoIsometrico } from '../../palco-isometrico/palco-isometrico';
import { Prateleira } from '../../palco-isometrico/prateleira/prateleira';
import {
  ItemPrateleira,
  MedidasPrateleira,
  desenhaPrateleira,
} from '../../palco-isometrico/prateleira/prateleira-desenho';

interface Disposicao {
  origem: MedidasPrateleira;
  destino: MedidasPrateleira;
  nomeDestino: Ponto;
}

const VAGAS = 8;

const DISPOSICAO_LARGA: Disposicao = {
  origem: { canto: ponto(200, 190), passo: ponto(26, 13), largura: ponto(50, -25), vagas: VAGAS },
  destino: { canto: ponto(530, 190), passo: ponto(24, 12), largura: ponto(50, -25), vagas: VAGAS },
  nomeDestino: ponto(738, 318),
};
const DISPOSICAO_ESTREITA: Disposicao = {
  origem: { canto: ponto(50, 164), passo: ponto(22, 11), largura: ponto(48, -24), vagas: VAGAS },
  destino: { canto: ponto(172, 348), passo: ponto(20, 10), largura: ponto(36, -18), vagas: VAGAS },
  nomeDestino: ponto(322, 468),
};

@Component({
  selector: 'app-duas-prateleiras',
  imports: [EtiquetaIsometrica, EtiquetasAncoradas, PalcoIsometrico, Prateleira],
  templateUrl: './duas-prateleiras.html',
  styleUrl: './duas-prateleiras.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DuasPrateleiras {
  readonly cenario = input.required<CenarioFluxo>();
  readonly estado = input.required<EstadoFluxo>();
  readonly pausado = input(false);
  readonly execucao = input(0);

  private readonly estreita = observaTelaEstreita();

  protected readonly cena = computed(() =>
    this.estreita() ? CENA_RERANKING_ESTREITA : CENA_RERANKING_LARGA,
  );
  protected readonly disposicao = computed(() =>
    this.estreita() ? DISPOSICAO_ESTREITA : DISPOSICAO_LARGA,
  );
  protected readonly origem = computed(() =>
    desenhaPrateleira(this.disposicao().origem, this.montaItens('origem', this.estado().origem)),
  );
  protected readonly destino = computed(() =>
    desenhaPrateleira(this.disposicao().destino, this.montaItens('destino', this.estado().destino)),
  );
  protected readonly etiquetas = computed(() =>
    distribuiEtiquetas(
      [...this.origem().etiquetas, ...this.destino().etiquetas],
      this.cena().largura,
    ),
  );
  protected readonly descricao = computed(() => this.descreve(this.cenario(), this.estado()));

  private montaItens(lado: string, pecas: Peca[]): ItemPrateleira[] {
    return pecas.slice(0, VAGAS).map((peca, indice) => ({
      id: `${lado}-${indice}-${peca.rotulo}`,
      vaga: indice,
      nivel: peca.nivel,
      classe: peca.classe,
      etiqueta: this.mereceEtiqueta(peca) ? peca.rotulo : null,
    }));
  }

  private mereceEtiqueta(peca: Peca): boolean {
    return peca.destacada || peca.classe === 'errado' || peca.classe === 'faltou';
  }

  private descreve(cenario: CenarioFluxo, estado: EstadoFluxo): string {
    const lista = (pecas: Peca[]) => pecas.map((peca) => peca.rotulo).join(', ');
    return (
      `${cenario.nomeOrigem}: ${lista(estado.origem)}. ` +
      `${cenario.nomeDestino}: ${lista(estado.destino)}.`
    );
  }
}
