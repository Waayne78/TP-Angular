import { Routes } from '@angular/router';
import { CardList } from './pages/card-list/card-list';
import { CardDetail } from './pages/card-detail/card-detail';
import { Deck } from './pages/deck/deck';

export const routes: Routes = [
  { path: '', component: CardList },
  { path: 'carte/:id', component: CardDetail },
  { path: 'deck', component: Deck },
  { path: '**', redirectTo: '' },
];
