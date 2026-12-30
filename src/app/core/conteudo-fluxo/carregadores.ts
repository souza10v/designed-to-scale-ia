import { ConteudoFluxo } from './monta';

export const CARREGADORES: Record<string, () => Promise<ConteudoFluxo[]>> = {
  rag: () => import('./rag').then((modulo) => modulo.CONTEUDOS),
};
