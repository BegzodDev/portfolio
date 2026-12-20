import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { ScrollRevealDirective } from '../../../shared/directives/animations-pipe';

interface Skill {
  name: string;
  /** true = currently learning, not professional experience */
  learning?: boolean;
}

interface SkillGroup {
  /** i18n key of the category title */
  title: string;
  /** whole category is in the "learning" state */
  learning?: boolean;
  items: Skill[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, TranslocoModule, ScrollRevealDirective],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent {
  groups: SkillGroup[] = [
    {
      title: 'skills.groups.frontend',
      items: [
        { name: 'Angular' },
        { name: 'TypeScript' },
        { name: 'JavaScript' },
        { name: 'HTML' },
        { name: 'SCSS' },
        { name: 'PrimeNG' },
      ],
    },
    {
      title: 'skills.groups.backend',
      items: [
        { name: 'C#' },
        { name: '.NET' },
        { name: 'ASP.NET Core' },
        { name: 'REST API' },
        { name: 'Entity Framework Core' },
      ],
    },
    {
      title: 'skills.groups.database',
      items: [{ name: 'PostgreSQL' }, { name: 'MySQL' }, { name: 'SQL Server' }],
    },
    {
      title: 'skills.groups.architecture',
      items: [
        { name: 'Clean Architecture' },
        { name: 'Microservices Architecture' },
        { name: 'RESTful API Design' },
        // Listed as a learning interest in the Cloud & System Architecture section
        { name: 'Distributed Systems', learning: true },
      ],
    },
    {
      title: 'skills.groups.tools',
      items: [
        { name: 'Git' },
        { name: 'GitHub' },
        { name: 'Docker' },
        { name: 'RabbitMQ' },
      ],
    },
    {
      title: 'skills.groups.cloud',
      learning: true,
      items: [
        { name: 'Cloud Computing', learning: true },
        { name: 'Cloud Architecture', learning: true },
        { name: 'Infrastructure as Code', learning: true },
        { name: 'Terraform', learning: true },
      ],
    },
  ];
}
