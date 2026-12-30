import { CURSOS } from '../conteudo/cursos';
import { ConfiguracaoFluxo, ControleFluxo } from '../models';
import { resolveEstado } from '../simulador-fluxo';
import { CARREGADORES } from './carregadores';
import { ConteudoFluxo } from './monta';

async function carregaTodos(): Promise<ConteudoFluxo[]> {
  const listas = await Promise.all(Object.values(CARREGADORES).map((carrega) => carrega()));
  return listas.flat();
}

function combina(controles: ControleFluxo[]): ConfiguracaoFluxo[] {
  return controles.reduce<ConfiguracaoFluxo[]>(
    (combinacoes, controle) =>
      combinacoes.flatMap((combinacao) =>
        controle.opcoes.map((opcao) => ({ ...combinacao, [controle.id]: opcao.valor })),
      ),
    [{}],
  );
}

describe('lições em fluxo', () => {
  it('têm resultado para qualquer combinação dos controles', async () => {
    for (const { licao } of await carregaTodos()) {
      for (const configuracao of combina(licao.cenario.controles)) {
        expect(() => resolveEstado(licao.cenario, configuracao), licao.id).not.toThrow();
      }
    }
  });

  it('usam valores que existem nos controles', async () => {
    for (const { licao, exercicio } of await carregaTodos()) {
      const configuracoes = [
        ...licao.etapas.map((etapa) => etapa.configuracao),
        ...exercicio.opcoes.map((opcao) => opcao.configuracao),
        exercicio.configuracao,
        ...licao.cenario.estados.map((estado) => estado.quando),
      ];
      for (const configuracao of configuracoes) {
        for (const [chave, valor] of Object.entries(configuracao)) {
          const controle = licao.cenario.controles.find((candidato) => candidato.id === chave);
          expect(
            controle?.opcoes.map((opcao) => opcao.valor),
            `${licao.id}: ${chave}=${valor}`,
          ).toContain(valor);
        }
      }
    }
  });

  it('mostram quatro métricas, até oito peças e textos completos', async () => {
    for (const { licao } of await carregaTodos()) {
      for (const estado of licao.cenario.estados) {
        expect(estado.metricas.length, licao.id).toBe(4);
        expect(
          estado.metricas.every((metrica) => metrica.tom),
          licao.id,
        ).toBe(true);
        expect(estado.resposta.situacao && estado.resposta.texto, licao.id).toBeTruthy();
        for (const pecas of [estado.origem, estado.destino]) {
          expect(pecas.length, licao.id).toBeLessThanOrEqual(8);
          expect(
            pecas.every((peca) => peca.classe && peca.detalhe && !Number.isNaN(peca.nivel)),
            licao.id,
          ).toBe(true);
        }
      }
      expect(licao.objetivos.every((objetivo) => objetivo.etapa <= licao.etapas.length)).toBe(true);
    }
  });

  it('explicam cada etapa em três parágrafos', async () => {
    for (const { licao } of await carregaTodos()) {
      for (const etapa of licao.etapas) {
        expect(etapa.paragrafos.filter(Boolean).length, `${licao.id}: ${etapa.rotulo}`).toBe(3);
      }
    }
  });

  it('têm um exercício em que só a opção certa resolve', async () => {
    for (const { licao, exercicio } of await carregaTodos()) {
      const situacao = (configuracao: ConfiguracaoFluxo) =>
        resolveEstado(licao.cenario, configuracao).resposta.situacao;

      expect(situacao(exercicio.configuracao), licao.id).not.toBe('certa');
      expect(exercicio.opcoes.filter((opcao) => opcao.certa).length, licao.id).toBe(1);
      for (const opcao of exercicio.opcoes) {
        expect(situacao(opcao.configuracao) === 'certa', `${licao.id}: ${opcao.texto}`).toBe(
          opcao.certa,
        );
      }
    }
  });

  it('estão liberadas no catálogo com o número certo de etapas', async () => {
    const resumos = CURSOS.flatMap((curso) => curso.licoes);
    for (const { licao } of await carregaTodos()) {
      const resumo = resumos.find((candidato) => candidato.id === licao.id);
      expect(resumo?.disponivel, licao.id).toBe(true);
      expect(resumo?.etapas, licao.id).toBe(licao.etapas.length);
    }
  });
});
