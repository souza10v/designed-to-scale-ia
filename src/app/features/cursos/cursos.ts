import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Progresso } from '../../core/progresso';
import { Icone } from '../../shared/ui/icone/icone';

@Component({
  selector: 'app-cursos',
  imports: [RouterLink, Icone],
  templateUrl: './cursos.html',
  styleUrl: './cursos.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cursos {
  protected readonly cursos = inject(Progresso).cursos;
}
