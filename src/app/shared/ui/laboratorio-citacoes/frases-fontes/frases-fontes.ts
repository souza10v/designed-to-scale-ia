import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Ponto, ponto } from '../../../../core/isometria';
import { CenarioCitacoes, FraseConferida, ResultadoCitacoes } from '../../../../core/models';
import { observaTelaEstreita } from '../../../../core/tela-estreita';
import { CENA_CITACOES_ESTREITA, CENA_CITACOES_LARGA } from '../../palco-isometrico/cenas';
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
  trechos: MedidasPrateleira;
  frases: MedidasPrateleira;
  nomeFrases: Ponto;
}

const NIVEL_DO_TRECHO = 0.15;
const NIVEL_DA_FRASE = 0.45;

const DISPOSICAO_LARGA: Disposicao = {
  trechos: { canto: ponto(250, 92), passo: ponto(40, 20), largura: ponto(56, -28), vagas: 3 },
  frases: { canto: ponto(440, 190), passo: ponto(52, 26), largura: ponto(60, -30), vagas: 3 },
  nomeFrases: ponto(702, 206),
};
const DISPOSICAO_ESTREITA: Disposicao = {
  trechos: { canto: ponto(16, 150), passo: ponto(34, 17), largura: ponto(48, -24), vagas: 3 },
  frases: { canto: ponto(196, 170), passo: ponto(38, 19), largura: ponto(48, -24), vagas: 3 },
  nomeFrases: ponto(322, 62),
};

@Component({
  selector: 'app-frases-fontes',
  imports: [EtiquetaIsometrica, EtiquetasAncoradas, PalcoIsometrico, Prateleira],
  templateUrl: './frases-fontes.html',
  styleUrl: './frases-fontes.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FrasesFontes {
  readonly cenario = input.required<CenarioCitacoes>();
  readonly resultado = input.required<ResultadoCitacoes>();
  readonly conferindo = input.required<boolean>();
  readonly pausado = input(false);
  readonly execucao = input(0);

  private readonly estreita = observaTelaEstreita();

  protected readonly cena = computed(() =>
    this.estreita() ? CENA_CITACOES_ESTREITA : CENA_CITACOES_LARGA,
  );
  protected readonly disposicao = computed(() =>
    this.estreita() ? DISPOSICAO_ESTREITA : DISPOSICAO_LARGA,
  );
  protected readonly trechos = computed(() =>
    desenhaPrateleira(this.disposicao().trechos, this.montaTrechos(this.resultado())),
  );
  protected readonly frases = computed(() =>
    desenhaPrateleira(this.disposicao().frases, this.montaFrases(this.resultado())),
  );
  protected readonly ligacoes = computed(() => this.ligaFontes(this.resultado()));
  protected readonly etiquetas = computed(() =>
    distribuiEtiquetas(
      [...this.trechos().etiquetas, ...this.frases().etiquetas],
      this.cena().largura,
    ),
  );
  protected readonly descricao = computed(() => this.descreve(this.resultado()));

  private montaTrechos(resultado: ResultadoCitacoes): ItemPrateleira[] {
    return resultado.enviados.map((trecho, indice) => ({
      id: `trecho-${trecho.id}`,
      vaga: indice,
      nivel: NIVEL_DO_TRECHO,
      classe: 'comum',
      etiqueta: trecho.rotulo,
    }));
  }

  private montaFrases(resultado: ResultadoCitacoes): ItemPrateleira[] {
    return resultado.frases.map((conferida, indice) => ({
      id: `frase-${conferida.frase.id}`,
      vaga: indice,
      nivel: NIVEL_DA_FRASE,
      classe: this.escolheClasse(conferida),
      etiqueta: conferida.frase.rotulo,
    }));
  }

  private escolheClasse(conferida: FraseConferida): ItemPrateleira['classe'] {
    if (!conferida.mostrada) {
      return 'fora';
    }
    return conferida.verdadeira ? 'certo' : 'errado';
  }

  private ligaFontes(resultado: ResultadoCitacoes) {
    if (!resultado.comFonte) {
      return [];
    }
    return resultado.frases.map((conferida, indice) => ({
      id: conferida.frase.id,
      origem: this.frases().colunas[indice].meio,
      destino: this.trechos().colunas[conferida.numeroDaFonte - 1].meio,
      sustentada: conferida.frase.sustentada,
    }));
  }

  private descreve(resultado: ResultadoCitacoes): string {
    const mostradas = resultado.frases.filter((conferida) => conferida.mostrada).length;
    const fonte = resultado.comFonte
      ? 'Cada frase aponta para um trecho.'
      : 'As frases não mostram a fonte.';
    return (
      `O modelo recebeu ${resultado.enviados.length} trechos e escreveu ` +
      `${resultado.frases.length} frases. ${fonte} Na tela: ${mostradas}.`
    );
  }
}
