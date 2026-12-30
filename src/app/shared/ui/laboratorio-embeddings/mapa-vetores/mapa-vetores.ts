import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import {
  Laje,
  Ponto,
  desenhaLaje,
  desloca,
  ponto,
  tracaPoligono,
} from '../../../../core/isometria';
import {
  PosicaoNoMapa,
  afastaVizinhos,
  medeDistancia,
  projetaVetor,
} from '../../../../core/mapa-vetorial';
import { formataNota } from '../../../../core/metricas-embeddings';
import {
  CenarioVetorial,
  Medidor,
  ResultadoVetorial,
  TipoBusca,
  TrechoAvaliado,
} from '../../../../core/models';
import { listaRegioes } from '../../../../core/simulador-embeddings';
import { observaTelaEstreita } from '../../../../core/tela-estreita';
import { CENA_MAPA_ESTREITA, CENA_MAPA_LARGA } from '../../palco-isometrico/cenas';
import { EtiquetaIsometrica } from '../../palco-isometrico/etiqueta-isometrica/etiqueta-isometrica';
import { distribuiEtiquetas } from '../../palco-isometrico/etiquetas';
import { PalcoIsometrico } from '../../palco-isometrico/palco-isometrico';

interface Prancha {
  canto: Ponto;
  meiaLargura: number;
}

interface PontoNoMapa {
  avaliado: TrechoAvaliado;
  posicao: PosicaoNoMapa;
  local: Ponto;
}

const PRANCHA_LARGA: Prancha = { canto: ponto(300, 170), meiaLargura: 230 };
const PRANCHA_ESTREITA: Prancha = { canto: ponto(10, 150), meiaLargura: 180 };
const CELULAS_POR_LADO = 14;
const MEIA_LARGURA_DO_CUBO = 8;
const ALTURA_DO_CUBO = 9;
const ALTURA_DO_PINO = 34;

