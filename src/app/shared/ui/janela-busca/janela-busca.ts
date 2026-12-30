import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ItemBusca } from '../../../core/models';
import { Icone } from '../icone/icone';

const MAXIMO_DE_RESULTADOS = 12;

@Component({
  selector: 'app-janela-busca',
  imports: [RouterLink, Icone],
  templateUrl: './janela-busca.html',
  styleUrl: './janela-busca.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JanelaBusca {
  readonly itens = input.required<readonly ItemBusca[]>();
  readonly aberto = input.required<boolean>();
  readonly fechar = output();

  protected readonly termo = signal('');
  protected readonly resultados = computed(() => this.filtra(this.termo()));

  private readonly janela = viewChild.required<ElementRef<HTMLDialogElement>>('janela');

  constructor() {
    effect(() => this.sincronizaJanela(this.aberto()));
  }

  protected fechaPeloFundo(evento: MouseEvent) {
    if (evento.target === this.janela().nativeElement) {
      this.fechar.emit();
    }
  }

  protected mudaTermo(evento: Event) {
    this.termo.set((evento.target as HTMLInputElement).value);
  }

  private filtra(termo: string): ItemBusca[] {
    const procurado = this.simplifica(termo.trim());
    return this.itens()
      .filter((item) => this.simplifica(`${item.titulo} ${item.texto}`).includes(procurado))
      .slice(0, MAXIMO_DE_RESULTADOS);
  }

  private simplifica(texto: string): string {
    return texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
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
