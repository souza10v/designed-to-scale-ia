import { ConfiguracaoVetorial, ExercicioEmbeddings } from '../models';
import { CENARIO_MANUAL } from './cenario-manual';

const DEPOIS_DA_TROCA: ConfiguracaoVetorial = {
  pergunta: 'taxi',
  busca: 'significado',
  quantidade: 2,
  notaMinima: 0,
  regioes: 6,
  somenteVigentes: true,
  modeloPergunta: 'novo',
  modeloTrechos: 'antigo',
};

export const EXERCICIO_TROCA_DE_MODELO: ExercicioEmbeddings = {
  assunto: 'embeddings',
  id: 'troca-de-modelo',
  licao: 'embeddings-e-banco-vetorial',
  titulo: 'A busca enlouqueceu depois da atualização',
  minutos: 3,
  nivel: 'Intermediário',
  situacao: [
    'Ontem o time trocou o modelo de embedding por um mais novo. Desde então, quem pergunta sobre táxi recebe trechos sobre notebook e códigos de erro.',
    'Nenhum erro aparece no sistema, e os documentos não mudaram.',
  ],
  pergunta: 'O que resolve?',
  cenario: CENARIO_MANUAL,
  configuracao: DEPOIS_DA_TROCA,
  opcoes: [
    {
      id: 'quantidade',
      texto: 'Enviar cinco trechos em vez de dois',
      certa: false,
      veredito: 'Mais trechos do lugar errado',
      explicacao:
        'A pergunta caiu em outra parte do mapa. Aumentar a quantidade só traz mais vizinhos desse lugar, e o táxi continua longe.',
      configuracao: { ...DEPOIS_DA_TROCA, quantidade: 5 },
    },
    {
      id: 'minima',
      texto: 'Exigir nota mínima de 0,75',
      certa: false,
      veredito: 'Parou de errar, mas não responde',
      explicacao:
        'As notas estão baixas, e nenhum trecho passa no corte. É uma boa proteção enquanto você corrige, mas quem pergunta continua sem resposta.',
      configuracao: { ...DEPOIS_DA_TROCA, notaMinima: 0.75 },
    },
    {
      id: 'vetores',
      texto: 'Gerar de novo os vetores dos documentos com o modelo novo',
      certa: true,
      veredito: 'Pergunta e documentos no mesmo mapa',
      explicacao:
        'Cada modelo cria o próprio mapa. A pergunta usava o novo, e os documentos, o antigo. O sistema não acusou nada porque os vetores têm o mesmo tamanho.',
      configuracao: { ...DEPOIS_DA_TROCA, modeloTrechos: 'novo' },
    },
    {
      id: 'regioes',
      texto: 'Trocar o índice, para visitar menos regiões',
      certa: false,
      veredito: 'Mais rápido e igualmente errado',
      explicacao:
        'O índice decide quantos vetores comparar, não o que eles significam. Ele chega mais depressa ao mesmo lugar errado.',
      configuracao: { ...DEPOIS_DA_TROCA, regioes: 2 },
    },
  ],
};
