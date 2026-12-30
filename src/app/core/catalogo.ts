import { Injectable } from '@angular/core';
import { CURSOS } from './conteudo/cursos';
import { EXERCICIO_PLANO_ERRADO } from './conteudo/exercicio-plano-errado';
import { EXERCICIO_TROCA_DE_MODELO } from './conteudo/exercicio-troca-de-modelo';
import { EXERCICIO_FUSAO_DESIGUAL } from './conteudo/exercicio-fusao-desigual';
import { LICAO_BUSCA_HIBRIDA } from './conteudo/licao-busca-hibrida';
import { EXERCICIO_RERANKER_SEM_ESCOLHA } from './conteudo/exercicio-reranker-sem-escolha';
import { EXERCICIO_FONTE_SEM_RESPALDO } from './conteudo/exercicio-fonte-sem-respaldo';
import { LICAO_CHUNKING } from './conteudo/licao-chunking';
import { LICAO_CITACOES } from './conteudo/licao-citacoes';
import { LICAO_EMBEDDINGS } from './conteudo/licao-embeddings';
import { LICAO_RERANKING } from './conteudo/licao-reranking';
import { Curso, Exercicio, ItemBusca, LicaoCompleta, LicaoResumo } from './models';

@Injectable({ providedIn: 'root' })
export class Catalogo {
  readonly licoes: readonly LicaoCompleta[] = [
    LICAO_CHUNKING,
    LICAO_EMBEDDINGS,
    LICAO_BUSCA_HIBRIDA,
    LICAO_RERANKING,
    LICAO_CITACOES,
  ];
  readonly exercicios: readonly Exercicio[] = [
    EXERCICIO_PLANO_ERRADO,
    EXERCICIO_TROCA_DE_MODELO,
    EXERCICIO_FUSAO_DESIGUAL,
    EXERCICIO_RERANKER_SEM_ESCOLHA,
    EXERCICIO_FONTE_SEM_RESPALDO,
  ];

  readonly cursos: readonly Curso[] = CURSOS;

  itensDeBusca(): ItemBusca[] {
    const etapas = this.licoes.flatMap((licao) =>
      licao.etapas.map((etapa, indice) => ({
        titulo: etapa.titulo,
        texto: etapa.destaque,
        origem: `${this.resumoDaLicao(licao.id)?.titulo}, etapa ${indice + 1}`,
        rota: ['/licoes', licao.id, indice + 1],
      })),
    );
    const exercicios = this.exercicios.map((exercicio) => ({
      titulo: exercicio.titulo,
      texto: exercicio.situacao[0],
      origem: 'Exercício',
      rota: ['/exercicios', exercicio.id],
    }));
    const cursos = this.cursos.map((curso) => ({
      titulo: curso.titulo,
      texto: curso.descricao,
      origem: 'Curso',
      rota: ['/cursos', curso.id],
    }));
    return [...etapas, ...exercicios, ...cursos];
  }

  curso(id: string): Curso | undefined {
    return this.cursos.find((curso) => curso.id === id);
  }

  cursoDaLicao(idLicao: string): Curso | undefined {
    return this.cursos.find((curso) => curso.licoes.some((licao) => licao.id === idLicao));
  }

  resumoDaLicao(idLicao: string): LicaoResumo | undefined {
    return this.cursoDaLicao(idLicao)?.licoes.find((licao) => licao.id === idLicao);
  }

  licao(id: string): LicaoCompleta | undefined {
    return this.licoes.find((licao) => licao.id === id);
  }

  exercicio(id: string): Exercicio | undefined {
    return this.exercicios.find((exercicio) => exercicio.id === id);
  }

  exerciciosDoCurso(curso: Curso): Exercicio[] {
    return this.exercicios.filter((exercicio) =>
      curso.licoes.some((licao) => licao.id === exercicio.licao),
    );
  }
}
