import { LicaoHibrida } from '../models';
import { CENARIO_MANUAL } from './cenario-manual';

export const LICAO_BUSCA_HIBRIDA: LicaoHibrida = {
  assunto: 'hibrida',
  id: 'busca-hibrida',
  resumo: 'Duas buscas que erram sozinhas podem acertar juntas.',
  minutos: 12,
  nivel: 'Intermediário',
  cenario: CENARIO_MANUAL,
  exercicio: 'fusao-desigual',
  objetivos: [
    { texto: 'Por que juntar palavras e significado', etapa: 3 },
    { texto: 'Por que não dá para somar as notas direto', etapa: 4 },
    { texto: 'Como funciona a fusão por posição (RRF)', etapa: 6 },
    { texto: 'Quantos candidatos pedir a cada busca', etapa: 7 },
    { texto: 'Como o peso ajuda uma pergunta e atrapalha outra', etapa: 9 },
  ],
  etapas: [
    {
      rotulo: 'Palavras',
      tipo: 'problema',
      titulo: 'A palavra certa, no trecho errado',
      paragrafos: [
        'Alguém quer saber com quantos dias de antecedência deve marcar as férias, mas escreveu "descanso". A busca por palavras achou "dias", "antes" e "saída" no trecho do adiantamento.',
        'O assistente respondeu três dias. O certo são trinta, e o trecho das férias ficou em segundo lugar.',
      ],
      destaque: 'Coincidir em várias palavras não é falar do mesmo assunto.',
      experimente: 'Abra Placar e veja quem ficou em segundo.',
      configuracao: {
        pergunta: 'descanso',
        fusao: 'posicao',
        pesoSignificado: 0,
        candidatos: 6,
        quantidade: 1,
      },
    },
    {
      rotulo: 'Sentido',
      tipo: 'problema',
      titulo: 'O assunto certo, na regra errada',
      paragrafos: [
        'A busca por significado entendeu que descanso é férias. Só que colocou na frente a regra sobre dividir em períodos, e não a do prazo.',
        'O trecho certo ficou em segundo lugar de novo. As duas buscas erraram, cada uma por um motivo.',
      ],
      destaque:
        'Quando duas buscas diferentes colocam o mesmo trecho no alto, isso é um bom sinal.',
      experimente: 'Leve Significado % para o meio.',
      configuracao: {
        pergunta: 'descanso',
        fusao: 'posicao',
        pesoSignificado: 100,
        candidatos: 6,
        quantidade: 1,
      },
    },
    {
      rotulo: 'Juntar',
      tipo: 'conceito',
      titulo: 'O segundo lugar que vence',
      paragrafos: [
        'A busca híbrida roda as duas buscas e funde as listas em uma só. O trecho das férias aparece bem nas duas e sobe para primeiro.',
        'O adiantamento só vai bem em palavras, e os períodos só em significado. Nenhum dos dois tem o apoio da outra lista.',
      ],
      destaque: 'A fusão premia quem é bom nas duas listas, mesmo sem ser o melhor em nenhuma.',
      experimente: 'Abra Placar e compare as duas colunas.',
      configuracao: {
        pergunta: 'descanso',
        fusao: 'posicao',
        pesoSignificado: 50,
        candidatos: 6,
        quantidade: 1,
      },
    },
    {
      rotulo: 'A soma',
      tipo: 'alerta',
      titulo: 'Somar as notas direto não funciona',
      paragrafos: [
        'Parece natural somar as duas notas. Mas a nota por palavras chega a 6,47 aqui, e a de significado nunca passa de 1.',
        'Na soma, as palavras falam mais alto, e o adiantamento volta ao topo. A busca por significado quase não conta.',
      ],
      destaque:
        'Notas de buscas diferentes não estão na mesma unidade. É como somar metros com quilos.',
      configuracao: {
        pergunta: 'descanso',
        fusao: 'soma',
        pesoSignificado: 50,
        candidatos: 6,
        quantidade: 1,
      },
    },
    {
      rotulo: 'A escala',
      tipo: 'tecnica',
      titulo: 'Pôr as notas na mesma escala',
      paragrafos: [
        'Uma saída é converter cada lista para o intervalo de 0 a 1: o melhor candidato vale 1, e o pior vale 0. Depois, somar.',
        'As férias voltam ao primeiro lugar, mas por pouco: 0,52 contra 0,50. A escala depende dos candidatos, e um valor fora do comum muda tudo.',
      ],
      destaque: 'Normalizar preserva a distância entre as notas, para o bem e para o mal.',
      exemplo: {
        nome: 'escala.ts',
        codigo: `function colocaNaEscala(notas: number[]): number[] {
  const menor = Math.min(...notas);
  const maior = Math.max(...notas);

  if (maior === menor) {
    return notas.map(() => 1);
  }

  return notas.map((nota) => (nota - menor) / (maior - menor));
}`,
      },
      configuracao: {
        pergunta: 'descanso',
        fusao: 'escala',
        pesoSignificado: 50,
        candidatos: 6,
        quantidade: 1,
      },
    },
    {
      rotulo: 'Posição',
      tipo: 'tecnica',
      titulo: 'Esquecer a nota e usar a posição',
      paragrafos: [
        'O RRF, fusão por posição recíproca, ignora as notas. Cada lista dá 1 / (60 + posição) ao trecho, e os valores são somados.',
        'Agora as férias vencem com o dobro dos pontos do segundo colocado. O 60 é um valor muito usado, que suaviza a diferença entre os primeiros lugares.',
      ],
      destaque:
        'O RRF é um bom ponto de partida: não exige ajuste de escala e aceita qualquer busca que devolva uma lista.',
      exemplo: {
        nome: 'rrf.ts',
        codigo: `const AMORTECIMENTO = 60;

function fundePorPosicao(listas: string[][]): string[] {
  const placar = new Map<string, number>();

  for (const lista of listas) {
    lista.forEach((id, indice) => {
      const pontos = 1 / (AMORTECIMENTO + indice + 1);
      placar.set(id, (placar.get(id) ?? 0) + pontos);
    });
  }

  return [...placar.entries()]
    .sort((primeiro, segundo) => segundo[1] - primeiro[1])
    .map(([id]) => id);
}`,
      },
      configuracao: {
        pergunta: 'descanso',
        fusao: 'posicao',
        pesoSignificado: 50,
        candidatos: 6,
        quantidade: 1,
      },
    },
    {
      rotulo: 'Candidatos',
      tipo: 'problema',
      titulo: 'Listas curtas demais',
      paragrafos: [
        'Aqui cada busca entrega só um candidato. Como as férias estavam em segundo nas duas, elas nem entraram na disputa.',
        'A fusão só escolhe entre o que recebe. Se o trecho certo não está em nenhuma lista, não há fórmula que resolva.',
      ],
      destaque:
        'Peça às buscas mais do que você vai enviar. É comum buscar de 20 a 100 candidatos e enviar de 3 a 10.',
      experimente: 'Aumente os candidatos para 2.',
      configuracao: {
        pergunta: 'descanso',
        fusao: 'posicao',
        pesoSignificado: 50,
        candidatos: 1,
        quantidade: 1,
      },
    },
    {
      rotulo: 'Empate',
      tipo: 'alerta',
      titulo: 'O que a posição não enxerga',
      paragrafos: [
        'No erro E-4021, cada trecho tem um primeiro e um segundo lugar. Deu empate, e o desempate escolheu o código errado.',
        'A posição esconde a diferença: em palavras, 4,70 contra 2,08. Em significado, as notas são praticamente iguais.',
      ],
      destaque:
        'O RRF joga fora o tamanho da vantagem. Em troca, não se engana com escalas diferentes.',
      experimente: 'Troque para Escala, ou envie dois trechos.',
      configuracao: {
        pergunta: 'codigo',
        fusao: 'posicao',
        pesoSignificado: 50,
        candidatos: 6,
        quantidade: 1,
      },
    },
    {
      rotulo: 'O peso',
      tipo: 'caso',
      titulo: 'Caso: um peso para cada tipo de pergunta',
      paragrafos: [
        'Um time deu 70% do peso às palavras, porque os clientes citavam muitos códigos. Funcionou, até alguém perguntar sobre Uber.',
        'O manual não tem essa palavra, e "hotel" venceu sozinho. O mesmo peso que ajuda uma pergunta atrapalha a outra.',
      ],
      destaque: 'Ajuste o peso com um conjunto de perguntas reais, nunca com uma só.',
      experimente: 'Suba Significado % para 60.',
      configuracao: {
        pergunta: 'uber',
        fusao: 'posicao',
        pesoSignificado: 30,
        candidatos: 6,
        quantidade: 1,
      },
    },
    {
      rotulo: 'Escolha',
      tipo: 'resumo',
      titulo: 'Como montar a sua híbrida',
      paragrafos: [
        'Comece com RRF, pesos iguais e listas longas. Mude só quando os seus testes mostrarem um erro que se repete.',
        'Se as perguntas nunca trazem códigos, nomes ou siglas, talvez a busca por significado baste. A híbrida custa duas buscas em vez de uma.',
      ],
      destaque:
        'A híbrida aumenta a chance de o trecho certo estar na lista. Colocá-lo em primeiro é o trabalho do reranking, a próxima lição.',
      exemplo: {
        nome: 'busca.ts',
        codigo: `async function buscaHibrida(pergunta: string): Promise<Trecho[]> {
  const [porPalavras, porSignificado] = await Promise.all([
    buscaPorPalavras(pergunta, { limite: 50 }),
    buscaPorSignificado(pergunta, { limite: 50 }),
  ]);

  const ids = fundePorPosicao([porPalavras, porSignificado]);
  return carregaTrechos(ids.slice(0, 5));
}`,
      },
      configuracao: {
        pergunta: 'descanso',
        fusao: 'posicao',
        pesoSignificado: 50,
        candidatos: 6,
        quantidade: 3,
      },
    },
  ],
};
