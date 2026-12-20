import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { ScrollRevealDirective } from '../../../shared/directives/animations-pipe';

interface EducationEntry {
  id: string; // i18n: education.items.<id>.{name,field,period}
}

type CertStatus = 'obtained' | 'score' | 'pending';

interface Certification {
  id: string; // i18n: education.certs.<id>.sub (+ .value when hasValue)
  name: string;
  status: CertStatus;
  hasValue?: boolean;
  /**
   * Optional link to a certificate image or PDF. To add one later, put the
   * file in `public/certificates/` and set e.g. '/certificates/jlpt-n4.pdf'.
   * The "View certificate" link only renders when this is set.
   */
  certUrl?: string;
}

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule, TranslocoModule, ScrollRevealDirective],
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss',
})
export class EducationComponent {
  education: EducationEntry[] = [{ id: 'tstu' }, { id: 'iris' }];

  certs: Certification[] = [
    { id: 'jlptN4', name: 'JLPT N4', status: 'obtained' },
    { id: 'jtest', name: 'J.TEST D級', status: 'score', hasValue: true },
    { id: 'nat', name: 'NAT-TEST Q2', status: 'score', hasValue: true },
    { id: 'jlptN2', name: 'JLPT N2', status: 'pending' },
  ];

  languages: LanguageSkill[] = [
    { id: 'uz', flag: 'uz' },
    { id: 'ru', flag: 'ru' },
    { id: 'en', flag: 'us' },
    { id: 'jp', flag: 'jp', learning: true },
  ];
}
interface LanguageSkill {
  id: string; // i18n: education.languages.<id>.{name,level}
  flag: string; // assets/flags/<flag>.svg
  learning?: boolean;
}
