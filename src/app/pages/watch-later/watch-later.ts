import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { WatchLaterService } from '../../services/watch-later.service';
import { MovieCardComponent } from '../../components/movie-card/movie-card';

@Component({
  selector: 'app-watch-later',
  standalone: true,
  imports: [CommonModule, MovieCardComponent, RouterLink],
  template: `
    <div class="container watch-later-page">
      <header class="page-header">
        <h1>Watch Later</h1>
        <p>{{ shows().length }} saved for later</p>
      </header>

      <div class="grid" *ngIf="shows().length > 0; else empty">
        <app-movie-card *ngFor="let show of shows()" [show]="show"></app-movie-card>
      </div>

      <ng-template #empty>
        <div class="empty-state">
          <div class="icon">🔖</div>
          <h2>Your list is empty</h2>
          <p>Add shows you want to watch later by clicking the plus icon on any movie card.</p>
          <a routerLink="/" class="browse-btn">Browse Movies</a>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .watch-later-page {
      padding: 3rem 2rem;
      min-height: 80vh;
    }
    .page-header {
      margin-bottom: 2rem;
    }
    .page-header h1 {
      font-size: 2.5rem;
      font-weight: 700;
    }
    .page-header p {
      color: var(--text-muted);
    }
    .empty-state {
      text-align: center;
      padding: 5rem 0;
      color: var(--text-muted);
    }
    .empty-state .icon {
      font-size: 4rem;
      margin-bottom: 1.5rem;
    }
    .empty-state h2 {
      color: white;
      margin-bottom: 1rem;
    }
    .browse-btn {
      display: inline-block;
      margin-top: 2rem;
      padding: 0.8rem 2rem;
      background: var(--primary);
      color: white;
      border-radius: 8px;
      font-weight: 700;
      transition: var(--transition);
    }
    .browse-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(229, 9, 20, 0.4);
    }
  `]
})
export class WatchLaterComponent {
  private watchLaterService = inject(WatchLaterService);
  
  shows = this.watchLaterService.watchLater;
}
