import { DestroyRef, Signal, inject, signal } from '@angular/core';

const TELA_ESTREITA = '(max-width: 640px)';

export function observaTelaEstreita(): Signal<boolean> {
  const destroyRef = inject(DestroyRef);
  const estreita = signal(false);
  const consulta = window.matchMedia?.(TELA_ESTREITA);
  if (!consulta) {
    return estreita;
  }
  const atualiza = () => estreita.set(consulta.matches);
  atualiza();
  consulta.addEventListener('change', atualiza);
  destroyRef.onDestroy(() => consulta.removeEventListener('change', atualiza));
  return estreita;
}
