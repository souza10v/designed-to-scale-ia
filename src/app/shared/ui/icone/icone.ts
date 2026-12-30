import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export const DESENHOS = {
  menu: 'M4 7h16M4 12h16M4 17h16',
  fechar: 'M6 6l12 12M18 6L6 18',
  sol: 'M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.400 1.400M17.600 17.600L19 19M5 19l1.400-1.400M17.600 6.400L19 5',
  lua: 'M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z',
  avancar: 'M5 12h14M13 6l6 6l-6 6',
  voltar: 'M19 12H5M11 6l-6 6l6 6',
  repetir: 'M4 12a8 8 0 1 0 2.500-5.800M4 4v5h5',
  pausar: 'M7 5h3v14H7zM14 5h3v14h-3z',
  continuar: 'M7 5l12 7l-12 7z',
  certo: 'M5 12.500l4.500 4.500L19 7.500',
  copiar: 'M9 9h11v11H9zM5 15H4V4h11v1',
  livro: 'M12 6c-2-1.500-5-2-9-2v14c4 0 7 .5 9 2c2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14',
  alvo: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8',
  cursos: 'M12 3l9 5l-9 5l-9-5zM3 12.500l9 5l9-5M3 17l9 5l9-5',
  resumo: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  lupa: 'M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14M16 16l5 5',
  relogio: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M12 7v5l3 2',
  nivel: 'M5 20v-4M10 20v-8M15 20V8M20 20V4',
  etapas: 'M9 6h12M9 12h12M9 18h12M4 5v3M4 11v3M4 17v3',
  arquivo: 'M6 3h8l4 4v14H6zM14 3v4h4',
  seta: 'M9 6l6 6l-6 6',
  ideia:
    'M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM19 16v4M17 18h4',
  alerta: 'M12 4l9 16H3zM12 10v4M12 17v.5',
  desfazer: 'M9 7L4 12l5 5M4 12h10a6 6 0 0 1 6 6',
  modelo: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
  corte: 'M4 5h16M4 19h16M4 12h3M10 12h4M17 12h3',
  conferir: 'M5 4h10l4 4v12H5zM15 4v4h4M8 14l2.500 2.500L15 12',
  reler:
    'M3 12s3.500-6 9-6s9 6 9 6s-3.500 6-9 6s-9-6-9-6zM12 9.500a2.500 2.500 0 1 0 0 5a2.500 2.500 0 0 0 0-5',
  fusao: 'M5 4v3c0 4 7 4 7 8v5M19 4v3c0 4-7 4-7 8M9 17l3 3l3-3',
  vetor: 'M5 19V5M5 19h14M5 19L17 7M12 7h5v5',
  texto: 'M5 6h14M5 11h14M5 16h9',
  util: 'M4 18a8 8 0 1 1 16 0M12 18l4-6',
  fatos: 'M4 6l2 2l3-4M4 16l2 2l3-4M13 7h8M13 17h8',
  incidente: 'M7 18v-5a5 5 0 0 1 10 0v5M4 21h16v-3H4zM12 3v2M4 7l1.500 1.500M20 7l-1.500 1.500',
} as const;

export type NomeIcone = keyof typeof DESENHOS;

@Component({
  selector: 'app-icone',
  imports: [],
  templateUrl: './icone.html',
  styleUrl: './icone.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Icone {
  readonly nome = input.required<NomeIcone>();

  protected readonly desenho = computed(() => DESENHOS[this.nome()]);
}
