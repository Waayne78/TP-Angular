import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  OnInit,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Character } from '../../models/character.model';
import { Episode } from '../../models/episode.model';
import { CharacterService } from '../../services/character.service';
import { EpisodeService } from '../../services/episode.service';
import { FavorisService } from '../../services/favoris.service';
import { extractIdFromUrl } from '../../utils/url-id.util';
import { LoaderComponent } from '../../components/loader/loader';
import { ErrorMessageComponent } from '../../components/error-message/error-message';
import { StatusPipe } from '../../pipes/status.pipe';

@Component({
  selector: 'app-character-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LoaderComponent, ErrorMessageComponent, StatusPipe],
  template: `
    <section class="page">
      @if (loading()) {
        <app-loader />
      } @else if (error()) {
        <app-error-message [message]="error()!" (retry)="load()" />
      } @else {
        @if (character(); as c) {
          <div class="profile">
            <div class="profile-visual">
              <img [src]="c.image" [alt]="c.name" />
            </div>
            <div class="profile-info">
              <p class="page-eyebrow">Fiche personnage</p>
              <h1 class="page-title">{{ c.name }}</h1>
              <div class="profile-tags">
                <span class="status-pill" [class]="statusClass()">{{ c.status | status }}</span>
                <span class="tag">{{ c.species }}</span>
                <span class="tag">{{ c.gender }}</span>
                @if (c.type) {
                  <span class="tag">{{ c.type }}</span>
                }
              </div>
              <button type="button" class="btn btn-primary fav-action" (click)="toggleFavori()">
                {{ isFavori() ? 'Retirer de la collection' : 'Ajouter à la collection' }}
              </button>
            </div>
          </div>

          <div class="info-grid">
            <div class="info-card">
              <h2 class="section-heading">Origine & localisation</h2>
              <dl class="def-list">
                <div class="def-row">
                  <dt>Origine</dt>
                  <dd>
                    @if (originLocationId(); as locId) {
                      <a [routerLink]="['/locations', locId]">{{ c.origin.name }}</a>
                    } @else {
                      {{ c.origin.name }}
                    }
                  </dd>
                </div>
                <div class="def-row">
                  <dt>Lieu actuel</dt>
                  <dd>
                    @if (currentLocationId(); as locId) {
                      <a [routerLink]="['/locations', locId]">{{ c.location.name }}</a>
                    } @else {
                      {{ c.location.name }}
                    }
                  </dd>
                </div>
              </dl>
            </div>

            <div class="info-card info-card--wide">
              <h2 class="section-heading">Épisodes ({{ episodes().length }})</h2>
              @if (episodesLoading()) {
                <app-loader />
              } @else if (episodes().length === 0) {
                <p class="muted">Aucun épisode référencé.</p>
              } @else {
                <div class="episode-list">
                  @for (ep of episodes(); track ep.id) {
                    <a class="episode-chip" [routerLink]="['/episodes', ep.id]">
                      <span class="ep-code">{{ ep.episode }}</span>
                      <span class="ep-name">{{ ep.name }}</span>
                    </a>
                  }
                </div>
              }
            </div>
          </div>
        }
      }
    </section>
  `,
  styles: `
    .profile {
      display: grid;
      grid-template-columns: minmax(200px, 280px) 1fr;
      gap: 2rem;
      margin-bottom: 2.5rem;
      align-items: start;
    }
    @media (max-width: 640px) {
      .profile {
        grid-template-columns: 1fr;
      }
    }
    .profile-visual img {
      width: 100%;
      border-radius: var(--radius-xl);
      border: 1px solid var(--border-strong);
      box-shadow: var(--shadow-card);
    }
    .profile-info .page-title {
      margin-bottom: 0.75rem;
    }
    .profile-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 1.5rem;
    }
    .tag {
      padding: 0.25rem 0.65rem;
      border-radius: 999px;
      font-size: 0.8rem;
      background: var(--surface);
      border: 1px solid var(--border);
      color: var(--text-muted);
    }
    .fav-action {
      width: fit-content;
    }
    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1.5fr;
      gap: 1.25rem;
    }
    @media (max-width: 768px) {
      .info-grid {
        grid-template-columns: 1fr;
      }
    }
    .info-card {
      padding: 1.5rem;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
    }
    .def-list {
      margin: 0;
    }
    .def-row {
      display: grid;
      grid-template-columns: 100px 1fr;
      gap: 0.75rem;
      padding: 0.75rem 0;
      border-bottom: 1px solid var(--border);
    }
    .def-row:last-child {
      border-bottom: none;
    }
    dt {
      font-size: 0.78rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--text-dim);
    }
    dd {
      margin: 0;
      font-weight: 500;
    }
    .muted {
      color: var(--text-muted);
      margin: 0;
    }
    .episode-list {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      max-height: 320px;
      overflow-y: auto;
    }
    .episode-chip {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.75rem 1rem;
      border-radius: var(--radius-sm);
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      text-decoration: none;
      color: var(--text);
      transition:
        border-color var(--transition),
        background var(--transition);
    }
    .episode-chip:hover {
      border-color: var(--border-strong);
      background: var(--surface-hover);
    }
    .ep-code {
      font-family: var(--font-display);
      font-weight: 700;
      font-size: 0.85rem;
      color: var(--cyan);
      min-width: 3.5rem;
    }
    .ep-name {
      font-size: 0.9rem;
      color: var(--text-muted);
    }
    .episode-chip:hover .ep-name {
      color: var(--text);
    }
  `,
})
export class CharacterDetail implements OnInit {
  readonly id = input.required<string>();

  private readonly characterService = inject(CharacterService);
  private readonly episodeService = inject(EpisodeService);
  private readonly favorisService = inject(FavorisService);

  readonly loading = signal(true);
  readonly episodesLoading = signal(false);
  readonly error = signal<string | null>(null);
  readonly character = signal<Character | null>(null);
  readonly episodes = signal<Episode[]>([]);
  readonly originLocationId = signal<number | null>(null);
  readonly currentLocationId = signal<number | null>(null);

  readonly statusClass = computed(() => {
    const c = this.character();
    if (!c) return 'status-pill status-pill--unknown';
    if (c.status === 'Alive') return 'status-pill status-pill--alive';
    if (c.status === 'Dead') return 'status-pill status-pill--dead';
    return 'status-pill status-pill--unknown';
  });

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    const numId = Number(this.id());
    this.loading.set(true);
    this.error.set(null);

    this.characterService.getById(numId).subscribe({
      next: (c) => {
        this.character.set(c);
        this.originLocationId.set(extractIdFromUrl(c.origin.url));
        this.currentLocationId.set(extractIdFromUrl(c.location.url));
        this.loading.set(false);
        this.loadEpisodes(c);
      },
      error: () => {
        this.error.set('Personnage introuvable.');
        this.loading.set(false);
      },
    });
  }

  isFavori(): boolean {
    const c = this.character();
    return c ? this.favorisService.isFavori(c.id) : false;
  }

  toggleFavori(): void {
    const c = this.character();
    if (c) {
      this.favorisService.toggle(c);
    }
  }

  private loadEpisodes(character: Character): void {
    const ids = character.episode
      .map((url) => extractIdFromUrl(url))
      .filter((id): id is number => id !== null);

    if (ids.length === 0) {
      return;
    }

    this.episodesLoading.set(true);
    this.episodeService.getMany(ids).subscribe({
      next: (eps) => {
        this.episodes.set(eps);
        this.episodesLoading.set(false);
      },
      error: () => this.episodesLoading.set(false),
    });
  }
}
