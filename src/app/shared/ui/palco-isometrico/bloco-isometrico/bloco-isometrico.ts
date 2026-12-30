import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import {
  Ponto,
  desloca,
  tracaPoligono,
  tracaPoligonoArredondado,
} from '../../../../core/isometria';
import { DESENHOS, NomeIcone } from '../../icone/icone';

export type CorBloco = 'laranja' | 'azul' | 'vermelho' | 'verde';

const MEIA_LARGURA = 58;
const QUARTO_DE_ALTURA = 27;
const RAIO = 11;

@Component({
  selector: '[app-bloco-isometrico]',
  templateUrl: './bloco-isometrico.html',
  styleUrl: './bloco-isometrico.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlocoIsometrico {
  readonly centro = input.required<Ponto>();
  readonly nome = input.required<string>();
  readonly icone = input.required<NomeIcone>();
  readonly cor = input.required<CorBloco>();

  protected readonly desenho = computed(() => DESENHOS[this.icone()]);
  protected readonly idRecorte = computed(() => `recorte-${this.nome().toLowerCase()}`);
  protected readonly recorte = computed(() => `url(#${this.idRecorte()})`);
  protected readonly formas = computed(() => this.montaFormas(this.centro()));

  private montaFormas(centro: Ponto) {
    const topo = desloca(centro, 0, -2 * QUARTO_DE_ALTURA);
    const direitaAlta = desloca(centro, MEIA_LARGURA, -QUARTO_DE_ALTURA);
    const direitaBaixa = desloca(centro, MEIA_LARGURA, QUARTO_DE_ALTURA);
    const base = desloca(centro, 0, 2 * QUARTO_DE_ALTURA);
    const esquerdaBaixa = desloca(centro, -MEIA_LARGURA, QUARTO_DE_ALTURA);
    const esquerdaAlta = desloca(centro, -MEIA_LARGURA, -QUARTO_DE_ALTURA);

    return {
      contorno: tracaPoligonoArredondado(
        [topo, direitaAlta, direitaBaixa, base, esquerdaBaixa, esquerdaAlta],
        RAIO,
      ),
      tampa: tracaPoligono([topo, direitaAlta, centro, esquerdaAlta]),
      esquerda: tracaPoligono([esquerdaAlta, centro, base, esquerdaBaixa]),
      direita: tracaPoligono([centro, direitaAlta, direitaBaixa, base]),
      icone: `translate(${centro.horizontal - 15} ${centro.vertical - 41}) scale(1.25)`,
    };
  }
}
