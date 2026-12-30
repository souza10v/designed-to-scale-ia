import type { NomeIcone } from '../shared/ui/icone/icone';

export type Estrategia = 'tamanho' | 'secao';

export type SituacaoResposta = 'certa' | 'errada' | 'vazia';

export type TipoEtapa = 'problema' | 'conceito' | 'tecnica' | 'caso' | 'alerta' | 'resumo';

export interface ConfiguracaoChunking {
  estrategia: Estrategia;
  tamanho: number;
  sobreposicao: number;
  quantidade: number;
}

export interface SecaoDocumento {
  titulo: string;
  texto: string;
}

export interface FatoNecessario {
  id: string;
  nome: string;
  trecho: string;
}

export interface RespostaPossivel {
  rotulo?: string;
  exige: string[];
  situacao: SituacaoResposta;
  texto: string;
}

export interface CenarioRag {
  documento: string;
  publico: string;
  secoes: SecaoDocumento[];
  pergunta: string;
  fatos: FatoNecessario[];
  respostas: RespostaPossivel[];
}

export interface PalavraDocumento {
  texto: string;
  secao: number;
  titulo: boolean;
}

export interface Pedaco {
  indice: number;
  inicio: number;
  fim: number;
  texto: string;
  relevancia: number;
  escolhido: boolean;
  fatos: string[];
}

export interface SegmentoTexto {
  texto: string;
  inicio: number;
  pedaco: number;
  comecaPedaco: boolean;
  escolhido: boolean;
  fato: boolean;
}

export interface SecaoFatiada {
  indice: number;
  titulo: SegmentoTexto[];
  corpo: SegmentoTexto[];
}

export interface FatoVerificado {
  id: string;
  nome: string;
  encontrado: boolean;
}

export interface ResultadoRag {
  pedacos: Pedaco[];
  escolhidos: Pedaco[];
  secoes: SecaoFatiada[];
  fatos: FatoVerificado[];
  resposta: RespostaPossivel;
  palavrasContexto: number;
  percentualUtil: number;
}

export interface ExemploCodigo {
  nome: string;
  codigo: string;
}

export interface EtapaBase {
  rotulo: string;
  tipo: TipoEtapa;
  titulo: string;
  paragrafos: string[];
  destaque: string;
  experimente?: string;
  exemplo?: ExemploCodigo;
}

export interface Etapa<Configuracao> extends EtapaBase {
  configuracao: Configuracao;
}

export interface Objetivo {
  texto: string;
  etapa: number;
}

export interface Licao<Assunto, Cenario, Configuracao> {
  assunto: Assunto;
  id: string;
  resumo: string;
  minutos: number;
  nivel: string;
  objetivos: Objetivo[];
  cenario: Cenario;
  etapas: Etapa<Configuracao>[];
  exercicio: string;
}

export type LicaoChunking = Licao<'chunking', CenarioRag, ConfiguracaoChunking>;
export type LicaoEmbeddings = Licao<'embeddings', CenarioVetorial, ConfiguracaoVetorial>;
export type LicaoHibrida = Licao<'hibrida', CenarioVetorial, ConfiguracaoHibrida>;
export type LicaoReranking = Licao<'reranking', CenarioVetorial, ConfiguracaoReranking>;
export type LicaoCitacoes = Licao<'citacoes', CenarioCitacoes, ConfiguracaoCitacoes>;
export type LicaoCompleta =
  LicaoChunking | LicaoEmbeddings | LicaoHibrida | LicaoReranking | LicaoCitacoes | LicaoFluxo;

export interface OpcaoBase {
  id: string;
  texto: string;
  certa: boolean;
  veredito: string;
  explicacao: string;
}

export interface OpcaoExercicio<Configuracao> extends OpcaoBase {
  configuracao: Configuracao;
}

