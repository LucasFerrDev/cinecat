import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Show } from '../../models/show.model';
import { WatchLaterService } from '../../services/watch-later.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="card" [routerLink]="['/show', show.id]">
      <div class="poster-container">
        <img 
          [src]="show.image?.medium || 'https://via.placeholder.com/210x295?text=No+Poster'" 
          [alt]="show.name" 
          class="poster"
          loading="lazy"
        >
        <div class="overlay">
          <button 
            class="action-btn" 
            [class.active]="isInWatchLater()"
            (click)="toggleWatchLater($event)"
            [title]="isInWatchLater() ? 'Remove from Watch Later' : 'Add to Watch Later'"
          >
            <svg *ngIf="!isInWatchLater()" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-7-7v14"/></svg>
            <svg *ngIf="isInWatchLater()" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
          </button>
        </div>
        <div class="rating" *ngIf="show.rating?.average">
          <span>★</span> {{ show.rating.average }}
        </div>
      </div>
      <div class="info">
        <h3 class="title">{{ show.name }}</h3>
        <p class="meta">{{ show.premiered ? show.premiered.split('-')[0] : 'N/A' }} • {{ (show.genres && show.genres.length > 0) ? show.genres[0] : 'Series' }}</p>
      </div>
    </div>
  `,
  styles: [`
    .card {
      background: var(--bg-card);
      border-radius: 12px;
      overflow: hidden;
      transition: var(--transition);
      cursor: pointer;
      position: relative;
    }
    .card:hover {
      transform: translateY(-8px) scale(1.02);
      box-shadow: 0 10px 20px rgba(0,0,0,0.5);
    }
    .poster-container {
      position: relative;
      aspect-ratio: 2/3;
      overflow: hidden;
    }
    .poster {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: var(--transition);
    }
    .card:hover .poster {
      filter: brightness(0.7);
    }
    .overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: var(--transition);
    }
    .card:hover .overlay {
      opacity: 1;
    }
    .action-btn {
      width: 45px;
      height: 45px;
      border-radius: 50%;
      background: rgba(255,255,255,0.2);
      backdrop-filter: blur(5px);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: var(--transition);
      border: 1px solid rgba(255,255,255,0.3);
    }
    .action-btn:hover {
      background: var(--primary);
      transform: scale(1.1);
    }
    .action-btn.active {
      background: var(--primary);
      color: white;
    }
    .rating {
      position: absolute;
      top: 10px;
      right: 10px;
      background: rgba(0,0,0,0.7);
      backdrop-filter: blur(5px);
      padding: 4px 8px;
      border-radius: 6px;
      font-size: 0.8rem;
      font-weight: 700;
      color: #ffcc00;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .info {
      padding: 1rem;
    }
    .title {
      font-size: 1rem;
      font-weight: 600;
      margin-bottom: 0.3rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .meta {
      font-size: 0.85rem;
      color: var(--text-muted);
    }
  `]
})
export class MovieCardComponent {
  @Input({ required: true }) show!: Show;
  
  private watchLaterService = inject(WatchLaterService);

  isInWatchLater(): boolean {
    return this.watchLaterService.isInList(this.show.id);
  }

  toggleWatchLater(event: Event) {
    event.stopPropagation();
    if (this.isInWatchLater()) {
      this.watchLaterService.removeShow(this.show.id);
    } else {
      this.watchLaterService.addShow(this.show);
    }
  }
}
