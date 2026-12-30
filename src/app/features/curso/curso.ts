import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalogo } from '../../core/catalogo';
import { Curso as DadosCurso } from '../../core/models';
import { Progresso } from '../../core/progresso';
import { NaoEncontrado } from '../../shared/ui/nao-encontrado/nao-encontrado';

@Component({
  selector: 'app-curso',
  imports: [RouterLink, NaoEncontrado],
  templateUrl: './curso.html',
  styleUrl: './curso.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Curso {
  private readonly catalogo = inject(Catalogo);
  private readonly progresso = inject(Progresso);

  readonly idCurso = input.required<string>();

  protected readonly curso = computed(() => this.catalogo.curso(this.idCurso()));
  protected readonly licoes = computed(() => this.montaLicoes(this.curso()));
  protected readonly exercicios = computed(() => this.montaExercicios(this.curso()));

  private montaLicoes(curso: DadosCurso | undefined) {
    return (curso?.licoes ?? []).map((licao) => ({
      id: licao.id,
      titulo: licao.titulo,
      disponivel: licao.disponivel,
      situacao: this.descreveSituacao(licao.id, licao.disponivel),
    }));
  }

  private montaExercicios(curso: DadosCurso | undefined) {
    if (!curso) {
      return [];
    }
    return this.catalogo.exerciciosDoCurso(curso).map((exercicio) => ({
      id: exercicio.id,
      titulo: exercicio.titulo,
      situacao: this.progresso.exercicioResolvido(exercicio.id) ? 'Resolvido' : 'Resolver',
    }));
  }

  private descreveSituacao(idLicao: string, disponivel: boolean): string {
    if (!disponivel) {
      return 'Em breve';
    }
    if (this.progresso.licaoConcluida(idLicao)) {
      return 'Concluída';
    }
    return this.progresso.etapasDaLicao(idLicao).length > 0 ? 'Continuar' : 'Começar';
  }
}
