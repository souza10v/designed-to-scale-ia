import { ConteudoFluxo } from './monta';

export const CARREGADORES: Record<string, () => Promise<ConteudoFluxo[]>> = {
  rag: () => import('./rag').then((modulo) => modulo.CONTEUDOS),
  fundamentos: () => import('./fundamentos').then((modulo) => modulo.CONTEUDOS),
  modelos: () => import('./modelos').then((modulo) => modulo.CONTEUDOS),
  agentes: () => import('./agentes').then((modulo) => modulo.CONTEUDOS),
  avaliacao: () => import('./avaliacao').then((modulo) => modulo.CONTEUDOS),
  producao: () => import('./producao').then((modulo) => modulo.CONTEUDOS),
};
