import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  languages: string[];
  created_at: string;
  updated_at: string;
  image: string;
}

export interface GitHubResponse {
  success: boolean;
  data: GitHubRepo[];
  count: number;
}

@Injectable({
  providedIn: 'root'
})
export class GithubService {
  private apiUrl = 'http://localhost:8001/api';

  constructor(private http: HttpClient) {}

  getRepositories(limit: number = 10): Observable<GitHubResponse> {
    return this.http.get<GitHubResponse>(`${this.apiUrl}/github/repos?limit=${limit}`);
  }
}
