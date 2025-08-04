import { Routes } from '@angular/router';
import { Movies } from './movies/movies';
import { Home } from './components/home/home';
import { Preple } from './components/preple/preple';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'movie/:id', component: Movies },
  { path: 'preple/:id', component: Preple },
];
