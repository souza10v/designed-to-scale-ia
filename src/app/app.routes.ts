import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn, Routes } from '@angular/router';
import { Catalogo } from './core/catalogo';

const NOME_DO_APP = 'Engenharia de IA';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'licoes/chunking/1' },
  { path: 'licoes', pathMatch: 'full', redirectTo: 'licoes/chunking/1' },
  {
    path: 'cursos',
    title: montaTitulo('Cursos'),
    loadComponent: () => import('./features/cursos/cursos').then((modulo) => modulo.Cursos),
  },
  {
    path: 'exercicios',
    title: montaTitulo('Praticar'),
    resolve: { conteudo: carregaTudo },
    loadComponent: () => import('./features/praticar/praticar').then((modulo) => modulo.Praticar),
  },
  {
    path: 'resumos',
    title: montaTitulo('Resumos'),
    resolve: { conteudo: carregaTudo },
    loadComponent: () => import('./features/resumos/resumos').then((modulo) => modulo.Resumos),
  },
  {
    path: 'cursos/:idCurso',
    title: tituloDoCurso,
    resolve: { conteudo: carregaCurso },
    loadComponent: () => import('./features/curso/curso').then((modulo) => modulo.Curso),
  },
  {
    path: 'licoes/:idLicao',
    pathMatch: 'full',
    redirectTo: 'licoes/:idLicao/1',
  },
  {
    path: 'licoes/:idLicao/:etapa',
    title: tituloDaLicao,
    resolve: { conteudo: carregaLicao },
    loadComponent: () => import('./features/licao/licao').then((modulo) => modulo.Licao),
  },
  {
    path: 'exercicios/:idExercicio',
    title: tituloDoExercicio,
    resolve: { conteudo: carregaTudo },
    loadComponent: () =>
      import('./features/exercicio/exercicio').then((modulo) => modulo.Exercicio),
  },
  {
    path: '**',
    title: NOME_DO_APP,
    loadComponent: () =>
      import('./shared/ui/nao-encontrado/nao-encontrado').then((modulo) => modulo.NaoEncontrado),
  },
];

function tituloDoCurso(rota: ActivatedRouteSnapshot): string {
  return montaTitulo(inject(Catalogo).curso(rota.params['idCurso'])?.titulo);
}

function tituloDaLicao(rota: ActivatedRouteSnapshot): string {
  return montaTitulo(inject(Catalogo).resumoDaLicao(rota.params['idLicao'])?.titulo);
}

async function tituloDoExercicio(rota: ActivatedRouteSnapshot): Promise<string> {
  const catalogo = inject(Catalogo);
  await catalogo.carregaTudo();
  return montaTitulo(catalogo.exercicio(rota.params['idExercicio'])?.titulo);
}

function carregaCurso(rota: ActivatedRouteSnapshot): ReturnType<ResolveFn<void>> {
  return inject(Catalogo).carregaCurso(rota.params['idCurso']);
}

function carregaLicao(rota: ActivatedRouteSnapshot): ReturnType<ResolveFn<void>> {
  return inject(Catalogo).carregaLicao(rota.params['idLicao']);
}

function carregaTudo(): ReturnType<ResolveFn<void>> {
  return inject(Catalogo).carregaTudo();
}

function montaTitulo(pagina: string | undefined): string {
  return pagina ? `${pagina} · ${NOME_DO_APP}` : NOME_DO_APP;
}
