import { ConfiguracaoReranking, ExercicioReranking } from '../models';
import { CENARIO_MANUAL } from './cenario-manual';

const FUNIL_ATUAL: ConfiguracaoReranking = {
  pergunta: 'almoco',
  reranker: 'ligado',
  candidatos: 3,
  quantidade: 3,
  notaMinima: 0,
};

export const EXERCICIO_RERANKER_SEM_ESCOLHA: ExercicioReranking = {
  assunto: 'reranking',
  id: 'reranker-sem-escolha',
  licao: 'reranking',
  titulo: 'O reranker que não muda nada',
  minutos: 3,
  nivel: 'Intermediário',
  situacao: [
    'O time colocou um reranker e as respostas continuaram iguais, só que mais lentas. A busca traz 3 candidatos, o reranker lê os 3, e os 3 vão para o modelo.',
    'Nesta pergunta, o limite de refeições está no manual, mas nunca chega ao modelo.',
  ],
  pergunta: 'O que você muda?',
  cenario: CENARIO_MANUAL,
  configuracao: FUNIL_ATUAL,
  opcoes: [
    {
      id: 'modelo',
      texto: 'Trocar por um reranker maior',
      certa: false,
      veredito: 'Ele lê melhor os mesmos três',
      explicacao:
        'O trecho do limite não está entre os candidatos. Um modelo mais forte ordenaria com mais cuidado uma lista que não tem a resposta.',
      configuracao: { ...FUNIL_ATUAL },
    },
    {
      id: 'minima',
      texto: 'Exigir nota mínima de 0,5',
      certa: false,
      veredito: 'O erro virou silêncio',
      explicacao:
        'Nenhum dos três responde, e o corte mostra isso. É melhor que uma resposta errada, mas o trecho certo continua fora da lista.',
      configuracao: { ...FUNIL_ATUAL, notaMinima: 0.5 },
    },
    {
      id: 'primeiro',
      texto: 'Enviar só o primeiro colocado',
      certa: false,
      veredito: 'Menos texto, mesma falta',
      explicacao:
        'O contexto fica menor e mais barato. Só que o melhor de três trechos errados continua errado.',
      configuracao: { ...FUNIL_ATUAL, quantidade: 1 },
    },
    {
      id: 'candidatos',
      texto: 'Buscar 8 candidatos e continuar enviando 3',
      certa: true,
      veredito: 'Agora existe o que escolher',
      explicacao:
        'Com 3 entrando e 3 saindo, o reranker só trocava a ordem. Com 8 candidatos, ele encontra o limite de refeições no fim da lista e o leva para o topo.',
      configuracao: { ...FUNIL_ATUAL, candidatos: 8 },
    },
  ],
};
