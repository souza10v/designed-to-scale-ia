import { Injectable } from '@angular/core';

const PREFIXO = 'engenharia-ia:';

@Injectable({ providedIn: 'root' })
export class Armazenamento {
  le<Valor>(chave: string, padrao: Valor): Valor {
    try {
      const guardado = localStorage.getItem(PREFIXO + chave);
      return guardado === null ? padrao : (JSON.parse(guardado) as Valor);
    } catch {
      return padrao;
    }
  }

  grava(chave: string, valor: unknown): void {
    try {
      localStorage.setItem(PREFIXO + chave, JSON.stringify(valor));
    } catch {
      return;
    }
  }
}
