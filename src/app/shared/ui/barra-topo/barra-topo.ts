import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icone } from '../icone/icone';
import { NavegacaoPrincipal } from '../navegacao-principal/navegacao-principal';

@Component({
  selector: 'app-barra-topo',
  imports: [RouterLink, Icone, NavegacaoPrincipal],
  templateUrl: './barra-topo.html',
  styleUrl: './barra-topo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BarraTopo {
  readonly escuro = input.required<boolean>();
  readonly abrirMenu = output();
  readonly abrirBusca = output();
  readonly alternarTema = output();
}
