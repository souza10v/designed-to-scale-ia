import { montaLicao } from '../monta';

export const VIAGEM = montaLicao({
  id: 'a-viagem-de-um-prompt',
  resumo: 'O caminho do texto que você digita até a resposta que aparece.',
  minutos: 8,
  nivel: 'Iniciante',
  publico: 'clientes',
  pergunta: 'Meu pedido atrasou. O que faço?',
  entrada: ['Tokenizar', 'corte'],
  saida: ['Modelo', 'modelo'],
  origem: 'Entrada',
  destino: 'Saída',
  controles: [
    [
      'instrucao',
      'Instrução',
      [
        ['nao', 'Sem instrução'],
        ['sim', 'Com instrução'],
      ],
    ],
    [
      'limite',
      'Limite de saída',
      [
        ['curto', 'Curto'],
        ['folgado', 'Folgado'],
      ],
    ],
  ],
  estados: [
    {
      quando: { instrucao: 'nao', limite: 'folgado' },
      resposta:
        'x|Genérica|Atrasos acontecem. Verifique com a transportadora ou aguarde alguns dias.',
      metricas: [
        'Tokens de entrada|9|n',
        'Tokens de saída|18|n',
        'Contexto|só a pergunta|a',
        'Resposta|genérica|e',
      ],
      origem: ['Pergunta|5|e*|O texto do cliente, dividido em tokens.'],
      destino: [
        'Atrasos|4|c|Primeiro token escolhido.',
        'acontecem|4|c|Cada token depende dos anteriores.',
        'Verifique|4|x*|Conselho genérico, sem saber da loja.',
      ],
    },
    {
      quando: { instrucao: 'sim', limite: 'curto' },
      resposta: 'x|Cortada|Sinto muito pelo atraso. Para abrir o chamado, acesse o menu',
      metricas: [
        'Tokens de entrada|62|n',
        'Tokens de saída|12 (limite)|e',
        'Contexto|completo|o',
        'Resposta|cortada|e',
      ],
      origem: [
        'Instrução|8|c|Quem o assistente é e o que pode fazer.',
        'Pergunta|5|e|O texto do cliente.',
      ],
      destino: [
        'Sinto muito|4|c|Começo certo.',
        'acesse o menu|4|x*|A geração parou no limite, no meio da frase.',
      ],
    },
    {
      quando: { instrucao: 'sim', limite: 'folgado' },
      resposta:
        'v|Útil|Sinto muito pelo atraso. Abra o chamado em Meus pedidos, opção Atraso, que respondemos em um dia útil.',
      metricas: [
        'Tokens de entrada|62|n',
        'Tokens de saída|34|n',
        'Contexto|completo|o',
        'Resposta|útil|o',
      ],
      origem: [
        'Instrução|8|v*|Define papel, tom e o caminho do chamado.',
        'Pergunta|5|e|O texto do cliente.',
      ],
      destino: [
        'Sinto muito|4|c|Tom pedido na instrução.',
        'Abra o chamado|4|c|Caminho informado na instrução.',
        'um dia útil|4|c|Prazo informado na instrução.',
        'fim|2|v*|O modelo gerou o token de parada.',
      ],
    },
    {
      quando: {},
      resposta: 'x|Cortada|Atrasos acontecem. Verifique com a',
      metricas: [
        'Tokens de entrada|9|n',
        'Tokens de saída|12 (limite)|e',
        'Contexto|só a pergunta|a',
        'Resposta|cortada|e',
      ],
      origem: ['Pergunta|5|e|O texto do cliente.'],
      destino: ['Atrasos|4|c|Primeiro token.', 'Verifique com a|4|x*|Parou no limite.'],
    },
  ],
  objetivos: [
    ['O que o modelo recebe', 2],
    ['Por que a resposta sai token a token', 3],
    ['O que é o limite de saída', 6],
    ['O que se perde sem instrução', 1],
  ],
  etapas: [
    [
      'Pergunta',
      'problema',
      'Só a pergunta não basta',
      'O cliente pergunta sobre um atraso e o modelo não sabe de que loja se trata.',
      'Ele responde com o conselho mais comum que já viu.',
      'O modelo só conhece o que está na entrada e o que aprendeu no treino.',
      { instrucao: 'nao', limite: 'folgado' },
    ],
    [
      'Tokens',
      'conceito',
      'O texto vira pedaços',
      'Antes do modelo, um tokenizador quebra o texto em tokens: palavras, partes de palavras e sinais.',
      'Cada token vira um número, e é com números que o modelo trabalha.',
      'Tudo se mede em tokens: preço, limite e velocidade.',
      { instrucao: 'nao', limite: 'folgado' },
    ],
    [
      'Um a um',
      'conceito',
      'A resposta nasce um token por vez',
      'O modelo calcula a probabilidade do próximo token, escolhe um e repete.',
      'Por isso a resposta pode aparecer aos poucos na tela.',
      'O modelo não escreve a frase inteira antes de começar.',
      { instrucao: 'nao', limite: 'folgado' },
    ],
    [
      'Instrução',
      'tecnica',
      'Dizer quem ele é',
      'A instrução de sistema acompanha a pergunta com o papel, as regras e as informações da loja.',
      'A entrada cresce e a resposta fica específica.',
      'Boa parte da qualidade vem do que você põe na entrada.',
      { instrucao: 'sim', limite: 'folgado' },
      {
        exemplo: {
          nome: 'pedido.json',
          codigo:
            '{\n  "system": "Você atende a loja. Atrasos: Meus pedidos, opção Atraso.",\n  "messages": [{ "role": "user", "content": "Meu pedido atrasou." }],\n  "max_tokens": 200\n}',
        },
      },
    ],
    [
      'Sem memória',
      'conceito',
      'Cada chamada começa do zero',
      'O modelo não guarda a conversa. Quem guarda é o seu programa, que reenvia o histórico.',
      'Uma conversa longa fica mais cara a cada mensagem.',
      'Memória é um recurso da aplicação, não do modelo.',
      { instrucao: 'sim', limite: 'folgado' },
    ],
    [
      'O limite',
      'alerta',
      'Quando a frase para no meio',
      'O limite de saída encerra a geração mesmo que a resposta não tenha terminado.',
      'O texto cortado chega sem erro visível, a não ser pelo motivo da parada.',
      'Confira o motivo da parada antes de mostrar a resposta.',
      { instrucao: 'sim', limite: 'curto' },
    ],
    [
      'Parada',
      'conceito',
      'Como o modelo termina',
      'Ele também aprende a gerar um token especial que significa acabei.',
      'Aí a resposta termina sozinha, antes do limite.',
      'Limite é teto de segurança, não tamanho desejado.',
      { instrucao: 'sim', limite: 'folgado' },
    ],
    [
      'Resumo',
      'resumo',
      'O caminho inteiro',
      'Texto, tokens, modelo, um token por vez, parada e texto de volta.',
      'Instrução, histórico e documentos entram todos pela mesma porta: o contexto.',
      'Entenda o caminho e os problemas ficam fáceis de localizar.',
      { instrucao: 'sim', limite: 'folgado' },
    ],
  ],
  exercicio: {
    titulo: 'As respostas chegam pela metade',
    situacao: [
      'Os clientes reclamam de respostas que terminam no meio da frase.',
      'Os logs não mostram erro nenhum.',
    ],
    pergunta: 'O que você ajusta?',
    inicial: { instrucao: 'sim', limite: 'curto' },
    opcoes: [
      [
        'Aumentar o limite de saída',
        true,
        'A frase termina',
        'A geração era interrompida pelo teto de tokens.',
        { instrucao: 'sim', limite: 'folgado' },
      ],
      [
        'Remover a instrução para economizar',
        false,
        'Continua cortando, e pior',
        'O limite vale para a saída, não para a entrada.',
        { instrucao: 'nao', limite: 'curto' },
      ],
      [
        'Pedir no prompt para terminar a frase',
        false,
        'O modelo não vê o teto',
        'O corte acontece fora dele, quando o limite é atingido.',
        { instrucao: 'sim', limite: 'curto' },
      ],
    ],
  },
});
