import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalogo } from '../../core/catalogo';
import { Progresso } from '../../core/progresso';
import { Icone } from '../../shared/ui/icone/icone';

@Component({
  selector: 'app-praticar',
  imports: [RouterLink, Icone],
  templateUrl: './praticar.html',
  styleUrl: './praticar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Praticar {
  private readonly catalogo = inject(Catalogo);
  private readonly progresso = inject(Progresso);

  protected readonly exercicios = computed(() =>
    this.catalogo.exercicios().map((exercicio) => ({
      dados: exercicio,
      licao: this.catalogo.resumoDaLicao(exercicio.licao)?.titulo,
      resolvido: this.progresso.exercicioResolvido(exercicio.id),
    })),
  );
  protected readonly resolvidos = computed(
    () => this.exercicios().filter((exercicio) => exercicio.resolvido).length,
  );
}
