import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { ScrollRevealDirective } from '../../../shared/directives/animations-pipe';

@Component({
  selector: 'app-learning',
  standalone: true,
  imports: [CommonModule, TranslocoModule, ScrollRevealDirective],
  templateUrl: './learning.component.html',
  styleUrl: './learning.component.scss',
})
export class LearningComponent {
  /** Learning interests only; this is not professional experience. */
  items = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `learning.items.i${n}`);
}
