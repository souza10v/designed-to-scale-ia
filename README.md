# Engenharia de IA

Cursos interativos de engenharia de IA, em Angular 21.

```bash
npm install
npm start
npx ng test --watch=false
npx ng build
```

## Onde fica cada coisa

- `src/app/core/conteudo/`: cursos, lições, exercícios e documentos usados na simulação
- `src/app/core/simulador-chunking.ts`: divide o documento, faz a busca e escolhe a resposta
- `src/app/core/simulador-embeddings.ts`: compara vetores, aplica filtro, nota mínima e índice
- `src/app/core/simulador-hibrido.ts`: funde a busca por palavras com a busca por significado
- `src/app/core/simulador-reranking.ts`: relê os candidatos da busca híbrida e refaz a ordem
- `src/app/core/simulador-citacoes.ts`: confere a citação de cada frase e decide o que vai para a tela
- `src/app/shared/ui/palco-isometrico/`: cenário comum a todos os diagramas
- `src/app/shared/ui/laboratorio-*/`: diagrama de cada assunto, usado pela lição e pelo exercício

## Nova lição

1. Escreva o conteúdo em `core/conteudo/` com o tipo `LicaoCompleta`.
2. Registre em `core/catalogo.ts` e marque `disponivel: true` em `core/conteudo/cursos.ts`.
3. Teste os números que o texto afirma, como em `simulador-chunking.spec.ts`.

Um assunto novo precisa de simulador, laboratório e controles próprios, além de um `@case` em
`licao.html` e em `exercicio.html`.

Os vetores de `cenario-manual.ts` foram escolhidos à mão para fins didáticos. Eles não saíram de um
modelo de embedding. As leituras do reranker, no mesmo arquivo, também foram escritas à mão.

## Crédito

O layout é inspirado no curso [System Design](https://designed-to-scale.vercel.app), de
[@DilumSanjaya](https://x.com/DilumSanjaya). Código, textos e desenhos deste projeto são próprios.
