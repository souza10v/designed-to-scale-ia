import { ConfiguracaoVetorial, LicaoEmbeddings } from '../models';
import { CENARIO_MANUAL } from './cenario-manual';

const PADRAO: Pick<ConfiguracaoVetorial, 'modeloPergunta' | 'modeloTrechos'> = {
  modeloPergunta: 'antigo',
  modeloTrechos: 'antigo',
};

export const LICAO_EMBEDDINGS: LicaoEmbeddings = {
  assunto: 'embeddings',
  id: 'embeddings-e-banco-vetorial',
  resumo: 'Como encontrar um trecho pelo sentido, mesmo quando nenhuma palavra coincide.',
  minutos: 14,
  nivel: 'Iniciante',
  cenario: CENARIO_MANUAL,
  exercicio: 'troca-de-modelo',
  objetivos: [
    { texto: 'O que é um embedding e o que a nota mede', etapa: 3 },
    { texto: 'Por que definir uma nota mínima', etapa: 5 },
    { texto: 'Quando usar filtro em vez de semelhança', etapa: 7 },
    { texto: 'O que o índice ganha e o que ele perde', etapa: 9 },
    { texto: 'Quando a busca por palavras é melhor', etapa: 10 },
  ],
  etapas: [
    {
      rotulo: 'Palavras',
      tipo: 'problema',
      titulo: 'A pergunta usou outra palavra',
      paragrafos: [
        'Alguém perguntou se pode ir de Uber. O manual tem a resposta, mas fala em "táxi ou aplicativo".',
        'A busca por palavras só achou "hotel" em comum e enviou a regra da diária. O trecho certo, em amarelo, ficou para trás.',
      ],
      destaque: 'Quem pergunta raramente usa as mesmas palavras de quem escreveu o documento.',
      experimente: 'Troque a busca para Significado.',
      configuracao: {
        ...PADRAO,
        pergunta: 'uber',
        busca: 'palavras',
        quantidade: 1,
        notaMinima: 0,
        regioes: 6,
        somenteVigentes: false,
      },
    },
    {
      rotulo: 'O vetor',
      tipo: 'conceito',
      titulo: 'Texto vira uma lista de números',
      paragrafos: [
        'Um modelo de embedding lê o texto e devolve um vetor: uma lista de números que representa o assunto. Uber e táxi recebem números parecidos.',
        'Aqui cada vetor tem 8 números, escolhidos à mão para você conseguir ler. Um modelo real gera centenas ou milhares, e nenhum deles tem um nome.',
      ],
      destaque:
        'Embedding é um endereço no mapa dos assuntos. Textos com sentido parecido moram perto.',
      experimente: 'Abra Vetores e compare a pergunta com o trecho do táxi.',
      configuracao: {
        ...PADRAO,
        pergunta: 'uber',
        busca: 'significado',
        quantidade: 1,
        notaMinima: 0,
        regioes: 6,
        somenteVigentes: false,
      },
    },
    {
      rotulo: 'A nota',
      tipo: 'conceito',
      titulo: 'Medir a distância entre dois textos',
      paragrafos: [
        'A semelhança de cosseno compara a direção de dois vetores. Quanto mais perto de 1, mais parecido é o sentido.',
        'A pergunta é comparada com os 18 trechos, e os três de maior nota vão para o modelo. Todos falam de transporte.',
      ],
      destaque: 'A nota serve para ordenar trechos. Ela não diz se o trecho responde à pergunta.',
      exemplo: {
        nome: 'semelhanca.ts',
        codigo: `function semelhanca(primeiro: number[], segundo: number[]): number {
  let produto = 0;
  let somaPrimeiro = 0;
  let somaSegundo = 0;

  for (let indice = 0; indice < primeiro.length; indice++) {
    produto += primeiro[indice] * segundo[indice];
    somaPrimeiro += primeiro[indice] ** 2;
    somaSegundo += segundo[indice] ** 2;
  }

  return produto / Math.sqrt(somaPrimeiro * somaSegundo);
}`,
      },
      configuracao: {
        ...PADRAO,
        pergunta: 'uber',
        busca: 'significado',
        quantidade: 3,
        notaMinima: 0,
        regioes: 6,
        somenteVigentes: false,
      },
    },
    {
      rotulo: 'Sem limite',
      tipo: 'problema',
      titulo: 'Sempre existe um mais próximo',
      paragrafos: [
        'A pergunta agora é sobre o wi-fi da cafeteria, e o manual não fala disso. Mesmo assim, a busca trouxe três trechos.',
        'Ela sempre devolve os mais próximos, ainda que estejam longe. O modelo recebeu textos sobre senha e notebook e improvisou.',
      ],
      destaque: 'Busca vetorial não sabe dizer "não tenho". Quem define isso é você.',
      experimente: 'Aumente a nota mínima até nenhum trecho passar.',
      configuracao: {
        ...PADRAO,
        pergunta: 'wifi',
        busca: 'significado',
        quantidade: 3,
        notaMinima: 0,
        regioes: 6,
        somenteVigentes: false,
      },
    },
    {
      rotulo: 'O corte',
      tipo: 'tecnica',
      titulo: 'Exigir uma nota mínima',
      paragrafos: [
        'Com nota mínima de 0,75, nenhum trecho passa, e o assistente admite que o manual não trata do assunto.',
        'O valor não é universal: cada modelo de embedding distribui as notas de um jeito. Descubra o seu com perguntas que têm resposta e outras que não têm.',
      ],
      destaque: 'Não responder também é acertar, quando a resposta não existe.',
      configuracao: {
        ...PADRAO,
        pergunta: 'wifi',
        busca: 'significado',
        quantidade: 3,
        notaMinima: 0.75,
        regioes: 6,
        somenteVigentes: false,
      },
    },
    {
      rotulo: 'Edições',
      tipo: 'problema',
      titulo: 'Quase iguais, mas uma está vencida',
      paragrafos: [
        'O manual de 2024 dizia 280 reais. O de 2026 diz 350. Para o embedding, as duas frases têm o mesmo sentido.',
        'As notas empatam em 1,00, e a edição antiga ficou na frente por uma diferença mínima.',
      ],
      destaque: 'O vetor guarda o assunto. Ele não sabe o que está em vigor, nem quem pode ler.',
      experimente: 'Abra Vetores e compare as duas diárias.',
      configuracao: {
        ...PADRAO,
        pergunta: 'diaria',
        busca: 'significado',
        quantidade: 1,
        notaMinima: 0,
        regioes: 6,
        somenteVigentes: false,
      },
    },
    {
      rotulo: 'O filtro',
      tipo: 'tecnica',
      titulo: 'Filtrar antes de comparar',
      paragrafos: [
        'Um banco vetorial guarda cada vetor junto com dados comuns: edição, área, permissão. O filtro usa esses dados.',
        'Com "Só vigentes", o trecho de 2024 nem entra na disputa. Data e permissão são regra, não semelhança.',
      ],
      destaque: 'Se dá para resolver com um filtro, não deixe a decisão para a nota.',
      exemplo: {
        nome: 'busca.sql',
        codigo: `SELECT texto, 1 - (vetor <=> $1) AS nota
FROM trechos
WHERE vigente
ORDER BY vetor <=> $1
LIMIT 3;`,
      },
      configuracao: {
        ...PADRAO,
        pergunta: 'diaria',
        busca: 'significado',
        quantidade: 1,
        notaMinima: 0,
        regioes: 6,
        somenteVigentes: true,
      },
    },
    {
      rotulo: 'O índice',
      tipo: 'conceito',
      titulo: 'Não comparar com tudo',
      paragrafos: [
        'Com 18 trechos, comparar um a um é instantâneo. Com milhões, pesa. Por isso o banco cria um índice.',
        'Este índice separa o mapa em 6 regiões e visita só a mais próxima. São 9 comparações em vez de 18: 6 com os centros das regiões e 3 com os trechos.',
      ],
      destaque: 'O índice troca um pouco de precisão por muita velocidade.',
      experimente: 'Aumente as regiões e veja as comparações subirem.',
      exemplo: {
        nome: 'indice.sql',
        codigo: `CREATE INDEX ON trechos
USING ivfflat (vetor vector_cosine_ops)
WITH (lists = 100);

SET ivfflat.probes = 10;`,
      },
      configuracao: {
        ...PADRAO,
        pergunta: 'uber',
        busca: 'significado',
        quantidade: 3,
        notaMinima: 0,
        regioes: 1,
        somenteVigentes: false,
      },
    },
    {
      rotulo: 'Fronteira',
      tipo: 'alerta',
      titulo: 'Quando o índice erra',
      paragrafos: [
        '"Jantei no hotel" fica entre hospedagem e comida. A busca visitou só hospedagem, e o limite das refeições está do outro lado.',
        'O trecho certo existe e tem a maior nota de todas. O índice não chegou a olhar para ele.',
      ],
      destaque:
        'Se um trecho óbvio não aparece, compare com a busca exata, sem índice, antes de culpar o modelo.',
      experimente: 'Visite duas regiões.',
      configuracao: {
        ...PADRAO,
        pergunta: 'jantar',
        busca: 'significado',
        quantidade: 2,
        notaMinima: 0,
        regioes: 1,
        somenteVigentes: false,
      },
    },
    {
      rotulo: 'Códigos',
      tipo: 'caso',
      titulo: 'Caso: buscar por um código',
      paragrafos: [
        'A pergunta cita o erro E-4021. O embedding entende "código de erro" e coloca o E-4012 na frente, porque os dois textos dizem quase a mesma coisa.',
        'Aqui a busca por palavras ganha: ela encontra o código exato. Vale o mesmo para nomes de produto, siglas e números de contrato.',
      ],
      destaque:
        'Significado e palavra exata falham em casos diferentes. Usar os dois juntos é a busca híbrida, a próxima lição.',
      experimente: 'Troque a busca para Palavras.',
      configuracao: {
        ...PADRAO,
        pergunta: 'codigo',
        busca: 'significado',
        quantidade: 1,
        notaMinima: 0,
        regioes: 6,
        somenteVigentes: false,
      },
    },
    {
      rotulo: 'Escolha',
      tipo: 'resumo',
      titulo: 'Como montar a sua busca',
      paragrafos: [
        'Comece simples: busca exata, filtro pelos dados que são regra e três a cinco trechos. Crie o índice quando a busca ficar lenta.',
        'Use o mesmo modelo de embedding para os documentos e para as perguntas. Se trocar de modelo, gere todos os vetores de novo.',
      ],
      destaque:
        'Guarde o nome do modelo junto de cada vetor. É o que evita misturar dois mapas sem perceber.',
      exemplo: {
        nome: 'trechos.sql',
        codigo: `CREATE TABLE trechos (
  id bigserial PRIMARY KEY,
  texto text NOT NULL,
  edicao text NOT NULL,
  vigente boolean NOT NULL,
  modelo text NOT NULL,
  vetor vector(1024) NOT NULL
);`,
      },
      configuracao: {
        ...PADRAO,
        pergunta: 'uber',
        busca: 'significado',
        quantidade: 3,
        notaMinima: 0.75,
        regioes: 6,
        somenteVigentes: true,
      },
    },
  ],
};
