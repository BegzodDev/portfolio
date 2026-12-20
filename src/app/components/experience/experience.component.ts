import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { ScrollRevealDirective } from '../../../shared/directives/animations-pipe';

interface Commit {
  hash: string;
  msg: string;
  meta: string;
  bullets: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, TranslocoModule, ScrollRevealDirective],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
})
export class ExperienceComponent {
  /** Projects are described once, in the Projects section, not repeated here. */
  commits: Commit[] = [
    {
      hash: '#a1f9c2e',
      msg: 'experience.items.bepro.msg',
      meta: 'experience.items.bepro.meta',
      bullets: [1, 2, 3, 4, 5, 6, 7].map((n) => `experience.items.bepro.b${n}`),
    },
  ];
}
