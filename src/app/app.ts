import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Catalogo } from './core/catalogo';
import { Progresso } from './core/progresso';
import { Tema } from './core/tema';
import { BarraTopo } from './shared/ui/barra-topo/barra-topo';
import { JanelaBusca } from './shared/ui/janela-busca/janela-busca';
import { MenuLateral } from './shared/ui/menu-lateral/menu-lateral';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BarraTopo, JanelaBusca, MenuLateral],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown)': 'aoTeclar($event)' },
})
export class App {
  private readonly catalogo = inject(Catalogo);
  private readonly progresso = inject(Progresso);
  private readonly tema = inject(Tema);

  protected readonly cursos = this.progresso.cursos;
  protected readonly itensDeBusca = computed(() => this.catalogo.itensDeBusca());
  protected readonly menuAberto = signal(false);
  protected readonly buscaAberta = signal(false);
  protected readonly escuro = computed(() => this.tema.atual() === 'escuro');

  protected abreBusca() {
    this.buscaAberta.set(true);
    this.catalogo.carregaTudo();
  }

  protected alternaTema() {
    this.tema.alterna();
  }

  protected aoTeclar(evento: KeyboardEvent) {
    const temModificador = evento.metaKey || evento.ctrlKey;
    if (temModificador && evento.key.toLowerCase() === 'k') {
      evento.preventDefault();
      this.abreBusca();
    }
  }
}
