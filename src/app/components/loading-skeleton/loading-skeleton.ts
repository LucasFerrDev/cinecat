import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-skeleton',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="grid">
      <div class="skeleton-card" *ngFor="let i of [1,2,3,4,5,6,7,8,9,10]">
        <div class="skeleton-poster"></div>
        <div class="skeleton-info">
          <div class="skeleton-title"></div>
          <div class="skeleton-meta"></div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .skeleton-card {
      background: var(--bg-card);
      border-radius: 12px;
      overflow: hidden;
    }
    .skeleton-poster {
      aspect-ratio: 2/3;
      background: linear-gradient(90deg, #1a1a1a 25%, #252525 50%, #1a1a1a 75%);
      background-size: 200% 100%;
      animation: loading 1.5s infinite;
    }
    .skeleton-info {
      padding: 1rem;
    }
    .skeleton-title {
      height: 1.2rem;
      width: 80%;
      background: #252525;
      margin-bottom: 0.5rem;
      border-radius: 4px;
    }
    .skeleton-meta {
      height: 0.9rem;
      width: 50%;
      background: #252525;
      border-radius: 4px;
    }
    @keyframes loading {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }
  `]
})
export class LoadingSkeletonComponent {}
