import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Ponto, ponto } from '../../../../core/isometria';
import { formataNota } from '../../../../core/metricas-embeddings';
import { CenarioVetorial, ResultadoReranking, TrechoRelido } from '../../../../core/models';
import { observaTelaEstreita } from '../../../../core/tela-estreita';
import { CENA_RERANKING_ESTREITA, CENA_RERANKING_LARGA } from '../../palco-isometrico/cenas';
import { EtiquetaIsometrica } from '../../palco-isometrico/etiqueta-isometrica/etiqueta-isometrica';
import { EtiquetasAncoradas } from '../../palco-isometrico/etiquetas-ancoradas/etiquetas-ancoradas';
import { distribuiEtiquetas } from '../../palco-isometrico/etiquetas';
import { PalcoIsometrico } from '../../palco-isometrico/palco-isometrico';
import { Prateleira } from '../../palco-isometrico/prateleira/prateleira';
import {
  ItemPrateleira,
  MedidasPrateleira,
  desenhaPrateleira,
} from '../../palco-isometrico/prateleira/prateleira-desenho';

interface Disposicao {
  busca: MedidasPrateleira;
  final: MedidasPrateleira;
  nomeFinal: Ponto;
}

const VAGAS = 8;

const DISPOSICAO_LARGA: Disposicao = {
  busca: { canto: ponto(200, 190), passo: ponto(26, 13), largura: ponto(50, -25), vagas: VAGAS },
  final: { canto: ponto(530, 190), passo: ponto(24, 12), largura: ponto(50, -25), vagas: VAGAS },
  nomeFinal: ponto(738, 318),
};
const DISPOSICAO_ESTREITA: Disposicao = {
  busca: { canto: ponto(50, 164), passo: ponto(22, 11), largura: ponto(48, -24), vagas: VAGAS },
  final: { canto: ponto(172, 348), passo: ponto(20, 10), largura: ponto(36, -18), vagas: VAGAS },
  nomeFinal: ponto(322, 468),
};

@Component({
  selector: 'app-duas-ordens',
  imports: [EtiquetaIsometrica, EtiquetasAncoradas, PalcoIsometrico, Prateleira],
  templateUrl: './duas-ordens.html',
  styleUrl: './duas-ordens.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DuasOrdens {
  readonly cenario = input.required<CenarioVetorial>();
  readonly resultado = input.required<ResultadoReranking>();
  readonly pausado = input(false);
  readonly execucao = input(0);

  private readonly estreita = observaTelaEstreita();

  protected readonly cena = computed(() =>
    this.estreita() ? CENA_RERANKING_ESTREITA : CENA_RERANKING_LARGA,
  );
  protected readonly disposicao = computed(() =>
    this.estreita() ? DISPOSICAO_ESTREITA : DISPOSICAO_LARGA,
  );
  protected readonly ligado = computed(() => this.resultado().leituras > 0);
  protected readonly ordemDaBusca = computed(() =>
    desenhaPrateleira(this.disposicao().busca, this.montaBusca(this.resultado())),
  );
  protected readonly ordemFinal = computed(() =>
    desenhaPrateleira(this.disposicao().final, this.montaFinal(this.resultado())),
  );
  protected readonly etiquetas = computed(() =>
    distribuiEtiquetas(
      [...this.ordemDaBusca().etiquetas, ...this.ordemFinal().etiquetas],
      this.cena().largura,
    ),
  );
  protected readonly descricao = computed(() => this.descreve(this.resultado()));

  private montaBusca(resultado: ResultadoReranking): ItemPrateleira[] {
    return resultado.naBusca.slice(0, VAGAS).map((relido) => ({
      id: `busca-${relido.trecho.id}`,
      vaga: relido.lugarNaBusca - 1,
      nivel: relido.forcaNaBusca,
      classe: this.escolheClasseNaBusca(relido),
      etiqueta: relido.necessario ? `${relido.trecho.rotulo} ${relido.lugarNaBusca}º` : null,
    }));
  }

  private montaFinal(resultado: ResultadoReranking): ItemPrateleira[] {
    return resultado.naOrdemFinal.slice(0, VAGAS).map((relido, indice) => ({
      id: `final-${relido.trecho.id}`,
      vaga: indice,
      nivel: this.ligado() ? relido.nota : relido.forcaNaBusca,
      classe: this.escolheClasseFinal(relido),
      etiqueta: relido.enviado || relido.necessario ? this.nomeiaFinal(relido) : null,
    }));
  }

  private nomeiaFinal(relido: TrechoRelido): string {
    const medida = this.ligado() ? formataNota(relido.nota) : `${relido.lugarNaBusca}º`;
    return `${relido.trecho.rotulo} ${medida}`;
  }

  private escolheClasseNaBusca(relido: TrechoRelido): ItemPrateleira['classe'] {
    if (relido.necessario) {
      return relido.candidato ? 'faltou' : 'faltou fora';
    }
    return relido.candidato ? 'comum' : 'fora';
  }

  private escolheClasseFinal(relido: TrechoRelido): ItemPrateleira['classe'] {
    if (relido.enviado) {
      return relido.necessario ? 'certo' : 'enviado';
    }
    return relido.necessario ? 'faltou' : 'comum';
  }

  private descreve(resultado: ResultadoReranking): string {
    const enviados = resultado.enviados.map((relido) => relido.trecho.rotulo).join(', ');
    const releitura = this.ligado()
      ? `O reranker releu ${resultado.leituras} candidatos.`
      : 'O reranker está desligado.';
    return `Ordem da busca e ordem final. ${releitura} Enviados ao modelo: ${enviados || 'nenhum'}.`;
  }
}
