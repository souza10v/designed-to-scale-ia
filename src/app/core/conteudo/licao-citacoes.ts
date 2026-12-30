import { LicaoCitacoes } from '../models';
import { CENARIO_CITACOES } from './cenario-citacoes';

export const LICAO_CITACOES: LicaoCitacoes = {
  assunto: 'citacoes',
  id: 'citacoes-e-nao-sei',
  resumo: 'Como fazer o modelo mostrar a prova e admitir quando ela não existe.',
  minutos: 13,
  nivel: 'Intermediário',
  cenario: CENARIO_CITACOES,
  exercicio: 'fonte-sem-respaldo',
  objetivos: [
    { texto: 'Por que pedir a citação literal', etapa: 2 },
    { texto: 'Como conferir a citação por código', etapa: 3 },
    { texto: 'Por que uma fonte real pode não provar nada', etapa: 4 },
    { texto: 'Como dar permissão para dizer "não sei"', etapa: 7 },
    { texto: 'Como evitar que o rigor barre respostas certas', etapa: 9 },
  ],
  etapas: [
    {
      rotulo: 'Confiança',
      tipo: 'problema',
      titulo: 'Qual destas frases é inventada?',
      paragrafos: [
        'A busca funcionou, e os três trechos certos chegaram ao modelo. A resposta parece ótima, mas uma das frases não está em lugar nenhum do manual.',
        'Quem lê não tem como saber qual. As frases do modelo nesta lição foram escritas à mão, imitando erros comuns.',
      ],
      destaque: 'Uma resposta errada e uma certa saem com o mesmo tom de certeza.',
      experimente: 'Tente adivinhar e depois mude para Citar.',
      configuracao: { pergunta: 'taxi', instrucao: 'livre', conferencia: 'nenhuma' },
    },
    {
      rotulo: 'A fonte',
      tipo: 'conceito',
      titulo: 'Pedir a prova junto com a frase',
      paragrafos: [
        'Agora cada frase traz o número do trecho e as palavras que a sustentam. No diagrama, a linha vermelha mostra a frase que aponta para um trecho que não diz aquilo.',
        'A frase errada continua na tela. A citação não impede o erro, mas permite que alguém confira.',
      ],
      destaque:
        'Peça a citação literal, não só o nome do documento. É ela que torna a frase verificável.',
      experimente: 'Abra Fontes e procure a citação que não existe.',
      exemplo: {
        nome: 'prompt.txt',
        codigo: `Responda usando apenas os trechos numerados.
Para cada frase, devolva:
- texto: a frase
- fonte: o número do trecho
- citacao: as palavras exatas do trecho que sustentam a frase

<trechos>
{{trechos}}
</trechos>

Pergunta: {{pergunta}}`,
      },
      configuracao: { pergunta: 'taxi', instrucao: 'citar', conferencia: 'nenhuma' },
    },
    {
      rotulo: 'Conferir',
      tipo: 'tecnica',
      titulo: 'O código procura a citação no trecho',
      paragrafos: [
        'Se a citação é literal, conferir é simples: o texto precisa estar dentro do trecho. "Em até 10 dias úteis" não está, e a frase foi barrada.',
        'Essa checagem é feita de verdade aqui, sem nenhum modelo. É rápida, barata e pega fontes inventadas.',
      ],
      destaque: 'O que o código consegue verificar, não deixe por conta da confiança.',
      exemplo: {
        nome: 'confere-citacao.ts',
        codigo: `function citacaoExiste(frase: Frase, trechos: Trecho[]): boolean {
  const trecho = trechos[frase.fonte - 1];
  if (!trecho || frase.citacao.trim() === '') {
    return false;
  }
  return simplifica(trecho.texto).includes(simplifica(frase.citacao));
}

function simplifica(texto: string): string {
  return texto.toLowerCase().replace(/\\s+/g, ' ').trim();
}`,
      },
      configuracao: { pergunta: 'taxi', instrucao: 'citar', conferencia: 'citacao' },
    },
    {
      rotulo: 'Sem apoio',
      tipo: 'alerta',
      titulo: 'A citação existe, mas não prova nada',
      paragrafos: [
        '"Com aprovação prévia do gestor" está mesmo no manual, só que na regra do domingo. O modelo usou essas palavras para afirmar que o gestor libera valores maiores.',
        'A conferência de texto deixou passar. Ela verifica se as palavras existem, não se elas sustentam a frase.',
      ],
      destaque: 'Fonte verdadeira com conclusão falsa é o erro mais difícil de perceber.',
      experimente: 'Troque a conferência para Sentido.',
      configuracao: { pergunta: 'excedente', instrucao: 'citar', conferencia: 'citacao' },
    },
    {
      rotulo: 'O juiz',
      tipo: 'tecnica',
      titulo: 'Outro modelo confere o sentido',
      paragrafos: [
        'A segunda conferência faz uma pergunta curta a um modelo: este trecho sustenta esta frase? Aqui a resposta foi não, e a frase saiu.',
        'Sem nenhuma frase de pé, o assistente diz que o manual não trata disso. Nesta lição, a decisão do juiz também foi escrita à mão.',
      ],
      destaque:
        'Mostre ao juiz só o trecho e a frase. Com a conversa inteira, ele tende a concordar.',
      exemplo: {
        nome: 'juiz.txt',
        codigo: `Trecho: {{trecho}}
Frase: {{frase}}

O trecho, sozinho, sustenta a frase inteira?
Responda "sim" ou "nao" e explique em uma linha.
Se faltar qualquer parte, responda "nao".`,
      },
      configuracao: { pergunta: 'excedente', instrucao: 'citar', conferencia: 'sentido' },
    },
    {
      rotulo: 'O chute',
      tipo: 'problema',
      titulo: 'Quem não pode dizer "não sei", inventa',
      paragrafos: [
        'O manual não fala do wi-fi da cafeteria. Mesmo assim, o modelo juntou um trecho sobre senha vencida e montou uma resposta.',
        'A instrução pedia uma resposta com fonte, e foi isso que ele entregou. Em nenhum momento dissemos que ele podia desistir.',
      ],
      destaque: 'Se a única saída aceita é responder, o modelo sempre vai responder.',
      experimente: 'Mude para Citar ou não sei.',
      configuracao: { pergunta: 'wifi', instrucao: 'citar', conferencia: 'nenhuma' },
    },
    {
      rotulo: 'Não sei',
      tipo: 'tecnica',
      titulo: 'Dar permissão para parar',
      paragrafos: [
        'Bastou uma linha a mais na instrução: se os trechos não responderem, diga que não encontrou. O modelo não escreveu nenhuma frase.',
        'A instrução reduz os chutes, mas não garante que eles sumam. Por isso ela trabalha junto com a conferência.',
      ],
      destaque: 'Trate "não encontrei" como uma resposta correta, e não como falha.',
      exemplo: {
        nome: 'regra.txt',
        codigo: `Se os trechos não responderem à pergunta, devolva a lista de
frases vazia e escreva em "faltou" o que não foi encontrado.
Não complete com conhecimento próprio.`,
      },
      configuracao: { pergunta: 'wifi', instrucao: 'recusar', conferencia: 'nenhuma' },
    },
    {
      rotulo: 'Metade',
      tipo: 'caso',
      titulo: 'Caso: só parte da pergunta tem resposta',
      paragrafos: [
        'A pessoa perguntou do táxi e do carro alugado. O manual só fala do táxi. Dizer "não encontrei" esconderia a metade que existe.',
        'O melhor é responder o que há, com fonte, e dizer o que ficou faltando.',
      ],
      destaque: '"Não sei" vale por parte da pergunta, não só para a pergunta inteira.',
      experimente: 'Mude para Citar e veja a outra metade ser inventada.',
      configuracao: { pergunta: 'carro', instrucao: 'recusar', conferencia: 'nenhuma' },
    },
    {
      rotulo: 'Rigor',
      tipo: 'alerta',
      titulo: 'Quando a conferência barra o que está certo',
      paragrafos: [
        'O prazo está certo: cinco dias. Mas o modelo copiou "5" onde o manual diz "cinco", e a conferência literal barrou a frase.',
        'O assistente disse que não encontrou algo que está no manual. Rigor demais também produz resposta ruim.',
      ],
      destaque: 'Meça os dois erros: o que passou e não devia, e o que foi barrado sem motivo.',
      experimente: 'Troque a conferência para Sentido.',
      configuracao: { pergunta: 'prazo', instrucao: 'citar', conferencia: 'citacao' },
    },
    {
      rotulo: 'Escolha',
      tipo: 'resumo',
      titulo: 'Quanto conferir',
      paragrafos: [
        'Comece com citação literal, permissão para dizer "não sei" e a checagem por código. Isso custa quase nada e pega muitos erros.',
        'Use o juiz quando uma resposta errada sai caro: dinheiro, saúde, contrato. Ele aumenta o custo e a espera, e também erra.',
      ],
      destaque: 'Mostre a fonte para quem lê. A última conferência é sempre de uma pessoa.',
      configuracao: { pergunta: 'taxi', instrucao: 'recusar', conferencia: 'sentido' },
    },
  ],
};
