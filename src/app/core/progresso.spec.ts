import { TestBed } from '@angular/core/testing';
import { LICAO_CHUNKING } from './conteudo/licao-chunking';
import { Progresso } from './progresso';

describe('Progresso', () => {
  beforeEach(() => localStorage.clear());

  it('conclui a lição só depois de todas as etapas', () => {
    const progresso = TestBed.inject(Progresso);
    const total = LICAO_CHUNKING.etapas.length;

    for (let etapa = 1; etapa < total; etapa++) {
      progresso.registraEtapa('chunking', etapa);
    }
    expect(progresso.licaoConcluida('chunking')).toBe(false);

    progresso.registraEtapa('chunking', total);
    expect(progresso.licaoConcluida('chunking')).toBe(true);
  });

  it('recupera o que foi guardado no navegador', () => {
    TestBed.inject(Progresso).registraExercicio('plano-errado');
    TestBed.resetTestingModule();

    expect(TestBed.inject(Progresso).exercicioResolvido('plano-errado')).toBe(true);
  });

  it('começa vazio quando o conteúdo guardado está corrompido', () => {
    localStorage.setItem('engenharia-ia:etapas', '{quebrado');

    expect(TestBed.inject(Progresso).etapasDaLicao('chunking')).toEqual([]);
  });
});
