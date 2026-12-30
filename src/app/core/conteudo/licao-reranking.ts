import { LicaoReranking } from '../models';
import { CENARIO_MANUAL } from './cenario-manual';

export const LICAO_RERANKING: LicaoReranking = {
  assunto: 'reranking',
  id: 'reranking',
  resumo: 'A busca traz os candidatos. Uma segunda leitura decide quem responde.',
  minutos: 12,
  nivel: 'Intermediário',
  cenario: CENARIO_MANUAL,
  exercicio: 'reranker-sem-escolha',
  objetivos: [
    { texto: 'O que muda entre ser parecido e responder', etapa: 3 },
    { texto: 'Por que ler o par é mais preciso e mais caro', etapa: 4 },
    { texto: 'Como montar o funil: buscar, reler e enviar', etapa: 5 },
    { texto: 'O que o reranker não consegue resolver', etapa: 6 },
    { texto: 'Como usar a nota dele para dizer "não sei"', etapa: 8 },
  ],
  etapas: [
    {
      rotulo: 'Quase lá',
      tipo: 'problema',
      titulo: 'O trecho certo está na lista, mas em terceiro',
      paragrafos: [
        'Alguém pagou do próprio bolso e quer saber quando recebe. A busca híbrida trouxe em primeiro a regra de enviar as notas, que trata do mesmo assunto.',
        'A resposta está no trecho do pagamento, em terceiro lugar. Como só o primeiro foi enviado, o assistente não soube dizer.',
      ],
      destaque: 'A busca é boa em trazer o assunto. Escolher quem responde é outra tarefa.',
      experimente: 'Mude para Com reranker.',
      configuracao: {
        pergunta: 'bolso',
        reranker: 'desligado',
        candidatos: 8,
        quantidade: 1,
        notaMinima: 0,
      },
    },
    {
      rotulo: 'Mandar três',
      tipo: 'alerta',
      titulo: 'Enviar mais também resolve, mas custa',
      paragrafos: [
        'Com três trechos, o certo chega e a resposta fica boa. Só que dois deles são sobra, e essa sobra é paga em toda pergunta.',
        'Aqui são três frases. Em um sistema real, cada trecho pode ter centenas de palavras, e o texto extra encarece e distrai o modelo.',
      ],
      destaque: 'Aumentar o contexto é um remédio que funciona, com efeito colateral.',
      configuracao: {
        pergunta: 'bolso',
        reranker: 'desligado',
        candidatos: 8,
        quantidade: 3,
        notaMinima: 0,
      },
    },
    {
      rotulo: 'Reler',
      tipo: 'conceito',
      titulo: 'Um segundo olhar sobre os candidatos',
      paragrafos: [
        'O reranker recebe os 8 candidatos e lê cada um ao lado da pergunta. Depois dá uma nota nova e refaz a ordem.',
        'O pagamento saiu do terceiro para o primeiro lugar. Agora um único trecho basta.',
      ],
      destaque: 'A busca pergunta "é parecido?". O reranker pergunta "isto responde?".',
      experimente: 'Abra Leitura e compare as duas colunas de notas.',
      configuracao: {
        pergunta: 'bolso',
        reranker: 'ligado',
        candidatos: 8,
        quantidade: 1,
        notaMinima: 0,
      },
    },
    {
      rotulo: 'Os pares',
      tipo: 'conceito',
      titulo: 'Por que ele acerta mais',
      paragrafos: [
        'O embedding transforma pergunta e trecho em vetores separados e só depois compara. O reranker lê os dois juntos, no mesmo passo, e percebe como um se liga ao outro.',
        'Nesta lição, as leituras foram escritas à mão e divididas em duas partes, para você entender. Um modelo real devolve só a nota final.',
      ],
      destaque:
        'Ler junto é mais preciso, mas não dá para preparar antes: cada pergunta exige novas leituras.',
      configuracao: {
        pergunta: 'bolso',
        reranker: 'ligado',
        candidatos: 8,
        quantidade: 1,
        notaMinima: 0,
      },
    },
    {
      rotulo: 'O funil',
      tipo: 'tecnica',
      titulo: 'Buscar muito, reler, enviar pouco',
      paragrafos: [
        'Reler milhões de trechos a cada pergunta seria lento demais. Por isso a busca vem primeiro: rápida e pouco exigente.',
        'O reranker trabalha só no que ela separou. Aqui, 8 candidatos entram e 2 seguem para o modelo.',
      ],
      destaque: 'Cada etapa do funil é mais cara e mais precisa que a anterior.',
      exemplo: {
        nome: 'funil.ts',
        codigo: `async function buscaTrechos(pergunta: string): Promise<Trecho[]> {
  const candidatos = await buscaHibrida(pergunta, { limite: 50 });

  const notas = await reranker.pontua(
    candidatos.map((trecho) => ({ pergunta, texto: trecho.texto })),
  );

  return candidatos
    .map((trecho, indice) => ({ trecho, nota: notas[indice] }))
    .sort((primeiro, segundo) => segundo.nota - primeiro.nota)
    .slice(0, 5)
    .map((item) => item.trecho);
}`,
      },
      configuracao: {
        pergunta: 'bolso',
        reranker: 'ligado',
        candidatos: 8,
        quantidade: 2,
        notaMinima: 0,
      },
    },
    {
      rotulo: 'De fora',
      tipo: 'problema',
      titulo: 'Ele não encontra o que não recebeu',
      paragrafos: [
        'Agora a busca separa só 2 candidatos. O trecho do pagamento estava em terceiro e ficou de fora.',
        'O reranker fez o trabalho dele: escolheu o melhor entre os dois. Só que nenhum respondia à pergunta.',
      ],
      destaque: 'O reranker melhora a ordem. Quem garante a presença do trecho é a busca.',
      experimente: 'Aumente os candidatos para 3.',
      configuracao: {
        pergunta: 'bolso',
        reranker: 'ligado',
        candidatos: 2,
        quantidade: 1,
        notaMinima: 0,
      },
    },
    {
      rotulo: 'A exceção',
      tipo: 'caso',
      titulo: 'Caso: a regra geral contra a exceção',
      paragrafos: [
        '"Posso usar táxi no fim de semana sem pedir autorização?" A regra geral do táxi é muito parecida com a pergunta, e a busca a coloca em primeiro.',
        'Quem responde é a exceção do domingo. Lendo os dois lados, o reranker percebe que "sem pedir autorização" e "só com aprovação" tratam da mesma coisa.',
      ],
      destaque: 'Condições, exceções e negações são onde a releitura mais compensa.',
      experimente: 'Mude para Só busca e veja a resposta virar um "sim".',
      configuracao: {
        pergunta: 'semana',
        reranker: 'ligado',
        candidatos: 8,
        quantidade: 1,
        notaMinima: 0,
      },
    },
    {
      rotulo: 'O corte',
      tipo: 'tecnica',
      titulo: 'Uma nota melhor para dizer "não sei"',
      paragrafos: [
        'O manual não fala do wi-fi da cafeteria. A maior nota do reranker foi 0,17, bem longe de quem realmente responde.',
        'Com nota mínima de 0,5, nada segue para o modelo, e ele admite que não encontrou. Na lição de embeddings, a maior nota para esta pergunta era 0,69, muito mais difícil de separar.',
      ],
      destaque:
        'A nota do reranker costuma ser melhor para cortar do que a semelhança. Ainda assim, calibre com as suas perguntas.',
      experimente: 'Baixe a nota mínima para 0.',
      configuracao: {
        pergunta: 'wifi',
        reranker: 'ligado',
        candidatos: 8,
        quantidade: 3,
        notaMinima: 0.5,
      },
    },
    {
      rotulo: 'O custo',
      tipo: 'alerta',
      titulo: 'Cada candidato é uma leitura a mais',
      paragrafos: [
        'Nesta pergunta, o trecho certo já estava em segundo. Mesmo assim, o reranker leu 8 candidatos para chegar a ele.',
        'Mais candidatos dão mais segurança e mais espera. Trechos longos também pesam, porque são lidos por inteiro.',
      ],
      destaque:
        'Meça o tempo com o reranker ligado. Ele entra em toda pergunta, inclusive nas fáceis.',
      experimente: 'Reduza os candidatos até a resposta quebrar.',
      configuracao: {
        pergunta: 'recibo',
        reranker: 'ligado',
        candidatos: 8,
        quantidade: 1,
        notaMinima: 0,
      },
    },
    {
      rotulo: 'Escolha',
      tipo: 'resumo',
      titulo: 'Quando vale a pena',
      paragrafos: [
        'Vale quando o trecho certo costuma estar entre os candidatos, mas não no topo. Se ele nem aparece na lista, melhore antes a divisão ou a busca.',
        'Um bom começo: 50 candidatos, 3 a 5 enviados e uma nota mínima baixa. Compare com e sem reranker nas mesmas perguntas.',
      ],
      destaque:
        'Só mantenha o reranker se ele melhorar os seus resultados. A espera a mais precisa se pagar.',
      configuracao: {
        pergunta: 'bolso',
        reranker: 'ligado',
        candidatos: 8,
        quantidade: 3,
        notaMinima: 0.5,
      },
    },
  ],
};
