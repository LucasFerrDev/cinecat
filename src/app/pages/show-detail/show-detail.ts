import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Show } from '../../models/show.model';
import { WatchLaterService } from '../../services/watch-later.service';

@Component({
  selector: 'app-show-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="show-detail-page" *ngIf="show(); else loading">
      <div class="backdrop" [style.backgroundImage]="'url(' + (show()?.image?.original || '') + ')'">
        <div class="backdrop-overlay"></div>
      </div>

      <div class="container content">
        <div class="main-info">
          <div class="poster-sidebar">
            <img [src]="show()?.image?.medium" [alt]="show()?.name" class="main-poster">
            <button 
              class="watch-later-btn" 
              [class.active]="isInWatchLater()"
              (click)="toggleWatchLater()"
            >
              {{ isInWatchLater() ? 'Remove from Watch Later' : 'Add to Watch Later' }}
            </button>
          </div>

          <div class="details">
            <nav class="breadcrumb">
              <a routerLink="/">Home</a> / <span>{{ show()?.name }}</span>
            </nav>

            <h1 class="title">{{ show()?.name }}</h1>
            
            <div class="meta-row">
              <span class="rating">★ {{ show()?.rating?.average || 'N/A' }}</span>
              <span class="year">{{ show()?.premiered ? show()!.premiered.split('-')[0] : 'N/A' }}</span>
              <span class="status">{{ show()?.status }}</span>
              <span class="runtime" *ngIf="show()?.averageRuntime">{{ show()?.averageRuntime }} min</span>
            </div>

            <div class="genres">
              <span class="genre-tag" *ngFor="let genre of show()?.genres">{{ genre }}</span>
            </div>

            <div class="summary" [innerHTML]="show()?.summary"></div>

            <div class="extra-info">
              <div class="info-item">
                <label>Language</label>
                <span>{{ show()?.language }}</span>
              </div>
              <div class="info-item" *ngIf="show()?.network">
                <label>Network</label>
                <span>{{ show()?.network?.name }} ({{ show()?.network?.country?.name }})</span>
              </div>
              <div class="info-item" *ngIf="show()?.schedule">
                <label>Schedule</label>
                <span>{{ show()?.schedule?.days?.join(', ') }} at {{ show()?.schedule?.time }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <ng-template #loading>
      <div class="loading-state">
        <div class="loader"></div>
      </div>
    </ng-template>
  `,
  styles: [`
    .show-detail-page {
      position: relative;
      min-height: 100vh;
      padding-bottom: 5rem;
    }
    .backdrop {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 70vh;
      background-size: cover;
      background-position: center top;
      z-index: -1;
    }
    .backdrop-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to bottom, rgba(15, 15, 15, 0.4) 0%, rgba(15, 15, 15, 1) 100%);
    }
    .content {
      padding-top: 25vh;
      position: relative;
      z-index: 1;
    }
    .main-info {
      display: flex;
      gap: 3rem;
    }
    .poster-sidebar {
      width: 300px;
      flex-shrink: 0;
    }
    .main-poster {
      width: 100%;
      border-radius: 12px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.8);
      margin-bottom: 1.5rem;
    }
    .watch-later-btn {
      width: 100%;
      padding: 1rem;
      border-radius: 8px;
      font-weight: 700;
      background: var(--primary);
      color: white;
      transition: var(--transition);
      border: 1px solid transparent;
    }
    .watch-later-btn:hover {
      background: #b20710;
      transform: translateY(-2px);
    }
    .watch-later-btn.active {
      background: rgba(255, 255, 255, 0.1);
      border-color: rgba(255, 255, 255, 0.2);
    }
    .details {
      flex: 1;
    }
    .breadcrumb {
      font-size: 0.9rem;
      color: var(--text-muted);
      margin-bottom: 1.5rem;
    }
    .breadcrumb span {
      color: white;
    }
    .title {
      font-size: 3.5rem;
      font-weight: 800;
      line-height: 1.1;
      margin-bottom: 1rem;
    }
    .meta-row {
      display: flex;
      gap: 1.5rem;
      align-items: center;
      margin-bottom: 1.5rem;
      font-weight: 600;
      color: var(--text-muted);
    }
    .rating {
      color: #ffcc00;
      font-size: 1.2rem;
    }
    .genres {
      display: flex;
      gap: 0.8rem;
      margin-bottom: 2rem;
    }
    .genre-tag {
      padding: 0.4rem 1rem;
      background: rgba(255,255,255,0.1);
      border-radius: 50px;
      font-size: 0.85rem;
      font-weight: 600;
    }
    .summary {
      font-size: 1.1rem;
      color: var(--text-muted);
      line-height: 1.8;
      margin-bottom: 3rem;
      max-width: 800px;
    }
    .extra-info {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 2rem;
      padding-top: 2rem;
      border-top: 1px solid rgba(255,255,255,0.1);
    }
    .info-item label {
      display: block;
      color: var(--text-muted);
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 0.4rem;
    }
    .info-item span {
      font-weight: 600;
    }
    .loading-state {
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .loader {
      width: 50px;
      height: 50px;
      border: 4px solid rgba(255,255,255,0.1);
      border-top-color: var(--primary);
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    @media (max-width: 992px) {
      .main-info {
        flex-direction: column;
      }
      .poster-sidebar {
        width: 250px;
        margin: 0 auto;
      }
      .title {
        font-size: 2.5rem;
        text-align: center;
      }
      .meta-row, .genres {
        justify-content: center;
      }
      .summary {
        text-align: center;
      }
    }
  `]
})
export class ShowDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private apiService = inject(ApiService);
  private watchLaterService = inject(WatchLaterService);

  show = signal<Show | null>(null);

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.apiService.getShowById(id).subscribe(data => {
        this.show.set(data);
      });
    }
  }

  isInWatchLater(): boolean {
    const currentShow = this.show();
    return currentShow ? this.watchLaterService.isInList(currentShow.id) : false;
  }

  toggleWatchLater() {
    const currentShow = this.show();
    if (!currentShow) return;

    if (this.isInWatchLater()) {
      this.watchLaterService.removeShow(currentShow.id);
    } else {
      this.watchLaterService.addShow(currentShow);
    }
  }
}
