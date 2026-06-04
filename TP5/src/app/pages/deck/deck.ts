import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CollectionService } from '../../services/collection';

@Component({
  selector: 'app-deck',
  imports: [RouterLink],
  templateUrl: './deck.html',
  styleUrl: './deck.scss',
})
export class Deck {
  protected collection = inject(CollectionService);
}
