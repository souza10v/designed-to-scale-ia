import type { NomeIcone } from '../../shared/ui/icone/icone';
import {
  ClassePeca,
  ConfiguracaoFluxo,
  ControleFluxo,
  EstadoFluxo,
  ExemploCodigo,
  ExercicioFluxo,
  IconeMetrica,
  LicaoFluxo,
  Metrica,
  Peca,
  SituacaoResposta,
  TipoEtapa,
} from '../models';

export type EtapaCurta = [
  rotulo: string,
  tipo: TipoEtapa,
  titulo: string,
  primeiro: string,
  segundo: string,
  destaque: string,
  escolha: ConfiguracaoFluxo,
  extra?: { experimente?: string; exemplo?: ExemploCodigo },
];

export type OpcaoCurta = [
  texto: string,
  certa: boolean,
  veredito: string,
  explicacao: string,
  escolha: ConfiguracaoFluxo,
];

export interface EstadoCurto {
  quando: ConfiguracaoFluxo;
  resposta: string;
  metricas: string[];
  origem: string[];
  destino: string[];
}

export interface LicaoCurta {
  id: string;
  resumo: string;
  minutos: number;
  nivel: 'Iniciante' | 'Intermediário' | 'Avançado';
  publico: string;
  pergunta: string;
  entrada: [string, NomeIcone];
  saida: [string, NomeIcone];
  origem: string;
  destino: string;
  controles: [string, string, [string, string][]][];
  estados: EstadoCurto[];
  objetivos: [string, number][];
  etapas: EtapaCurta[];
  aprofundamento: string[];
  exercicio: {
    titulo: string;
    situacao: [string, string];
    pergunta: string;
    inicial: ConfiguracaoFluxo;
    opcoes: OpcaoCurta[];
  };
}

export interface ConteudoFluxo {
  licao: LicaoFluxo;
  exercicio: ExercicioFluxo;
}

const CLASSES: Record<string, ClassePeca> = {
  c: 'comum',
  e: 'enviado',
  v: 'certo',
  x: 'errado',
  f: 'faltou',
  o: 'fora',
};

const SITUACOES: Record<string, SituacaoResposta> = { v: 'certa', x: 'errada', a: 'vazia' };

const TONS: Record<string, Metrica['tom']> = { o: 'ok', e: 'erro', a: 'aviso', n: 'neutro' };

const QUANTIDADE_POR_TOM: Record<Metrica['tom'], number> = {
  erro: 0,
  aviso: 1,
  neutro: 1,
  ok: 2,
};

const ICONES_DE_METRICA: IconeMetrica[] = ['corte', 'texto', 'util', 'fatos'];

export function montaLicao(curta: LicaoCurta): ConteudoFluxo {
  const controles = curta.controles.map(montaControle);
  const padrao = Object.fromEntries(
    controles.map((controle) => [controle.id, controle.opcoes[0].valor]),
  );
  const completa = (escolha: ConfiguracaoFluxo) => ({ ...padrao, ...escolha });
  const cenario = {
    publico: curta.publico,
    pergunta: curta.pergunta,
    entrada: { nome: curta.entrada[0], icone: curta.entrada[1] },
    saida: { nome: curta.saida[0], icone: curta.saida[1] },
    nomeOrigem: curta.origem,
    nomeDestino: curta.destino,
    controles,
    estados: curta.estados.map(montaEstado),
  };
  const idExercicio = `${curta.id}-incidente`;

  return {
    licao: {
      assunto: 'fluxo',
      id: curta.id,
      resumo: curta.resumo,
      minutos: curta.minutos,
      nivel: curta.nivel,
      cenario,
      exercicio: idExercicio,
      objetivos: curta.objetivos.map(([texto, etapa]) => ({ texto, etapa })),
      etapas: curta.etapas.map(
        ([rotulo, tipo, titulo, primeiro, segundo, destaque, escolha, extra], indice) => ({
          rotulo,
          tipo,
          titulo,
          paragrafos: [primeiro, segundo, curta.aprofundamento[indice]],
          destaque,
          ...extra,
          configuracao: completa(escolha),
        }),
      ),
    },
    exercicio: {
      assunto: 'fluxo',
      id: idExercicio,
      licao: curta.id,
      titulo: curta.exercicio.titulo,
      minutos: 3,
      nivel: curta.nivel,
      situacao: curta.exercicio.situacao,
      pergunta: curta.exercicio.pergunta,
      cenario,
      configuracao: completa(curta.exercicio.inicial),
      opcoes: curta.exercicio.opcoes.map(
        ([texto, certa, veredito, explicacao, escolha], indice) => ({
          id: `opcao-${indice + 1}`,
          texto,
          certa,
          veredito,
          explicacao,
          configuracao: completa(escolha),
        }),
      ),
    },
  };
}

function montaControle([id, rotulo, opcoes]: LicaoCurta['controles'][number]): ControleFluxo {
  return { id, rotulo, opcoes: opcoes.map(([valor, texto]) => ({ valor, texto })) };
}

function montaEstado(curto: EstadoCurto): EstadoFluxo {
  const [situacao, rotulo, texto] = curto.resposta.split('|');
  return {
    quando: curto.quando,
    resposta: { exige: [], situacao: SITUACOES[situacao], rotulo, texto },
    metricas: curto.metricas.map(montaMetrica),
    origem: curto.origem.map(montaPeca),
    destino: curto.destino.map(montaPeca),
  };
}

function montaMetrica(curta: string, indice: number): Metrica {
  const [nome, valor, codigo] = curta.split('|');
  const tom = TONS[codigo];
  return {
    icone: ICONES_DE_METRICA[indice],
    nome,
    valor,
    tom,
    quantidade: QUANTIDADE_POR_TOM[tom],
  };
}

function montaPeca(curta: string): Peca {
  const [rotulo, nivel, codigo, detalhe] = curta.split('|');
  return {
    rotulo,
    nivel: Number(nivel) / 10,
    classe: CLASSES[codigo[0]],
    detalhe,
    destacada: codigo.endsWith('*'),
  };
}
