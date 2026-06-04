import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Character } from '../../models/character.model';
import { FavorisService } from '../../services/favoris.service';
import { StatusPipe } from '../../pipes/status.pipe';

@Component({
  selector: 'app-character-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, StatusPipe],
  template: `
    <article class="char-card">
      <a class="char-media" [routerLink]="['/characters', character().id]">
        <img [src]="character().image" [alt]="character().name" loading="lazy" />
        <div class="char-overlay"></div>
      </a>
      <button
        type="button"
        class="fav-btn"
        [class.is-fav]="isFavori()"
        [attr.aria-label]="isFavori() ? 'Retirer des favoris' : 'Ajouter aux favoris'"
        (click)="toggleFavori.emit(character()); $event.stopPropagation()"
      >
        <span aria-hidden="true">{{ isFavori() ? '★' : '☆' }}</span>
      </button>
      <div class="char-body">
        <h3>
          <a [routerLink]="['/characters', character().id]">{{ character().name }}</a>
        </h3>
        <div class="char-meta">
          <span class="status-pill" [class]="statusClass()">
            {{ character().status | status }}
          </span>
          <span class="species">{{ character().species }}</span>
        </div>
      </div>
    </article>
  `,
  styles: `
    .char-card {
      position: relative;
      border-radius: var(--radius-lg);
      overflow: hidden;
      background: var(--surface);
      border: 1px solid var(--border);
      transition:
        transform var(--transition),
        box-shadow var(--transition),
        border-color var(--transition);
    }
    .char-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-card);
      border-color: var(--border-strong);
    }
    .char-media {
      display: block;
      position: relative;
      aspect-ratio: 1;
      overflow: hidden;
      text-decoration: none;
    }
    .char-media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.4s ease;
    }
    .char-card:hover .char-media img {
      transform: scale(1.06);
    }
    .char-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        to top,
        rgba(12, 10, 20, 0.85) 0%,
        transparent 55%
      );
      pointer-events: none;
    }
    .fav-btn {
      position: absolute;
      top: 0.75rem;
      right: 0.75rem;
      z-index: 2;
      width: 2.5rem;
      height: 2.5rem;
      border: 1px solid var(--border);
      border-radius: 50%;
      background: var(--glass);
      backdrop-filter: blur(8px);
      font-size: 1.15rem;
      color: var(--text-muted);
      cursor: pointer;
      transition:
        background var(--transition),
        color var(--transition),
        transform var(--transition);
    }
    .fav-btn:hover {
      transform: scale(1.08);
      color: var(--amber);
    }
    .fav-btn.is-fav {
      color: var(--amber);
      border-color: rgba(251, 191, 36, 0.5);
      background: rgba(251, 191, 36, 0.15);
    }
    .char-body {
      padding: 1rem 1.1rem 1.15rem;
    }
    h3 {
      margin: 0 0 0.5rem;
      font-family: var(--font-display);
      font-size: 1.05rem;
      font-weight: 700;
    }
    h3 a {
      color: var(--text);
      text-decoration: none;
      transition: color var(--transition);
    }
    h3 a:hover {
      color: var(--cyan);
    }
    .char-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem 0.75rem;
    }
    .species {
      font-size: 0.82rem;
      color: var(--text-dim);
    }
  `,
})
export class CharacterCardComponent {
  private readonly favorisService = inject(FavorisService);

  readonly character = input.required<Character>();
  readonly toggleFavori = output<Character>();

  readonly isFavori = computed(() =>
    this.favorisService.favoris().some((c) => c.id === this.character().id),
  );

  readonly statusClass = computed(() => {
    const s = this.character().status;
    if (s === 'Alive') return 'status-pill status-pill--alive';
    if (s === 'Dead') return 'status-pill status-pill--dead';
    return 'status-pill status-pill--unknown';
  });
}
