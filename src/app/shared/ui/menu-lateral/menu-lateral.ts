import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  effect,
  input,
  output,
  viewChild,
} from '@angular/core';
import { CursoComProgresso } from '../../../core/models';
import { ArvoreCursos } from '../arvore-cursos/arvore-cursos';
import { Icone } from '../icone/icone';
import { NavegacaoPrincipal } from '../navegacao-principal/navegacao-principal';

@Component({
  selector: 'app-menu-lateral',
  imports: [ArvoreCursos, Icone, NavegacaoPrincipal],
  templateUrl: './menu-lateral.html',
  styleUrl: './menu-lateral.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuLateral {
  readonly cursos = input.required<readonly CursoComProgresso[]>();
  readonly licaoAtual = input('');
  readonly aberto = input.required<boolean>();
  readonly fechar = output();

  private readonly janela = viewChild.required<ElementRef<HTMLDialogElement>>('janela');

  constructor() {
    effect(() => this.sincronizaJanela(this.aberto()));
  }

  protected fechaPeloFundo(evento: MouseEvent) {
    if (evento.target === this.janela().nativeElement) {
      this.fechar.emit();
    }
  }

  private sincronizaJanela(aberto: boolean) {
    const janela = this.janela().nativeElement;
    if (aberto && !janela.open) {
      janela.showModal();
    }
    if (!aberto && janela.open) {
      janela.close();
    }
  }
}
