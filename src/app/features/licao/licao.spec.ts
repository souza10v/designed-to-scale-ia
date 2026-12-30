import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';

describe('Licao', () => {
  let navegacao: RouterTestingHarness;

  beforeEach(async () => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding())],
    });
    navegacao = await RouterTestingHarness.create();
  });

  function elemento(): HTMLElement {
    return navegacao.routeNativeElement as HTMLElement;
  }

  it('avança para a próxima etapa', async () => {
    await navegacao.navigateByUrl('/licoes/chunking/1');
    elemento().querySelector<HTMLButtonElement>('.navegacao .botao-verde')?.click();
    await navegacao.fixture.whenStable();

    expect(elemento().querySelector('app-explicacao-etapa h2')?.textContent).toBe(
      'Do documento à resposta',
    );
  });

  it('muda a resposta quando a divisão passa a ser por seção e restaura depois', async () => {
    await navegacao.navigateByUrl('/licoes/chunking/1');
    const botoes = elemento().querySelectorAll<HTMLButtonElement>('app-seletor-opcoes button');
    botoes[1].click();
    await navegacao.fixture.whenStable();
    expect(elemento().querySelector('app-resposta-modelo strong')?.textContent?.trim()).toBe(
      'Resposta certa',
    );

    elemento().querySelector<HTMLButtonElement>('.restaurar')?.click();
    await navegacao.fixture.whenStable();
    expect(elemento().querySelector('app-resposta-modelo strong')?.textContent?.trim()).toBe(
      'Resposta errada',
    );
  });

  it('mostra o documento com os cortes quando a pessoa pede', async () => {
    await navegacao.navigateByUrl('/licoes/chunking/1');
    elemento().querySelector<HTMLButtonElement>('[aria-pressed="false"].botao')?.click();
    await navegacao.fixture.whenStable();

    expect(elemento().querySelectorAll('app-documento-fatiado .corte').length).toBe(5);
  });

  it.each(['/', '/licoes', '/licoes/chunking'])('abre a primeira etapa em %s', async (rota) => {
    await navegacao.navigateByUrl(rota);

    expect(elemento().querySelector('app-explicacao-etapa h2')?.textContent).toBe(
      'O assistente prometeu um reembolso',
    );
  });

  it('mostra a lição de embeddings e corrige a resposta ao buscar por significado', async () => {
    await navegacao.navigateByUrl('/licoes/embeddings-e-banco-vetorial/1');
    expect(elemento().querySelector('app-resposta-modelo strong')?.textContent?.trim()).toBe(
      'Resposta errada',
    );

    const botoes = elemento().querySelectorAll<HTMLButtonElement>('app-seletor-opcoes button');
    botoes[1].click();
    await navegacao.fixture.whenStable();
    expect(elemento().querySelector('app-resposta-modelo strong')?.textContent?.trim()).toBe(
      'Resposta certa',
    );
  });

  it('mostra o placar da busca híbrida', async () => {
    await navegacao.navigateByUrl('/licoes/busca-hibrida/3');
    elemento().querySelector<HTMLButtonElement>('[aria-pressed="false"].botao')?.click();
    await navegacao.fixture.whenStable();

    expect(elemento().querySelector('app-placar-fusao tbody th')?.textContent).toContain('Férias');
  });

  it('avisa quando a lição não existe', async () => {
    await navegacao.navigateByUrl('/licoes/inexistente/1');

    expect(elemento().textContent).toContain('Página não encontrada');
  });

  it('resolve o incidente ao escolher a opção certa', async () => {
    await navegacao.navigateByUrl('/exercicios/plano-errado');
    const opcoes = elemento().querySelectorAll<HTMLButtonElement>('app-opcoes-exercicio button');
    opcoes[2].click();
    await navegacao.fixture.whenStable();

    expect(elemento().querySelector('app-resposta-modelo strong')?.textContent?.trim()).toBe(
      'Resposta certa',
    );
    expect(localStorage.getItem('engenharia-ia:exercicios')).toContain('plano-errado');
  });
});
