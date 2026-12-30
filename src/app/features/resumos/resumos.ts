import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalogo } from '../../core/catalogo';
import { Icone } from '../../shared/ui/icone/icone';

@Component({
  selector: 'app-resumos',
  imports: [RouterLink, Icone],
  templateUrl: './resumos.html',
  styleUrl: './resumos.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Resumos {
  private readonly catalogo = inject(Catalogo);

  protected readonly licoes = computed(() =>
    this.catalogo.licoes().map((licao) => ({
      dados: licao,
      titulo: this.catalogo.resumoDaLicao(licao.id)?.titulo,
    })),
  );
}
