import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';
import { Armazenamento } from './armazenamento';

type NomeTema = 'claro' | 'escuro';

const CHAVE_TEMA = 'tema';

@Injectable({ providedIn: 'root' })
export class Tema {
  private readonly armazenamento = inject(Armazenamento);
  private readonly documento = inject(DOCUMENT);

  readonly atual = signal<NomeTema>(
    this.armazenamento.le<NomeTema>(CHAVE_TEMA, this.preferenciaDoSistema()),
  );

  constructor() {
    effect(() => {
      this.documento.documentElement.dataset['tema'] = this.atual();
    });
  }

  alterna(): void {
    this.atual.update((tema) => (tema === 'claro' ? 'escuro' : 'claro'));
    this.armazenamento.grava(CHAVE_TEMA, this.atual());
  }

  private preferenciaDoSistema(): NomeTema {
    const janela = this.documento.defaultView;
    const prefereEscuro = janela?.matchMedia?.('(prefers-color-scheme: dark)').matches;
    return prefereEscuro ? 'escuro' : 'claro';
  }
}
