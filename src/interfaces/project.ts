export interface Project {
  /** i18n key prefix, e.g. 'projects.items.uds' */
  id: string;
  /** Number of translated lines under each i18n group (f1..fN, r1..rN, i1..iN) */
  features: number;
  responsibilities: number;
  implementation: number;
  /** Product / technology names are not translated */
  technologies: string[];
  /**
   * Public repository URL. Leave undefined for private / client projects:
   * the GitHub button is only rendered when a real URL is provided.
   */
  repoUrl?: string;
}
