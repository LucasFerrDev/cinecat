import { Component, OnInit, signal, inject, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Show } from '../../models/show.model';
import { MovieCardComponent } from '../../components/movie-card/movie-card';
import { LoadingSkeletonComponent } from '../../components/loading-skeleton/loading-skeleton';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, MovieCardComponent, LoadingSkeletonComponent],
  template: `
    <div class="container search-page">
      <header class="search-header">
        <h1>Results for "<span>{{ query() }}</span>"</h1>
        <p *ngIf="!isLoading()">{{ shows().length }} results found</p>
      </header>

      <div class="grid" *ngIf="!isLoading(); else loading">
        <app-movie-card *ngFor="let show of shows()" [show]="show"></app-movie-card>
      </div>

      <div class="no-results" *ngIf="!isLoading() && shows().length === 0">
        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="icon"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>
        <h2>No results found</h2>
        <p>Try searching for something else, like "Batman" or "Breaking Bad".</p>
      </div>

      <ng-template #loading>
        <app-loading-skeleton></app-loading-skeleton>
      </ng-template>
    </div>
  `,
  styles: [`
    .search-page {
      padding: 3rem 2rem;
      min-height: 80vh;
    }
    .search-header {
      margin-bottom: 2rem;
    }
    .search-header h1 {
      font-size: 2rem;
      font-weight: 700;
    }
    .search-header span {
      color: var(--primary);
    }
    .search-header p {
      color: var(--text-muted);
      margin-top: 0.5rem;
    }
    .no-results {
      text-align: center;
      padding: 5rem 0;
      color: var(--text-muted);
    }
    .no-results .icon {
      margin-bottom: 1.5rem;
      opacity: 0.5;
    }
    .no-results h2 {
      color: white;
      margin-bottom: 0.5rem;
    }
  `]
})
export class SearchComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private apiService = inject(ApiService);

  query = signal('');
  shows = signal<Show[]>([]);
  isLoading = signal(false);

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const q = params['q'];
      if (q) {
        this.query.set(q);
        this.performSearch(q);
      }
    });
  }

  performSearch(q: string) {
    this.isLoading.set(true);
    this.apiService.searchShows(q).subscribe({
      next: (results) => {
        this.shows.set(results);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }
}
