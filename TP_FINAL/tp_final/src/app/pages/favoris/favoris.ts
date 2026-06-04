import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FavorisService } from '../../services/favoris.service';
import { CharacterCardComponent } from '../../components/character-card/character-card';
import { Character } from '../../models/character.model';

@Component({
  selector: 'app-favoris',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, CharacterCardComponent],
  template: `
    <section class="page">
      <header class="page-hero page-hero--compact">
        <p class="page-eyebrow">Collection personnelle</p>
        <h1 class="page-title">Vos favoris</h1>
        <p class="page-lead">
          {{ nombre() }} personnage(s) sauvegardé(s) localement dans votre navigateur.
        </p>
      </header>

      @if (favoris().length === 0) {
        <div class="empty-state">
          <p>Votre collection est vide.</p>
          <a routerLink="/characters" class="btn btn-primary">Découvrir les personnages</a>
        </div>
      } @else {
        <div class="card-grid">
          @for (c of favoris(); track c.id) {
            <app-character-card
              [character]="c"
              (toggleFavori)="onToggle($event)"
            />
          }
        </div>
      }
    </section>
  `,
  styles: `
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.25rem;
    }
  `,
})
export class Favoris {
  private readonly favorisService = inject(FavorisService);

  readonly favoris = this.favorisService.favoris;
  readonly nombre = this.favorisService.nombre;

  onToggle(character: Character): void {
    this.favorisService.toggle(character);
  }
}
