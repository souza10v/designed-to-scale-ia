import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  it('mostra o nome do app e alterna o tema', async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ imports: [App], providers: [provideRouter([])] });
    const tela = TestBed.createComponent(App);
    await tela.whenStable();
    const elemento = tela.nativeElement as HTMLElement;

    expect(elemento.querySelector('.marca')?.textContent).toContain('Engenharia de IA');

    elemento.querySelector<HTMLButtonElement>('[aria-label="Usar tema escuro"]')?.click();
    await tela.whenStable();
    expect(document.documentElement.dataset['tema']).toBe('escuro');
  });
});