@Component({
  selector: 'app-mapa-vetores',
  imports: [EtiquetaIsometrica, PalcoIsometrico],
  templateUrl: './mapa-vetores.html',
  styleUrl: './mapa-vetores.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MapaVetores {
  readonly cenario = input.required<CenarioVetorial>();
  readonly resultado = input.required<ResultadoVetorial>();
  readonly busca = input.required<TipoBusca>();
  readonly pausado = input(false);
  readonly execucao = input(0);

  private readonly estreita = observaTelaEstreita();
  private readonly prancha = computed(() => (this.estreita() ? PRANCHA_ESTREITA : PRANCHA_LARGA));

  protected readonly cena = computed(() =>
    this.estreita() ? CENA_MAPA_ESTREITA : CENA_MAPA_LARGA,
  );
  protected readonly porSignificado = computed(() => this.busca() === 'significado');
  protected readonly base = computed(() => this.desenhaBase(this.prancha()));
  protected readonly pontos = computed(() => this.posicionaTrechos(this.resultado().trechos));
  protected readonly celulas = computed(() => this.desenhaCelulas(this.pontos()));
  protected readonly cubos = computed(() => this.pontos().map((item) => this.desenhaCubo(item)));
  protected readonly pino = computed(() => this.desenhaPino(this.resultado().vetorPergunta));
  protected readonly etiquetas = computed(() => this.posicionaEtiquetas(this.pontos()));
  protected readonly medidor = computed(() => this.montaMedidor(this.resultado()));
  protected readonly descricao = computed(() => this.descreve(this.resultado()));

  private posicionaTrechos(trechos: TrechoAvaliado[]): PontoNoMapa[] {
    const posicoes = afastaVizinhos(trechos.map((avaliado) => projetaVetor(avaliado.vetor)));
    return trechos
      .map((avaliado, indice) => ({
        avaliado,
        posicao: posicoes[indice],
        local: this.localiza(posicoes[indice]),
      }))
      .sort((primeiro, segundo) => primeiro.local.vertical - segundo.local.vertical);
  }

  private localiza(posicao: PosicaoNoMapa): Ponto {
    const { canto, meiaLargura } = this.prancha();
    return desloca(
      canto,
      meiaLargura * (posicao.direita + posicao.cima),
      (meiaLargura / 2) * (posicao.direita - posicao.cima),
    );
  }

  private desenhaBase({ canto, meiaLargura }: Prancha): Laje {
    const cantos = [
      desloca(canto, -10, 0),
      desloca(canto, meiaLargura, -meiaLargura / 2 - 5),
      desloca(canto, meiaLargura * 2 + 10, 0),
      desloca(canto, meiaLargura, meiaLargura / 2 + 5),
    ];
    return desenhaLaje(cantos, 9, 12);
  }

  private desenhaCelulas(pontos: PontoNoMapa[]) {
    const regioes = listaRegioes(this.cenario().trechos);
    const visitadas = new Set(
      pontos.filter((item) => item.avaliado.consultado).map((item) => item.avaliado.trecho.regiao),
    );
    const lado = 1 / CELULAS_POR_LADO;

    return Array.from({ length: CELULAS_POR_LADO ** 2 }, (_, indice) => {
      const direita = (indice % CELULAS_POR_LADO) * lado;
      const cima = Math.floor(indice / CELULAS_POR_LADO) * lado;
      const centro = { direita: direita + lado / 2, cima: cima + lado / 2 };
      const regiao = this.encontraRegiao(centro, pontos);
      return {
        indice,
        classe: `celula regiao-${regioes.indexOf(regiao)}`,
        apagada: !visitadas.has(regiao),
        traco: tracaPoligono([
          this.localiza({ direita, cima }),
          this.localiza({ direita, cima: cima + lado }),
          this.localiza({ direita: direita + lado, cima: cima + lado }),
          this.localiza({ direita: direita + lado, cima }),
        ]),
      };
    });
  }

  private encontraRegiao(centro: PosicaoNoMapa, pontos: PontoNoMapa[]): string {
    const maisPerto = pontos.reduce((melhor, candidato) =>
      medeDistancia(centro, candidato.posicao) < medeDistancia(centro, melhor.posicao)
        ? candidato
        : melhor,
    );
    return maisPerto.avaliado.trecho.regiao;
  }

  private desenhaCubo({ avaliado, local }: PontoNoMapa) {
    const meia = MEIA_LARGURA_DO_CUBO;
    const topo = desloca(local, 0, -ALTURA_DO_CUBO);
    const esquerda = desloca(topo, -meia, 0);
    const direita = desloca(topo, meia, 0);
    const frente = desloca(topo, 0, meia / 2);
    return {
      id: avaliado.trecho.id,
      classe: `cubo ${this.escolheClasse(avaliado)}`,
      tampa: tracaPoligono([esquerda, desloca(topo, 0, -meia / 2), direita, frente]),
      frente: tracaPoligono([
        esquerda,
        frente,
        desloca(frente, 0, ALTURA_DO_CUBO),
        desloca(esquerda, 0, ALTURA_DO_CUBO),
      ]),
      lado: tracaPoligono([
        frente,
        direita,
        desloca(direita, 0, ALTURA_DO_CUBO),
        desloca(frente, 0, ALTURA_DO_CUBO),
      ]),
    };
  }

  private escolheClasse(avaliado: TrechoAvaliado): string {
    if (avaliado.enviado) {
      return avaliado.necessario ? 'certo' : 'enviado';
    }
    if (avaliado.necessario) {
      return 'faltou';
    }
    return avaliado.consultado ? 'comum' : 'fora';
  }

  private desenhaPino(vetorPergunta: number[]) {
    const pe = this.localiza(projetaVetor(vetorPergunta));
    const cabeca = desloca(pe, 0, -ALTURA_DO_PINO);
    const ligacoes = this.pontos()
      .filter((item) => item.avaliado.enviado)
      .map((item) => ({ id: item.avaliado.trecho.id, destino: item.local }));
    return { pe, cabeca, ligacoes };
  }

  private posicionaEtiquetas(pontos: PontoNoMapa[]) {
    const pedidos = pontos
      .filter(({ avaliado }) => avaliado.enviado || avaliado.necessario)
      .map(({ avaliado, local }) => ({
        id: avaliado.trecho.id,
        texto: avaliado.enviado
          ? `${avaliado.trecho.rotulo} ${formataNota(avaliado.nota)}`
          : avaliado.trecho.rotulo,
        ancora: desloca(local, 0, -ALTURA_DO_CUBO),
      }));
    return distribuiEtiquetas(pedidos, this.cena().largura);
  }

  private montaMedidor(resultado: ResultadoVetorial): Medidor | null {
    const melhor = resultado.enviados[0];
    if (!this.porSignificado() || !melhor) {
      return null;
    }
    return {
      rotulo: 'nota',
      percentual: Math.max(0, melhor.nota) * 100,
      valor: formataNota(melhor.nota),
      tom: melhor.necessario ? 'ok' : 'erro',
    };
  }

  private descreve(resultado: ResultadoVetorial): string {
    const enviados = resultado.enviados
      .map((avaliado) => `${avaliado.trecho.rotulo} com nota ${formataNota(avaliado.nota)}`)
      .join(', ');
    return (
      `Mapa com ${resultado.trechos.length} trechos e a pergunta "${resultado.pergunta.texto}". ` +
      `Foram feitas ${resultado.comparacoes} comparações. ` +
      `Enviados ao modelo: ${enviados || 'nenhum'}.`
    );
  }
}
