import { ExercicioChunking } from '../models';
import { CENARIO_SUPORTE } from './cenario-suporte';

export const EXERCICIO_PLANO_ERRADO: ExercicioChunking = {
  assunto: 'chunking',
  id: 'plano-errado',
  licao: 'chunking',
  titulo: 'O RAG cita o plano errado',
  minutos: 3,
  nivel: 'Iniciante',
  situacao: [
    'Clientes do plano Pro perguntam o prazo do suporte e recebem 48 horas, que é o prazo do Básico. O correto são 4 horas.',
    'O guia está atualizado e o prazo certo está escrito nele.',
  ],
  pergunta: 'O que você muda primeiro?',
  cenario: CENARIO_SUPORTE,
  configuracao: { estrategia: 'tamanho', tamanho: 24, sobreposicao: 0, quantidade: 2 },
  opcoes: [
    {
      id: 'modelo',
      texto: 'Trocar por um modelo maior',
      certa: false,
      veredito: 'O contexto continua igual',
      explicacao:
        'O título "Plano Pro" ficou no fim do pedaço do Básico, logo depois de "48 horas". Um modelo maior recebe o mesmo texto embaralhado, e agora cada resposta custa mais.',
      configuracao: { estrategia: 'tamanho', tamanho: 24, sobreposicao: 0, quantidade: 2 },
    },
    {
      id: 'quantidade',
      texto: 'Enviar quatro pedaços em vez de dois',
      certa: false,
      veredito: 'Mais texto, mesma confusão',
      explicacao:
        'O prazo de 4 horas já estava no contexto. O que falta é a ligação dele com o plano Pro, e mais pedaços não criam essa ligação.',
      configuracao: { estrategia: 'tamanho', tamanho: 24, sobreposicao: 0, quantidade: 4 },
    },
    {
      id: 'secao',
      texto: 'Dividir o guia por seção, mantendo o título',
      certa: true,
      veredito: 'Cada prazo volta para o seu plano',
      explicacao:
        'Agora o título e o conteúdo estão no mesmo pedaço. O trecho do plano Pro fica em primeiro lugar na busca e diz, sozinho, a resposta completa.',
      configuracao: { estrategia: 'secao', tamanho: 24, sobreposicao: 0, quantidade: 2 },
    },
    {
      id: 'menor',
      texto: 'Reduzir os pedaços para 12 palavras',
      certa: false,
      veredito: 'O prazo fica ainda mais solto',
      explicacao:
        'Pedaços menores separam mais o prazo do nome do plano. Trechos como "responde em até 48 horas" passam a competir sem dizer de quem são.',
      configuracao: { estrategia: 'tamanho', tamanho: 12, sobreposicao: 0, quantidade: 2 },
    },
  ],
};
