import { Component, OnInit, isDevMode } from '@angular/core';
import {
  GitHubRepo,
  GitHubResponse,
  GithubService
} from '../../services/github.service';

@Component({
  selector: 'app-projects',
  templateUrl: 'projects.html',
  styles: [``]
})
export class ProjectsComponent implements OnInit {
  projects: GitHubRepo[] = [];
  loading = true;
  error: string | null = null;
  private readonly debugEnabled = isDevMode();

  constructor(private githubService: GithubService) {}

  ngOnInit() {
    this.loadProjects();
  }

  loadProjects() {
    this.loading = true;
    this.error = null;

    this.githubService.getRepositories(10).subscribe({
      next: (rawResponse) => {
        const response = this.normalizeRepositoriesResponse(rawResponse);

        this.logRepositoriesResponse(rawResponse, response);

        if (response?.success) {
          this.projects = response.data;
        } else {
          this.error = 'La respuesta del backend no tiene el formato esperado. Revisa la consola.';
        }

        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al conectar con GitHub. Por favor, intenta mas tarde.';
        this.loading = false;
        this.logRepositoriesError(err);
      }
    });
  }

  private normalizeRepositoriesResponse(rawResponse: unknown): GitHubResponse | null {
    if (this.isGitHubResponse(rawResponse)) {
      return rawResponse;
    }

    if (
      Array.isArray(rawResponse) &&
      rawResponse.every((project) => this.isGitHubRepo(project))
    ) {
      return {
        success: true,
        data: rawResponse,
        count: rawResponse.length
      };
    }

    return null;
  }

  private isGitHubResponse(value: unknown): value is GitHubResponse {
    if (!value || typeof value !== 'object') {
      return false;
    }

    const candidate = value as Partial<GitHubResponse>;

    return (
      typeof candidate.success === 'boolean' &&
      typeof candidate.count === 'number' &&
      Array.isArray(candidate.data) &&
      candidate.data.every((project) => this.isGitHubRepo(project))
    );
  }

  private isGitHubRepo(value: unknown): value is GitHubRepo {
    if (!value || typeof value !== 'object') {
      return false;
    }

    const repo = value as Partial<GitHubRepo>;

    return (
      typeof repo.id === 'number' &&
      typeof repo.name === 'string' &&
      typeof repo.html_url === 'string' &&
      (repo.description === null || typeof repo.description === 'string') &&
      Array.isArray(repo.languages) &&
      typeof repo.created_at === 'string' &&
      typeof repo.updated_at === 'string' &&
      typeof repo.image === 'string'
    );
  }

  private logRepositoriesResponse(
    rawResponse: unknown,
    normalizedResponse: GitHubResponse | null
  ) {
    if (!this.debugEnabled) {
      return;
    }

    console.groupCollapsed('[ProjectsComponent] GitHub repositories response');
    console.debug('Raw response:', rawResponse);

    if (!normalizedResponse) {
      console.warn(
        'Unexpected response shape. Expected { success, data, count } or GitHubRepo[].'
      );
      console.groupEnd();
      return;
    }

    console.debug('Normalized response:', normalizedResponse);
    console.table(
      normalizedResponse.data.map((project) => ({
        id: project.id,
        name: project.name,
        languages: project.languages.join(', '),
        languageCount: project.languages.length,
        updatedAt: project.updated_at
      }))
    );
    console.groupEnd();
  }

  private logRepositoriesError(err: unknown) {
    if (!this.debugEnabled) {
      return;
    }

    console.error('[ProjectsComponent] Error loading repositories:', err);
  }
}
