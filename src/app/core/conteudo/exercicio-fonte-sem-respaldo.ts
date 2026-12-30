import { ConfiguracaoCitacoes, ExercicioCitacoes } from '../models';
import { CENARIO_CITACOES } from './cenario-citacoes';

const CONFERENCIA_ATUAL: ConfiguracaoCitacoes = {
  pergunta: 'refeicoes',
  instrucao: 'citar',
  conferencia: 'citacao',
};

export const EXERCICIO_FONTE_SEM_RESPALDO: ExercicioCitacoes = {
  assunto: 'citacoes',
  id: 'fonte-sem-respaldo',
  licao: 'citacoes-e-nao-sei',
  titulo: 'Tem fonte e mesmo assim está errado',
  minutos: 3,
  nivel: 'Intermediário',
  situacao: [
    'O assistente diz que são 120 reais por refeição. O manual diz 120 reais por dia. A resposta cita o trecho certo, e a citação passou na checagem por código.',
    'O financeiro já recebeu pedidos com o dobro do limite.',
  ],
  pergunta: 'O que impede esse erro?',
  cenario: CENARIO_CITACOES,
  configuracao: CONFERENCIA_ATUAL,
  opcoes: [
    {
      id: 'enfase',
      texto: 'Reforçar no prompt que toda frase precisa de fonte',
      certa: false,
      veredito: 'A frase já tem fonte',
      explicacao:
        'O modelo cumpriu o pedido: citou palavras que existem. O problema é o que ele concluiu a partir delas.',
      configuracao: { ...CONFERENCIA_ATUAL },
    },
    {
      id: 'desistir',
      texto: 'Permitir que o modelo diga "não sei"',
      certa: false,
      veredito: 'Ele acha que sabe',
      explicacao:
        'A permissão ajuda quando falta informação. Aqui o trecho certo chegou, e o modelo leu errado com toda a segurança.',
      configuracao: { ...CONFERENCIA_ATUAL, instrucao: 'recusar' },
    },
    {
      id: 'sentido',
      texto: 'Conferir se o trecho sustenta a frase',
      certa: true,
      veredito: 'O juiz vê que "diário" virou "por refeição"',
      explicacao:
        'Lendo só o trecho e a frase, a diferença aparece. A frase volta para o modelo com o motivo, e ele escreve de novo, agora por dia.',
      configuracao: { ...CONFERENCIA_ATUAL, conferencia: 'sentido' },
    },
    {
      id: 'trechos',
      texto: 'Mostrar o link do documento ao lado da resposta',
      certa: false,
      veredito: 'Ajuda, mas chega tarde',
      explicacao:
        'O link é bom para quem confere. Só que muita gente confia e não abre, e o pedido errado já foi enviado.',
      configuracao: { ...CONFERENCIA_ATUAL },
    },
  ],
};
