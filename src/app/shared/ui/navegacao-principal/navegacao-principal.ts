import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Icone, NomeIcone } from '../icone/icone';

interface ItemNavegacao {
  rota: string;
  rotulo: string;
  icone: NomeIcone;
}

@Component({
  selector: 'app-navegacao-principal',
  imports: [RouterLink, RouterLinkActive, Icone],
  templateUrl: './navegacao-principal.html',
  styleUrl: './navegacao-principal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavegacaoPrincipal {
  readonly navegar = output();

  protected readonly itens: readonly ItemNavegacao[] = [
    { rota: '/licoes', rotulo: 'Aprender', icone: 'livro' },
    { rota: '/exercicios', rotulo: 'Praticar', icone: 'alvo' },
    { rota: '/cursos', rotulo: 'Cursos', icone: 'cursos' },
    { rota: '/resumos', rotulo: 'Resumos', icone: 'resumo' },
  ];
}
