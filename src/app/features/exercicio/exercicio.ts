import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalogo } from '../../core/catalogo';
import { OpcaoBase, OpcaoExercicio } from '../../core/models';
import { Progresso } from '../../core/progresso';
import { Etiquetas } from '../../shared/ui/etiquetas/etiquetas';
import { Icone } from '../../shared/ui/icone/icone';
import { LaboratorioChunking } from '../../shared/ui/laboratorio-chunking/laboratorio-chunking';
import { LaboratorioCitacoes } from '../../shared/ui/laboratorio-citacoes/laboratorio-citacoes';
import { LaboratorioEmbeddings } from '../../shared/ui/laboratorio-embeddings/laboratorio-embeddings';
import { LaboratorioFluxo } from '../../shared/ui/laboratorio-fluxo/laboratorio-fluxo';
import { LaboratorioHibrido } from '../../shared/ui/laboratorio-hibrido/laboratorio-hibrido';
import { LaboratorioReranking } from '../../shared/ui/laboratorio-reranking/laboratorio-reranking';
import { NaoEncontrado } from '../../shared/ui/nao-encontrado/nao-encontrado';
import { OpcoesExercicio } from './opcoes-exercicio/opcoes-exercicio';

@Component({
  selector: 'app-exercicio',
  imports: [
    RouterLink,
    Etiquetas,
    Icone,
    LaboratorioChunking,
    LaboratorioCitacoes,
    LaboratorioEmbeddings,
    LaboratorioFluxo,
    LaboratorioHibrido,
    LaboratorioReranking,
    NaoEncontrado,
    OpcoesExercicio,
  ],
  templateUrl: './exercicio.html',
  styleUrl: './exercicio.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Exercicio {
  private readonly catalogo = inject(Catalogo);
  private readonly progresso = inject(Progresso);

  readonly idExercicio = input.required<string>();

  protected readonly exercicio = computed(() => this.catalogo.exercicio(this.idExercicio()));
  protected readonly licao = computed(() =>
    this.catalogo.resumoDaLicao(this.exercicio()?.licao ?? ''),
  );
  protected readonly escolhida = linkedSignal<string, OpcaoBase | undefined>({
    source: this.idExercicio,
    computation: () => undefined,
  });

  protected configuracaoAtual<Configuracao>(exercicio: {
    configuracao: Configuracao;
    opcoes: OpcaoExercicio<Configuracao>[];
  }): Configuracao {
    const escolhida = exercicio.opcoes.find((opcao) => opcao.id === this.escolhida()?.id);
    return escolhida?.configuracao ?? exercicio.configuracao;
  }

  protected desfaz() {
    this.escolhida.set(undefined);
  }

  protected escolhe(opcao: OpcaoBase) {
    this.escolhida.set(opcao);
    if (opcao.certa) {
      this.progresso.registraExercicio(this.idExercicio());
    }
  }
}
