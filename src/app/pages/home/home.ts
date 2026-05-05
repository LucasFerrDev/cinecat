import { Component, OnInit, signal, inject, AfterViewInit, ViewChild, ElementRef, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Show } from '../../models/show.model';
import { MovieCardComponent } from '../../components/movie-card/movie-card';
import { LoadingSkeletonComponent } from '../../components/loading-skeleton/loading-skeleton';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MovieCardComponent, LoadingSkeletonComponent],
  template: `
    <main class="home-page">
      <section class="hero">
        <div class="container hero-content">
          <h1 class="hero-title">Discover Your Next Favorite Show</h1>
          <p class="hero-subtitle">Unlimited movies, TV shows, and more. Explore the best content from TVMaze.</p>
        </div>
      </section>

      <div class="container">
        <div class="filters-bar">
          <div class="filter-group">
            <label>Genre</label>
            <select (change)="onGenreChange($event)">
              <option value="">All Genres</option>
              <option *ngFor="let genre of allGenres" [value]="genre">{{ genre }}</option>
            </select>
          </div>
          <div class="filter-group">
            <label>Year</label>
            <select (change)="onYearChange($event)">
              <option value="">All Years</option>
              <option *ngFor="let year of years" [value]="year">{{ year }}</option>
            </select>
          </div>
          <div class="filter-group">
            <label>Sort By</label>
            <select (change)="onSortChange($event)">
              <option value="popularity">Popularity</option>
              <option value="rating">Rating</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>

        <div class="grid" *ngIf="filteredShows().length > 0; else loading">
          <app-movie-card *ngFor="let show of filteredShows()" [show]="show"></app-movie-card>
        </div>

        <ng-template #loading>
          <app-loading-skeleton></app-loading-skeleton>
        </ng-template>

        <div #sentinel class="sentinel">
          <div class="loader" *ngIf="isLoading()"></div>
        </div>
      </div>
    </main>
  `,
  styles: [`
    .home-page {
      padding-bottom: 4rem;
    }
    .hero {
      padding: 6rem 0 4rem;
      background: linear-gradient(to bottom, rgba(229, 9, 20, 0.2), transparent);
      text-align: center;
    }
    .hero-title {
      font-size: 3.5rem;
      font-weight: 800;
      margin-bottom: 1rem;
      background: linear-gradient(to right, #fff, #888);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .hero-subtitle {
      font-size: 1.2rem;
      color: var(--text-muted);
      max-width: 600px;
      margin: 0 auto;
    }
    .filters-bar {
      display: flex;
      gap: 2rem;
      background: var(--bg-card);
      padding: 1.5rem 2rem;
      border-radius: 12px;
      margin-top: -2rem;
      margin-bottom: 2rem;
      position: relative;
      z-index: 10;
      border: 1px solid rgba(255,255,255,0.05);
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    }
    .filter-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      flex: 1;
    }
    .filter-group label {
      font-size: 0.75rem;
      font-weight: 700;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .filter-group select {
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1);
      color: white;
      padding: 0.6rem;
      border-radius: 6px;
      outline: none;
      cursor: pointer;
      font-family: inherit;
    }
    .filter-group select:focus {
      border-color: var(--primary);
    }
    .sentinel {
      height: 100px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 2rem;
    }
    .loader {
      width: 30px;
      height: 30px;
      border: 3px solid rgba(255,255,255,0.1);
      border-top-color: var(--primary);
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    @media (max-width: 768px) {
      .hero-title {
        font-size: 2.2rem;
      }
      .hero-subtitle {
        font-size: 1rem;
      }
    }
  `]
})
export class HomeComponent implements OnInit, AfterViewInit {
  private apiService = inject(ApiService);
  
  shows = signal<Show[]>([]);
  currentPage = signal(0);
  isLoading = signal(false);
  hasMore = signal(true);

  // Filter signals
  selectedGenre = signal('');
  selectedYear = signal('');
  sortBy = signal('popularity');

  allGenres = ['Action', 'Comedy', 'Drama', 'Horror', 'Sci-Fi', 'Thriller', 'Romance', 'Adventure', 'Fantasy', 'Crime'];
  years = Array.from({length: 30}, (_, i) => (new Date().getFullYear() - i).toString());

  @ViewChild('sentinel') sentinel!: ElementRef;

  filteredShows = signal<Show[]>([]);

  constructor() {
    // Re-calculate filtered shows whenever source data or filters change
    effect(() => {
      let result = [...this.shows()];
      
      const genre = this.selectedGenre();
      if (genre) {
        result = result.filter(s => s.genres?.includes(genre));
      }
      
      const year = this.selectedYear();
      if (year) {
        result = result.filter(s => s.premiered?.startsWith(year));
      }

      const sort = this.sortBy();
      if (sort === 'rating') {
        result.sort((a, b) => (b.rating?.average || 0) - (a.rating?.average || 0));
      } else if (sort === 'name') {
        result.sort((a, b) => a.name.localeCompare(b.name));
      } else {
        // Default: popularity (weight)
        result.sort((a, b) => b.weight - a.weight);
      }

      this.filteredShows.set(result);
    }, { allowSignalWrites: true });
  }

  ngOnInit() {
    this.loadShows();
  }

  onGenreChange(event: any) {
    this.selectedGenre.set(event.target.value);
  }

  onYearChange(event: any) {
    this.selectedYear.set(event.target.value);
  }

  onSortChange(event: any) {
    this.sortBy.set(event.target.value);
  }

  ngAfterViewInit() {
    this.setupInfiniteScroll();
  }

  loadShows() {
    if (this.isLoading() || !this.hasMore()) return;

    this.isLoading.set(true);
    this.apiService.getShows(this.currentPage()).subscribe({
      next: (data) => {
        if (data.length === 0) {
          this.hasMore.set(false);
        } else {
          this.shows.update(prev => [...prev, ...data]);
          this.currentPage.update(p => p + 1);
        }
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
        this.hasMore.set(false);
      }
    });
  }

  private setupInfiniteScroll() {
    const options = {
      root: null,
      rootMargin: '200px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !this.isLoading()) {
        this.loadShows();
      }
    }, options);

    observer.observe(this.sentinel.nativeElement);
  }
}
