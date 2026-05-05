import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { SearchComponent } from './pages/search/search';
import { ShowDetailComponent } from './pages/show-detail/show-detail';
import { WatchLaterComponent } from './pages/watch-later/watch-later';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'search', component: SearchComponent },
  { path: 'show/:id', component: ShowDetailComponent },
  { path: 'watch-later', component: WatchLaterComponent },
  { path: '**', redirectTo: '' }
];
