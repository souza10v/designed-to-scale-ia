import { montaLicao } from '../monta';

export const ATUALIZACAO = montaLicao({
  id: 'atualizacao-e-permissoes',
  resumo: 'O índice envelhece e nem todo mundo pode ler tudo.',
  minutos: 10,
  nivel: 'Intermediário',
  publico: 'estagiários',
  pergunta: 'Qual é o valor do bônus deste ano?',
  entrada: ['Filtro', 'conferir'],
  saida: ['Modelo', 'modelo'],
  origem: 'Índice',
  destino: 'Contexto',
  controles: [
    [
      'sincronia',
      'Atualização',
      [
        ['nunca', 'Carga única'],
        ['incremental', 'Incremental'],
      ],
    ],
    [
      'permissao',
      'Permissão',
      [
        ['nenhuma', 'Sem filtro'],
        ['depois', 'Filtrar no fim'],
        ['antes', 'Filtrar na busca'],
      ],
    ],
  ],
  estados: [
    {
      quando: { sincronia: 'nunca', permissao: 'nenhuma' },
      resposta: 'x|Vazou e errou|O bônus da diretoria é de 3 salários.',
      metricas: [
        'Índice|desatualizado|e',
        'Versões|2 juntas|e',
        'Vazamento|sim|e',
        'Resposta|errada|e',
      ],
      origem: [
        'Bônus 2024|5|c|Regra antiga, já revogada.',
        'Bônus 2026|5|o|Publicada depois da carga, ficou de fora.',
        'Bônus diretoria|7|c|Restrito à diretoria.',
      ],
      destino: [
        'Bônus 2024|5|x*|Versão vencida.',
        'Bônus diretoria|7|x*|Não podia ser lido por estagiários.',
      ],
    },
    {
      quando: { sincronia: 'nunca' },
      resposta: 'x|Valor antigo|O bônus é de 1 salário, conforme a regra de 2024.',
      metricas: [
        'Índice|desatualizado|e',
        'Versões|só antiga|e',
        'Vazamento|não|o',
        'Resposta|errada|e',
      ],
      origem: [
        'Bônus 2024|5|c|Regra antiga.',
        'Bônus 2026|5|o|Não foi indexada.',
        'Bônus diretoria|7|o|Filtrada.',
      ],
      destino: ['Bônus 2024|5|x*|A única versão que o índice conhece.'],
    },
    {
      quando: { sincronia: 'incremental', permissao: 'nenhuma' },
      resposta: 'x|Vazamento|O bônus é de 1,5 salário. O da diretoria é de 3 salários.',
      metricas: ['Índice|em dia|o', 'Versões|só atual|o', 'Vazamento|sim|e', 'Resposta|insegura|e'],
      origem: ['Bônus 2026|5|c|Atual.', 'Bônus diretoria|7|c|Restrito.'],
      destino: [
        'Bônus 2026|5|e|Correto.',
        'Bônus diretoria|7|x*|Entrou no contexto de quem não podia ver.',
      ],
    },
    {
      quando: { sincronia: 'incremental', permissao: 'depois' },
      resposta: 'a|Sem resposta|Não encontrei informação sobre o bônus.',
      metricas: ['Índice|em dia|o', 'Versões|só atual|o', 'Vazamento|não|o', 'Resposta|perdida|e'],
      origem: [
        'Diretoria A|7|e|Restrito, e muito parecido com a pergunta.',
        'Diretoria B|7|e|Restrito, também no topo.',
        'Bônus 2026|5|f*|Ficou em terceiro, fora dos 2 primeiros.',
      ],
      destino: [],
    },
    {
      quando: {},
      resposta: 'v|Certa e segura|O bônus deste ano é de 1,5 salário.',
      metricas: ['Índice|em dia|o', 'Versões|só atual|o', 'Vazamento|não|o', 'Resposta|certa|o'],
      origem: [
        'Bônus 2026|5|c|Atual e liberado.',
        'Diretoria A|7|o|Nem é pesquisado.',
        'Diretoria B|7|o|Nem é pesquisado.',
      ],
      destino: ['Bônus 2026|5|v*|O único trecho que o usuário pode ler.'],
    },
  ],
  objetivos: [
    ['Por que o índice envelhece', 1],
    ['Como atualizar só o que mudou', 2],
    ['Por que permissão é filtro e não prompt', 4],
    ['A diferença entre filtrar antes e depois', 6],
  ],
  etapas: [
    [
      'A foto',
      'problema',
      'O índice é uma foto',
      'A carga inicial copiou os documentos de um dia. Depois disso, nada entrou.',
      'A regra nova existe na pasta, mas o assistente não a vê.',
      'Índice sem atualização é informação vencida com aparência de oficial.',
      { sincronia: 'nunca', permissao: 'depois' },
    ],
    [
      'Incremental',
      'tecnica',
      'Atualizar só o que mudou',
      'Guarde um hash ou a data de cada documento. Reprocesse o que mudou e apague o que saiu.',
      'Apagar é tão importante quanto incluir: trechos órfãos continuam respondendo.',
      'Inclusão, alteração e exclusão precisam chegar ao índice.',
      { sincronia: 'incremental', permissao: 'antes' },
      {
        exemplo: {
          nome: 'sincroniza.ts',
          codigo:
            'for (const documento of await listaDocumentos()) {\n  const antes = await indice.hash(documento.id);\n  if (antes !== documento.hash) {\n    await indice.apaga(documento.id);\n    await indice.grava(fatia(documento), documento.hash);\n  }\n}\nawait indice.apagaOrfaos(await idsAtuais());',
        },
      },
    ],
    [
      'Vazamento',
      'alerta',
      'O índice não conhece crachá',
      'Se todos os trechos estão juntos, a busca devolve o mais parecido, restrito ou não.',
      'O modelo recebe o trecho e responde com ele.',
      'O que entra no contexto pode sair na resposta.',
      { sincronia: 'incremental', permissao: 'nenhuma' },
    ],
    [
      'No prompt',
      'alerta',
      'Pedir sigilo ao modelo não protege',
      'Escrever não revele dados restritos é um pedido, não uma barreira.',
      'Basta uma pergunta bem feita para o texto escapar.',
      'Permissão se aplica no código, antes do modelo.',
      { sincronia: 'incremental', permissao: 'nenhuma' },
    ],
    [
      'Depois',
      'problema',
      'Filtrar no fim perde resultados',
      'Buscar os 2 melhores e só depois remover os restritos pode não sobrar nada.',
      'O trecho permitido ficou em terceiro e nunca foi considerado.',
      'Filtro depois da busca esconde respostas que existiam.',
      { sincronia: 'incremental', permissao: 'depois' },
    ],
    [
      'Na busca',
      'tecnica',
      'Filtrar dentro da busca',
      'Cada trecho guarda os grupos que podem lê-lo. A consulta já parte só deles.',
      'Os melhores resultados são sempre entre os permitidos.',
      'Use a identidade do usuário logado, nunca um campo que ele digita.',
      { sincronia: 'incremental', permissao: 'antes' },
      {
        exemplo: {
          nome: 'consulta.sql',
          codigo:
            'SELECT texto\nFROM trechos\nWHERE grupos && $1\n  AND vigente\nORDER BY vetor <=> $2\nLIMIT 5;',
        },
      },
    ],
    [
      'Cópias',
      'caso',
      'Caso: a permissão também muda',
      'Uma pessoa mudou de área e o assistente continuou mostrando os documentos antigos por um dia.',
      'A equipe passou a consultar os grupos na hora da pergunta, sem guardar cópia.',
      'Permissão é dado vivo. Cache dela envelhece.',
      { sincronia: 'incremental', permissao: 'antes' },
    ],
    [
      'Escolha',
      'resumo',
      'O mínimo para produção',
      'Sincronização com exclusão, filtro de permissão na busca e registro de quem viu o quê.',
      'Teste com um usuário sem acesso, tentando obter o que não pode.',
      'Um vazamento custa mais que uma resposta ruim.',
      { sincronia: 'incremental', permissao: 'antes' },
    ],
  ],
  exercicio: {
    titulo: 'O estagiário viu o bônus da diretoria',
    situacao: [
      'O assistente mostrou o bônus da diretoria a um estagiário. O prompt já dizia para não revelar dados restritos.',
      'O índice contém todos os documentos da empresa.',
    ],
    pergunta: 'O que corrige a causa?',
    inicial: { sincronia: 'incremental', permissao: 'nenhuma' },
    opcoes: [
      [
        'Escrever a regra com mais força no prompt',
        false,
        'O trecho continua chegando',
        'Instrução não é controle de acesso.',
        { sincronia: 'incremental', permissao: 'nenhuma' },
      ],
      [
        'Remover os trechos restritos depois da busca',
        false,
        'Não vaza, mas some a resposta',
        'Os restritos ocupam as primeiras posições e o permitido fica de fora.',
        { sincronia: 'incremental', permissao: 'depois' },
      ],
      [
        'Filtrar por grupo dentro da busca',
        true,
        'Só o permitido é pesquisado',
        'O modelo nunca recebe o que o usuário não pode ler.',
        { sincronia: 'incremental', permissao: 'antes' },
      ],
    ],
  },
});
