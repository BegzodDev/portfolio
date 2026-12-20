import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../../../interfaces/project';
import { TranslocoModule } from '@jsverse/transloco';
import { ScrollRevealDirective } from '../../../shared/directives/animations-pipe';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, TranslocoModule, ScrollRevealDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  /**
   * All four projects are private / client projects, so none has a repoUrl.
   * When a public repository exists, add `repoUrl: 'https://github.com/...'`
   * and the GitHub button appears automatically.
   */
  projects: Project[] = [
    {
      id: 'projects.items.uds',
      features: 3,
      responsibilities: 2,
      implementation: 3,
      technologies: ['Angular', '.NET 8', 'ASP.NET Core', 'PostgreSQL', 'SignalR'],
    },
    {
      id: 'projects.items.medData',
      features: 3,
      responsibilities: 2,
      implementation: 3,
      technologies: ['Angular', 'ASP.NET Core', 'EF Core', 'PostgreSQL'],
    },
    {
      id: 'projects.items.dmsTeeth',
      features: 3,
      responsibilities: 1,
      implementation: 3,
      technologies: ['Angular', '.NET', 'MySQL', 'JWT'],
    },
    {
      id: 'projects.items.mokas',
      features: 3,
      responsibilities: 1,
      implementation: 1,
      technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    },
  ];

  /** ['id.f1', 'id.f2', ...] for the i18n groups f / r / i */
  keys(p: Project, group: 'f' | 'r' | 'i'): string[] {
    const count =
      group === 'f'
        ? p.features
        : group === 'r'
          ? p.responsibilities
          : p.implementation;
    return Array.from({ length: count }, (_, n) => `${p.id}.${group}${n + 1}`);
  }
}
