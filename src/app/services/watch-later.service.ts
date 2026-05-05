import { Injectable, signal, effect } from '@angular/core';
import { Show } from '../models/show.model';

@Injectable({
  providedIn: 'root'
})
export class WatchLaterService {
  private readonly STORAGE_KEY = 'cinecat_watch_later';
  
  // Signal to store the list of shows
  private watchLaterSignal = signal<Show[]>(this.loadFromStorage());

  constructor() {
    // Automatically save to storage whenever the signal changes
    effect(() => {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.watchLaterSignal()));
    });
  }

  get watchLater() {
    return this.watchLaterSignal.asReadonly();
  }

  addShow(show: Show) {
    if (!this.isInList(show.id)) {
      this.watchLaterSignal.update(list => [...list, show]);
    }
  }

  removeShow(showId: number) {
    this.watchLaterSignal.update(list => list.filter(s => s.id !== showId));
  }

  isInList(showId: number): boolean {
    return this.watchLaterSignal().some(s => s.id === showId);
  }

  private loadFromStorage(): Show[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }
}
