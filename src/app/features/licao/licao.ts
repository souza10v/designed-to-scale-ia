import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Catalogo } from '../../core/catalogo';
import { listaMudancas } from '../../core/mudancas';
import { Progresso } from '../../core/progresso';
import { ArvoreCursos } from '../../shared/ui/arvore-cursos/arvore-cursos';
import { Etiquetas } from '../../shared/ui/etiquetas/etiquetas';
import { Icone } from '../../shared/ui/icone/icone';
import { NaoEncontrado } from '../../shared/ui/nao-encontrado/nao-encontrado';
import { ExplicacaoEtapa } from './explicacao-etapa/explicacao-etapa';
import { LinhaEtapas } from './linha-etapas/linha-etapas';
import { PalcoChunking } from './palco-chunking/palco-chunking';
import { PalcoCitacoes } from './palco-citacoes/palco-citacoes';
import { PalcoEmbeddings } from './palco-embeddings/palco-embeddings';
import { PalcoFluxo } from './palco-fluxo/palco-fluxo';
import { PalcoHibrida } from './palco-hibrida/palco-hibrida';
import { PalcoReranking } from './palco-reranking/palco-reranking';

@Component({
  selector: 'app-licao',
  imports: [
    RouterLink,
    ArvoreCursos,
    Etiquetas,
    ExplicacaoEtapa,
    Icone,
    LinhaEtapas,
    NaoEncontrado,
    PalcoChunking,
    PalcoCitacoes,
    PalcoEmbeddings,
    PalcoFluxo,
    PalcoHibrida,
    PalcoReranking,
  ],
  templateUrl: './licao.html',
  styleUrl: './licao.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown)': 'aoTeclar($event)' },
})
export class Licao {
  private readonly catalogo = inject(Catalogo);
  private readonly progresso = inject(Progresso);
  private readonly router = inject(Router);

  readonly idLicao = input.required<string>();
  readonly etapa = input<string>();

  protected readonly pausado = signal(false);
  protected readonly execucao = signal(0);
  protected readonly licao = computed(() => this.catalogo.licao(this.idLicao()));
  protected readonly resumo = computed(() => this.catalogo.resumoDaLicao(this.idLicao()));
  protected readonly curso = computed(() => this.catalogo.cursoDaLicao(this.idLicao()));
  protected readonly cursos = this.progresso.cursos;
  protected readonly posicao = computed(() => this.descrevePosicao());
  protected readonly vistas = computed(() => this.progresso.etapasDaLicao(this.idLicao()));
  protected readonly numero = computed(() => this.leNumeroDaEtapa());
  protected readonly etapaAtual = computed(() => this.licao()?.etapas[this.numero() - 1]);
  protected readonly proxima = computed(() => this.licao()?.etapas[this.numero()]?.rotulo);
  protected readonly mudancas = computed(() => {
    const licao = this.licao();
    return licao ? listaMudancas(licao, this.numero()) : [];
  });

  constructor() {
    effect(() => this.registraVisita(this.idLicao(), this.numero()));
  }

  protected vaiPara(numero: number) {
    this.router.navigate(['/licoes', this.idLicao(), numero]);
  }

  protected volta() {
    if (this.numero() > 1) {
      this.vaiPara(this.numero() - 1);
    }
  }

  protected avanca() {
    const licao = this.licao();
    if (!licao) {
      return;
    }
    if (this.numero() < licao.etapas.length) {
      this.vaiPara(this.numero() + 1);
      return;
    }
    this.router.navigate(['/exercicios', licao.exercicio]);
  }

  protected aoTeclar(evento: KeyboardEvent) {
    const alvo = evento.target as HTMLElement;
    const temModificador = evento.ctrlKey || evento.metaKey || evento.altKey;
    if (temModificador || alvo.closest('input, textarea, dialog, pre')) {
      return;
    }
    if (evento.key.toLowerCase() === 'r') {
      this.pausado.set(false);
      this.execucao.update((execucao) => execucao + 1);
    }
    if (evento.key === ' ' && !alvo.closest('button, a, summary')) {
      evento.preventDefault();
      this.pausado.update((pausado) => !pausado);
    }
    if (evento.key === 'ArrowLeft') {
      this.volta();
    }
    if (evento.key === 'ArrowRight' && this.proxima()) {
      this.avanca();
    }
  }

  private descrevePosicao(): string {
    const licoes = this.curso()?.licoes ?? [];
    const indice = licoes.findIndex((licao) => licao.id === this.idLicao());
    return `Lição ${indice + 1} de ${licoes.length}`;
  }

  private leNumeroDaEtapa(): number {
    const total = this.licao()?.etapas.length ?? 1;
    const numero = Number(this.etapa() ?? 1);
    if (!Number.isInteger(numero)) {
      return 1;
    }
    return Math.min(Math.max(numero, 1), total);
  }

  private registraVisita(idLicao: string, numero: number) {
    untracked(() => {
      if (this.licao()) {
        this.progresso.registraEtapa(idLicao, numero);
      }
    });
  }
}
