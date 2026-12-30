import { ConfiguracaoHibrida, ExercicioHibrido } from '../models';
import { CENARIO_MANUAL } from './cenario-manual';

const FUSAO_ATUAL: ConfiguracaoHibrida = {
  pergunta: 'app',
  fusao: 'soma',
  pesoSignificado: 50,
  candidatos: 4,
  quantidade: 2,
};

export const EXERCICIO_FUSAO_DESIGUAL: ExercicioHibrido = {
  assunto: 'hibrida',
  id: 'fusao-desigual',
  licao: 'busca-hibrida',
  titulo: 'A híbrida que só ouve um lado',
  minutos: 3,
  nivel: 'Intermediário',
  situacao: [
    'O time ligou a busca híbrida somando as notas das duas buscas, com 50% para cada uma. Mesmo assim, os resultados quase não mudaram em relação à busca por palavras.',
    'Nesta pergunta, a busca por significado coloca a regra do táxi em primeiro lugar, mas ela não chega ao modelo.',
  ],
  pergunta: 'O que resolve a causa?',
  cenario: CENARIO_MANUAL,
  configuracao: FUSAO_ATUAL,
  opcoes: [
    {
      id: 'candidatos',
      texto: 'Pedir mais candidatos a cada busca',
      certa: false,
      veredito: 'O táxi já estava na lista',
      explicacao:
        'A regra do táxi é candidata desde o começo. Mais candidatos não ajudam quem já concorre e perde na conta.',
      configuracao: { ...FUSAO_ATUAL, candidatos: 6 },
    },
    {
      id: 'peso',
      texto: 'Subir o peso do significado para 60%',
      certa: false,
      veredito: 'O peso não corrige a unidade',
      explicacao:
        'As notas por palavras passam de 2, e as de significado param em 1. Um peso maior até viraria esta pergunta, mas a escala muda a cada pergunta, e o ajuste não se sustenta.',
      configuracao: { ...FUSAO_ATUAL, pesoSignificado: 60 },
    },
    {
      id: 'modelo',
      texto: 'Trocar por um modelo de embedding maior',
      certa: false,
      veredito: 'O embedding já tinha acertado',
      explicacao:
        'A busca por significado colocou o táxi em primeiro. O erro acontece depois dela, na hora de juntar as listas.',
      configuracao: { ...FUSAO_ATUAL },
    },
    {
      id: 'posicao',
      texto: 'Juntar as listas pela posição, com RRF',
      certa: true,
      veredito: 'As duas buscas passam a valer o mesmo',
      explicacao:
        'A posição não depende da unidade de cada nota. O primeiro lugar em significado agora vale tanto quanto o primeiro em palavras, e o táxi chega ao modelo.',
      configuracao: { ...FUSAO_ATUAL, fusao: 'posicao' },
    },
  ],
};
