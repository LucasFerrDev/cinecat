import { Component, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, FormsModule],
  template: `
    <header class="header">
      <div class="container header-content">
        <a routerLink="/" class="logo">
          <span class="logo-text">Cine<span>Cat</span></span>
        </a>
        
        <nav class="nav">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a>
          <a routerLink="/watch-later" routerLinkActive="active">Watch Later</a>
        </nav>

        <form class="search-box" (submit)="onSearch($event)">
          <input 
            type="text" 
            [(ngModel)]="searchQuery" 
            name="query"
            placeholder="Search movies or series..."
            class="search-input"
          >
          <button type="submit" class="search-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </button>
        </form>
      </div>
    </header>
  `,
  styles: [`
    .header {
      position: sticky;
      top: 0;
      z-index: 1000;
      background: rgba(15, 15, 15, 0.9);
      backdrop-filter: blur(10px);
      padding: 1rem 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    .header-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 2rem;
    }
    .logo {
      font-size: 1.8rem;
      font-weight: 800;
      font-family: 'Outfit', sans-serif;
      color: var(--text-main);
      letter-spacing: -1px;
    }
    .logo span {
      color: var(--primary);
    }
    .nav {
      display: flex;
      gap: 1.5rem;
    }
    .nav a {
      color: var(--text-muted);
      font-weight: 500;
      transition: var(--transition);
      position: relative;
    }
    .nav a:hover, .nav a.active {
      color: var(--text-main);
    }
    .nav a.active::after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      width: 100%;
      height: 2px;
      background: var(--primary);
      border-radius: 2px;
    }
    .search-box {
      display: flex;
      align-items: center;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 50px;
      padding: 0.4rem 1rem;
      width: 100%;
      max-width: 400px;
      transition: var(--transition);
      border: 1px solid transparent;
    }
    .search-box:focus-within {
      background: rgba(255, 255, 255, 0.15);
      border-color: rgba(255, 255, 255, 0.3);
      max-width: 450px;
    }
    .search-input {
      background: none;
      border: none;
      color: white;
      width: 100%;
      outline: none;
      padding: 0.2rem 0.5rem;
      font-size: 0.9rem;
    }
    .search-btn {
      color: var(--text-muted);
      display: flex;
      align-items: center;
      transition: var(--transition);
    }
    .search-btn:hover {
      color: var(--primary);
    }

    @media (max-width: 768px) {
      .header-content {
        flex-wrap: wrap;
        gap: 1rem;
      }
      .logo {
        flex: 1;
      }
      .nav {
        order: 3;
        width: 100%;
        justify-content: center;
        gap: 2rem;
      }
      .search-box {
        order: 2;
        max-width: 200px;
      }
    }
  `]
})
export class HeaderComponent {
  searchQuery = '';

  constructor(private router: Router) {}

  onSearch(event: Event) {
    event.preventDefault();
    if (this.searchQuery.trim()) {
      this.router.navigate(['/search'], { queryParams: { q: this.searchQuery.trim() } });
    }
  }
}
