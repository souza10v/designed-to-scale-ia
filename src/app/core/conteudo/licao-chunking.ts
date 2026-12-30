import { LicaoChunking } from '../models';
import { CENARIO_VIAGENS } from './cenario-viagens';

export const LICAO_CHUNKING: LicaoChunking = {
  assunto: 'chunking',
  id: 'chunking',
  resumo: 'Onde você corta o documento decide o que o modelo consegue responder.',
  minutos: 12,
  nivel: 'Iniciante',
  cenario: CENARIO_VIAGENS,
  exercicio: 'plano-errado',
  objetivos: [
    { texto: 'Por que um documento é dividido em pedaços', etapa: 2 },
    { texto: 'O que se perde com pedaços pequenos ou grandes demais', etapa: 5 },
    { texto: 'Quando a sobreposição ajuda e quando ela falha', etapa: 7 },
    { texto: 'Como usar a estrutura do próprio documento', etapa: 8 },
    { texto: 'Como escolher uma divisão para o seu caso', etapa: 10 },
  ],
  etapas: [
    {
      rotulo: 'O erro',
      tipo: 'problema',
      titulo: 'O assistente prometeu um reembolso',
      paragrafos: [
        'Uma pessoa pegou um táxi no domingo e perguntou se teria reembolso. O assistente disse que sim, sem ressalvas.',
        'A política diz outra coisa: aos domingos, só com aprovação prévia do gestor. Essa frase está no documento, mas não chegou ao modelo.',
      ],
      destaque:
        'Quando um RAG erra, olhe primeiro o que o modelo recebeu. Muitas vezes a falha está antes dele.',
      configuracao: { estrategia: 'tamanho', tamanho: 28, sobreposicao: 0, quantidade: 2 },
    },
    {
      rotulo: 'O caminho',
      tipo: 'conceito',
      titulo: 'Do documento à resposta',
      paragrafos: [
        'O documento é cortado em pedaços, os chunks. A pergunta é comparada com cada um, e só os mais parecidos vão para o modelo.',
        'Neste diagrama, a busca conta palavras em comum. Com embeddings, ela compara significado, mas o limite é o mesmo: cada pedaço só pode ser encontrado pelo que ficou dentro dele.',
      ],
      destaque: 'O modelo não lê o documento. Ele lê os pedaços que a busca escolheu.',
      experimente: 'Mude quantos pedaços são enviados e veja quais entram.',
      configuracao: { estrategia: 'tamanho', tamanho: 28, sobreposicao: 0, quantidade: 1 },
    },
    {
      rotulo: 'Enviar mais',
      tipo: 'alerta',
      titulo: 'Enviar mais pedaços não resolve',
      paragrafos: [
        'A primeira reação costuma ser aumentar a quantidade. Aqui vão três pedaços, com 82 palavras, e a resposta continua errada.',
        'O corte caiu no meio da exceção. Metade ficou em um pedaço e metade no seguinte, e nenhum dos dois diz a regra inteira.',
      ],
      destaque:
        'Quantidade não conserta um corte ruim. Só aumenta o texto que o modelo precisa ler.',
      configuracao: { estrategia: 'tamanho', tamanho: 28, sobreposicao: 0, quantidade: 3 },
    },
    {
      rotulo: 'Pequenos',
      tipo: 'problema',
      titulo: 'Pedaços pequenos demais',
      paragrafos: [
        'Com 8 palavras por pedaço, a busca acerta o assunto: encontra "táxi", "aeroporto" e "reembolso".',
        'Só que nenhum pedaço contém uma ideia completa. O modelo recebe fragmentos e, com razão, diz que não encontrou.',
      ],
      destaque: 'Um bom pedaço faz sentido sozinho, sem precisar do vizinho.',
      experimente: 'Aumente o tamanho aos poucos até a resposta mudar.',
      configuracao: { estrategia: 'tamanho', tamanho: 8, sobreposicao: 0, quantidade: 3 },
    },
    {
      rotulo: 'Grandes',
      tipo: 'problema',
      titulo: 'Pedaços grandes demais',
      paragrafos: [
        'Com 80 palavras, a resposta fica certa. Mas veja o preço: o documento inteiro foi enviado, e só um quinto dele importa.',
        'Neste exemplo são 138 palavras. Em um manual de 300 páginas, isso vira custo, lentidão e distração para o modelo.',
      ],
      destaque: 'Resposta certa com contexto cheio de sobra é um acerto caro.',
      configuracao: { estrategia: 'tamanho', tamanho: 80, sobreposicao: 0, quantidade: 2 },
    },
    {
      rotulo: 'Sobreposição',
      tipo: 'tecnica',
      titulo: 'Repetir um pouco do pedaço anterior',
      paragrafos: [
        'Com sobreposição, cada pedaço começa repetindo o fim do anterior. Uma frase cortada em um deles pode aparecer inteira no outro.',
        'O tamanho continua em 28 palavras, como no início. Com 8 repetidas, a regra e a exceção chegam completas.',
      ],
      destaque: 'A sobreposição é barata e protege contra parte dos cortes ruins.',
      exemplo: {
        nome: 'fatia-por-tamanho.ts',
        codigo: `function fatiaPorTamanho(
  palavras: string[],
  tamanho: number,
  sobreposicao: number,
): string[] {
  const pedacos: string[] = [];
  const passo = tamanho - sobreposicao;
  let inicio = 0;
  let fim = 0;

  while (fim < palavras.length) {
    fim = Math.min(palavras.length, inicio + tamanho);
    pedacos.push(palavras.slice(inicio, fim).join(' '));
    inicio += passo;
  }

  return pedacos;
}`,
      },
      configuracao: { estrategia: 'tamanho', tamanho: 28, sobreposicao: 8, quantidade: 2 },
    },
    {
      rotulo: 'O limite',
      tipo: 'alerta',
      titulo: 'Sobreposição não é garantia',
      paragrafos: [
        'A mesma sobreposição de 8 palavras, agora com pedaços de 20. O assistente volta a prometer o reembolso.',
        'Os dois pedaços escolhidos repetem quase o mesmo texto. A repetição ocupou a vaga que seria da exceção.',
      ],
      destaque:
        'Contar palavras é cortar às cegas. Pode funcionar neste documento e falhar no próximo.',
      experimente: 'Envie até cinco pedaços. A exceção não aparece.',
      configuracao: { estrategia: 'tamanho', tamanho: 20, sobreposicao: 8, quantidade: 2 },
    },
    {
      rotulo: 'Por seção',
      tipo: 'caso',
      titulo: 'Caso: uma política com títulos',
      paragrafos: [
        'O documento já vem dividido por assunto. Cortar em cada título mantém a regra e a exceção juntas, com o nome da seção.',
        'Um único pedaço de 31 palavras basta, e 90% dele é usado na resposta.',
      ],
      destaque: 'Se o autor organizou o texto, aproveite a organização antes de contar palavras.',
      exemplo: {
        nome: 'fatia-por-secao.ts',
        codigo: `function fatiaPorSecao(markdown: string): string[] {
  return markdown
    .split(/^(?=## )/m)
    .map((secao) => secao.trim())
    .filter((secao) => secao !== '');
}`,
      },
      configuracao: { estrategia: 'secao', tamanho: 28, sobreposicao: 0, quantidade: 1 },
    },
    {
      rotulo: 'Sem títulos',
      tipo: 'caso',
      titulo: 'Caso: um texto sem estrutura',
      paragrafos: [
        'Transcrições de reunião e PDFs digitalizados raramente têm títulos confiáveis. Aqui a divisão por seção não ajuda.',
        'A saída é voltar ao tamanho, com pedaços maiores e sobreposição. A resposta fica certa, mas o contexto útil cai para 29%.',
      ],
      destaque:
        'Sem estrutura, você troca precisão por segurança. Um reranking depois da busca ajuda a recuperar parte dela.',
      configuracao: { estrategia: 'tamanho', tamanho: 48, sobreposicao: 8, quantidade: 2 },
    },
    {
      rotulo: 'Escolha',
      tipo: 'resumo',
      titulo: 'Como escolher a sua divisão',
      paragrafos: [
        'Comece pela estrutura do documento. Se uma seção for longa demais, divida só ela por tamanho, com sobreposição, e repita o título em cada parte.',
        'Depois teste com perguntas reais. Para cada uma, confira se o trecho necessário apareceu inteiro entre os pedaços enviados.',
      ],
      destaque:
        'Não existe tamanho ideal. Existe o que encontra a resposta nas suas perguntas, com pouca sobra.',
      exemplo: {
        nome: 'prompt.txt',
        codigo: `Responda usando apenas os trechos abaixo.
Se houver uma exceção à regra, ela deve aparecer na resposta.
Se os trechos não bastarem, diga que não encontrou.

<trechos>
{{trechos}}
</trechos>

Pergunta: {{pergunta}}`,
      },
      configuracao: { estrategia: 'secao', tamanho: 28, sobreposicao: 0, quantidade: 1 },
    },
  ],
};
