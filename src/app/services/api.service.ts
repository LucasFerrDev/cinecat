import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Show, SearchResult } from '../models/show.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);
  private baseUrl = 'https://api.tvmaze.com';

  getShows(page: number = 0): Observable<Show[]> {
    return this.http.get<Show[]>(`${this.baseUrl}/shows?page=${page}`);
  }

  searchShows(query: string): Observable<Show[]> {
    return this.http.get<SearchResult[]>(`${this.baseUrl}/search/shows?q=${query}`).pipe(
      map(results => results.map(r => r.show))
    );
  }

  getShowById(id: number): Observable<Show> {
    return this.http.get<Show>(`${this.baseUrl}/shows/${id}`);
  }
}