export interface ExercicioDe<Assunto, Cenario, Configuracao> {
  assunto: Assunto;
  id: string;
  licao: string;
  titulo: string;
  minutos: number;
  nivel: string;
  situacao: string[];
  pergunta: string;
  cenario: Cenario;
  configuracao: Configuracao;
  opcoes: OpcaoExercicio<Configuracao>[];
}

export type ExercicioChunking = ExercicioDe<'chunking', CenarioRag, ConfiguracaoChunking>;
export type ExercicioEmbeddings = ExercicioDe<'embeddings', CenarioVetorial, ConfiguracaoVetorial>;
export type ExercicioHibrido = ExercicioDe<'hibrida', CenarioVetorial, ConfiguracaoHibrida>;
export type ExercicioReranking = ExercicioDe<'reranking', CenarioVetorial, ConfiguracaoReranking>;
export type ExercicioCitacoes = ExercicioDe<'citacoes', CenarioCitacoes, ConfiguracaoCitacoes>;
export type Exercicio =
  | ExercicioChunking
  | ExercicioEmbeddings
  | ExercicioHibrido
  | ExercicioReranking
  | ExercicioCitacoes
  | ExercicioFluxo;

export interface LicaoResumo {
  etapas?: number;
  id: string;
  titulo: string;
  disponivel: boolean;
}

export interface Curso {
  id: string;
  numero: number;
  titulo: string;
  descricao: string;
  caso: string;
  opcional: boolean;
  licoes: LicaoResumo[];
}

export type IconeMetrica = 'corte' | 'texto' | 'util' | 'fatos';

export interface Metrica {
  icone: IconeMetrica;
  nome: string;
  valor: string;
  valorCurto?: string;
  quantidade: number;
  tom: 'neutro' | 'ok' | 'aviso' | 'erro';
}

export interface CursoComProgresso extends Curso {
  concluidas: number;
}

export interface ItemBusca {
  titulo: string;
  texto: string;
  origem: string;
  rota: (string | number)[];
}

export interface Medidor {
  rotulo: string;
  percentual: number;
  valor: string;
  tom: Metrica['tom'];
}

export interface Mudanca {
  tipo: 'melhora' | 'piora' | 'troca';
  texto: string;
}

export type TipoBusca = 'palavras' | 'significado';

export type ModeloEmbedding = 'antigo' | 'novo';

export interface TrechoVetorial {
  id: string;
  rotulo: string;
  texto: string;
  documento: string;
  vigente: boolean;
  regiao: string;
  vetor: number[];
}

export interface LeituraDoPar {
  assunto: number;
  resposta: number;
}

export interface PerguntaVetorial {
  id: string;
  texto: string;
  vetor: number[];
  necessarios: string[];
  respostas: RespostaPossivel[];
  semTrechos: RespostaPossivel;
  leituras?: Record<string, LeituraDoPar>;
}

export interface CenarioVetorial {
  documento: string;
  publico: string;
  dimensoes: string[];
  trechos: TrechoVetorial[];
  perguntas: PerguntaVetorial[];
}

export interface ConfiguracaoVetorial {
  pergunta: string;
  busca: TipoBusca;
  quantidade: number;
  notaMinima: number;
  regioes: number;
  somenteVigentes: boolean;
  modeloPergunta: ModeloEmbedding;
  modeloTrechos: ModeloEmbedding;
}

export interface TrechoAvaliado {
  trecho: TrechoVetorial;
  vetor: number[];
  nota: number;
  consultado: boolean;
  enviado: boolean;
  necessario: boolean;
}

export interface ResultadoVetorial {
  pergunta: PerguntaVetorial;
  vetorPergunta: number[];
  trechos: TrechoAvaliado[];
  enviados: TrechoAvaliado[];
  comparacoes: number;
  encontrados: number;
  resposta: RespostaPossivel;
}

export type TipoFusao = 'soma' | 'escala' | 'posicao';

export interface ConfiguracaoHibrida {
  pergunta: string;
  fusao: TipoFusao;
  pesoSignificado: number;
  candidatos: number;
  quantidade: number;
}

export interface Colocacao {
  posicao: number;
  nota: number;
  candidato: boolean;
}

