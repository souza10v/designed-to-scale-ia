import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Ponto, desenhaLaje, desloca, tracaLinhaArredondada } from '../../../core/isometria';
import { Medidor, RespostaPossivel } from '../../../core/models';
import { NomeIcone } from '../icone/icone';
import { RespostaModelo } from '../resposta-modelo/resposta-modelo';
import { BlocoIsometrico, CorBloco } from './bloco-isometrico/bloco-isometrico';
import { Cena } from './cenas';
import { EtiquetaIsometrica } from './etiqueta-isometrica/etiqueta-isometrica';

const CORES_DO_MODELO = { certa: 'verde', errada: 'vermelho', vazia: 'azul' } as const;

@Component({
  selector: 'app-palco-isometrico',
  imports: [BlocoIsometrico, EtiquetaIsometrica, RespostaModelo],
  templateUrl: './palco-isometrico.html',
  styleUrl: './palco-isometrico.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PalcoIsometrico {
  readonly cena = input.required<Cena>();
  readonly descricao = input.required<string>();
  readonly publico = input.required<string>();
  readonly pergunta = input.required<string>();
  readonly nomeEntrada = input.required<string>();
  readonly iconeEntrada = input.required<NomeIcone>();
  readonly nomeSaida = input('Modelo');
  readonly iconeSaida = input<NomeIcone>('modelo');
  readonly nomeColecao = input.required<string>();
  readonly resposta = input.required<RespostaPossivel>();
  readonly medidor = input<Medidor | null>(null);
  readonly pausado = input(false);
  readonly execucao = input(0);

  protected readonly area = computed(() => `0 0 ${this.cena().largura} ${this.cena().altura}`);
  protected readonly linhasPergunta = computed(() => this.quebraEmDuas(this.pergunta()));
  protected readonly corModelo = computed(
    (): CorBloco => CORES_DO_MODELO[this.resposta().situacao],
  );
  protected readonly caminhos = computed(() => this.tracaCaminhos(this.cena()));
  protected readonly plataforma = computed(() => this.desenhaPlataforma(this.cena().pessoas));

  private desenhaPlataforma(centro: Ponto | null) {
    if (!centro) {
      return null;
    }
    const cantos = [
      desloca(centro, -92, 0),
      desloca(centro, 0, -46),
      desloca(centro, 92, 0),
      desloca(centro, 0, 46),
    ];
    return {
      laje: desenhaLaje(cantos, 9, 12),
      legenda: desloca(centro, 0, 76),
      pessoas: this.posicionaPessoas(centro),
    };
  }

  private posicionaPessoas(centro: Ponto) {
    return [
      { cor: '#c5b5e0', posicao: desloca(centro, 0, -28) },
      { cor: '#a9c8e6', posicao: desloca(centro, -38, -9) },
      { cor: '#f2b184', posicao: desloca(centro, 38, -9) },
      { cor: '#a9d295', posicao: desloca(centro, 0, 10) },
    ].map((pessoa) => ({
      cor: pessoa.cor,
      transformacao: `translate(${pessoa.posicao.horizontal} ${pessoa.posicao.vertical})`,
    }));
  }

  private tracaCaminhos(cena: Cena) {
    const caminhos: { nome: string; pontos: Ponto[] }[] = [
      { nome: 'pergunta', pontos: cena.caminhoPergunta },
      { nome: 'pergunta', pontos: cena.caminhoBusca },
      { nome: 'pedaco', pontos: cena.caminhoPedacos },
      ...(cena.caminhosExtras ?? []),
    ];
    if (cena.caminhoResposta) {
      caminhos.push({ nome: 'resposta', pontos: cena.caminhoResposta });
    }
    return caminhos.map((caminho) => {
      const traco = tracaLinhaArredondada(caminho.pontos, 10);
      return { nome: caminho.nome, traco, trajeto: `path('${traco}')` };
    });
  }

  private quebraEmDuas(texto: string): string[] {
    const palavras = texto.split(' ');
    let primeira = '';
    while (primeira.length < texto.length / 2) {
      primeira = `${primeira} ${palavras.shift()}`.trim();
    }
    return [primeira, palavras.join(' ')];
  }
}
