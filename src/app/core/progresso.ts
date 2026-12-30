import { Injectable, computed, inject, signal } from '@angular/core';
import { Armazenamento } from './armazenamento';
import { Catalogo } from './catalogo';
import { Curso } from './models';

const CHAVE_ETAPAS = 'etapas';
const CHAVE_EXERCICIOS = 'exercicios';

@Injectable({ providedIn: 'root' })
export class Progresso {
  private readonly armazenamento = inject(Armazenamento);
  private readonly catalogo = inject(Catalogo);

  private readonly etapasVistas = signal(
    this.armazenamento.le<Record<string, number[]>>(CHAVE_ETAPAS, {}),
  );
  private readonly exerciciosResolvidos = signal(
    this.armazenamento.le<string[]>(CHAVE_EXERCICIOS, []),
  );

  readonly cursos = computed(() =>
    this.catalogo.cursos.map((curso) => ({
      ...curso,
      concluidas: this.licoesConcluidas(curso),
    })),
  );

  etapasDaLicao(idLicao: string): number[] {
    return this.etapasVistas()[idLicao] ?? [];
  }

  registraEtapa(idLicao: string, etapa: number): void {
    const vistas = this.etapasDaLicao(idLicao);
    if (vistas.includes(etapa)) {
      return;
    }
    this.etapasVistas.update((atuais) => ({ ...atuais, [idLicao]: [...vistas, etapa] }));
    this.armazenamento.grava(CHAVE_ETAPAS, this.etapasVistas());
  }

  licaoConcluida(idLicao: string): boolean {
    const licao = this.catalogo.licao(idLicao);
    if (!licao) {
      return false;
    }
    return this.etapasDaLicao(idLicao).length === licao.etapas.length;
  }

  licoesConcluidas(curso: Curso): number {
    return curso.licoes.filter((licao) => this.licaoConcluida(licao.id)).length;
  }

  registraExercicio(idExercicio: string): void {
    if (this.exercicioResolvido(idExercicio)) {
      return;
    }
    this.exerciciosResolvidos.update((atuais) => [...atuais, idExercicio]);
    this.armazenamento.grava(CHAVE_EXERCICIOS, this.exerciciosResolvidos());
  }

  exercicioResolvido(idExercicio: string): boolean {
    return this.exerciciosResolvidos().includes(idExercicio);
  }
}