export interface TrechoFundido {
  trecho: TrechoVetorial;
  palavras: Colocacao | null;
  significado: Colocacao;
  total: number;
  concorre: boolean;
  enviado: boolean;
  necessario: boolean;
}

export interface ResultadoHibrido {
  pergunta: PerguntaVetorial;
  trechos: TrechoFundido[];
  enviados: TrechoFundido[];
  candidatos: number;
  posicaoDoCerto: number | null;
  resposta: RespostaPossivel;
}

export interface ConfiguracaoReranking {
  pergunta: string;
  reranker: 'desligado' | 'ligado';
  candidatos: number;
  quantidade: number;
  notaMinima: number;
}

export interface TrechoRelido {
  trecho: TrechoVetorial;
  lugarNaBusca: number;
  forcaNaBusca: number;
  candidato: boolean;
  leitura: LeituraDoPar;
  nota: number;
  lugarFinal: number | null;
  enviado: boolean;
  necessario: boolean;
}

export interface ResultadoReranking {
  pergunta: PerguntaVetorial;
  naBusca: TrechoRelido[];
  naOrdemFinal: TrechoRelido[];
  enviados: TrechoRelido[];
  leituras: number;
  certo: TrechoRelido | null;
  resposta: RespostaPossivel;
}

export type Instrucao = 'livre' | 'citar' | 'recusar';

export type Conferencia = 'nenhuma' | 'citacao' | 'sentido';

export interface FraseDoModelo {
  id: string;
  rotulo: string;
  texto: string;
  fonte: string;
  citacao: string;
  sustentada: boolean;
  verdadeira: boolean;
  chute: boolean;
  refeita?: string;
}

export interface PerguntaCitada {
  id: string;
  texto: string;
  enviados: string[];
  frases: FraseDoModelo[];
  lacuna: string | null;
  semFrases: string;
  temResposta: boolean;
}

export interface CenarioCitacoes {
  documento: string;
  publico: string;
  trechos: TrechoVetorial[];
  perguntas: PerguntaCitada[];
}

export interface ConfiguracaoCitacoes {
  pergunta: string;
  instrucao: Instrucao;
  conferencia: Conferencia;
}

export interface FraseConferida {
  frase: FraseDoModelo;
  texto: string;
  numeroDaFonte: number;
  trechoDaFonte: TrechoVetorial;
  citacaoExiste: boolean;
  barrada: boolean;
  mostrada: boolean;
  verdadeira: boolean;
}

export interface ResultadoCitacoes {
  pergunta: PerguntaCitada;
  enviados: TrechoVetorial[];
  frases: FraseConferida[];
  comFonte: boolean;
  resposta: RespostaPossivel;
}

export type ConfiguracaoFluxo = Record<string, string>;

export type ClassePeca = 'comum' | 'enviado' | 'certo' | 'errado' | 'faltou' | 'fora';

export interface Peca {
  rotulo: string;
  nivel: number;
  classe: ClassePeca;
  detalhe: string;
  destacada: boolean;
}

export interface ControleFluxo {
  id: string;
  rotulo: string;
  opcoes: { valor: string; texto: string }[];
}

export interface EstadoFluxo {
  quando: ConfiguracaoFluxo;
  resposta: RespostaPossivel;
  metricas: Metrica[];
  origem: Peca[];
  destino: Peca[];
}

export interface BlocoFluxo {
  nome: string;
  icone: NomeIcone;
}

export interface CenarioFluxo {
  publico: string;
  pergunta: string;
  entrada: BlocoFluxo;
  saida: BlocoFluxo;
  nomeOrigem: string;
  nomeDestino: string;
  controles: ControleFluxo[];
  estados: EstadoFluxo[];
}

export type LicaoFluxo = Licao<'fluxo', CenarioFluxo, ConfiguracaoFluxo>;
export type ExercicioFluxo = ExercicioDe<'fluxo', CenarioFluxo, ConfiguracaoFluxo>;
