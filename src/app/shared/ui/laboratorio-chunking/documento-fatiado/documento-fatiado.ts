import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { SecaoFatiada } from '../../../../core/models';

@Component({
  selector: 'app-documento-fatiado',
  imports: [NgTemplateOutlet],
  templateUrl: './documento-fatiado.html',
  styleUrl: './documento-fatiado.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocumentoFatiado {
  readonly nome = input.required<string>();
  readonly secoes = input.required<readonly SecaoFatiada[]>();
}
