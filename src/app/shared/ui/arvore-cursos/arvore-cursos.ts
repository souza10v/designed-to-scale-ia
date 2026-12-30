import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CursoComProgresso } from '../../../core/models';
import { Icone } from '../icone/icone';

@Component({
  selector: 'app-arvore-cursos',
  imports: [RouterLink, Icone],
  templateUrl: './arvore-cursos.html',
  styleUrl: './arvore-cursos.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ArvoreCursos {
  readonly cursos = input.required<readonly CursoComProgresso[]>();
  readonly licaoAtual = input('');
  readonly navegar = output();

  protected readonly totalLicoes = computed(() =>
    this.cursos().reduce((soma, curso) => soma + curso.licoes.length, 0),
  );
  protected readonly totalConcluidas = computed(() =>
    this.cursos().reduce((soma, curso) => soma + curso.concluidas, 0),
  );

  protected contemAtual(curso: CursoComProgresso): boolean {
    return curso.licoes.some((licao) => licao.id === this.licaoAtual());
  }
}
