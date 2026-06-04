import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CharacterService } from '../../services/character.service';
import { LocationService } from '../../services/location.service';
import { EpisodeService } from '../../services/episode.service';
import { FavorisService } from '../../services/favoris.service';
import { LoaderComponent } from '../../components/loader/loader';
import { ErrorMessageComponent } from '../../components/error-message/error-message';

@Component({
  selector: 'app-dashboard',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LoaderComponent, ErrorMessageComponent],
  template: `
    <section class="page">
      <header class="page-hero">
        <p class="page-eyebrow">Tableau de bord</p>
        <h1 class="page-title">Vue d'ensemble du multivers</h1>
        <p class="page-lead">
          Statistiques en temps réel sur les personnages, dimensions et épisodes de l'univers Rick & Morty.
        </p>
      </header>

      @if (loading()) {
        <app-loader />
      } @else if (error()) {
        <app-error-message [message]="error()!" (retry)="loadStats()" />
      } @else {
        <div class="stats-grid">
          <a class="stat-tile" routerLink="/characters">
            <span class="stat-num">{{ totalCharacters() }}</span>
            <span class="stat-name">Personnages</span>
            <span class="stat-cta">Explorer →</span>
          </a>
          <a class="stat-tile stat-tile--alt" routerLink="/locations">
            <span class="stat-num">{{ totalLocations() }}</span>
            <span class="stat-name">Dimensions</span>
            <span class="stat-cta">Voir les lieux →</span>
          </a>
          <a class="stat-tile stat-tile--ep" routerLink="/episodes">
            <span class="stat-num">{{ totalEpisodes() }}</span>
            <span class="stat-name">Épisodes</span>
            <span class="stat-cta">Catalogue →</span>
          </a>
          <a class="stat-tile stat-tile--fav" routerLink="/favoris">
            <span class="stat-num">{{ nombreFavoris() }}</span>
            <span class="stat-name">Vos favoris</span>
            <span class="stat-cta">Collection →</span>
          </a>
        </div>

        <div class="panel">
          <h2 class="panel-title">Répartition de vos favoris</h2>
          @if (nombreFavoris() === 0) {
            <p class="panel-empty">
              Aucun favori pour l'instant —
              <a routerLink="/characters">ajoutez-en depuis les personnages</a>.
            </p>
          } @else {
            <div class="bars">
              @for (bar of favorisBars(); track bar.label) {
                <div class="bar-row">
                  <div class="bar-label">
                    <span>{{ bar.label }}</span>
                    <span class="bar-count">{{ bar.count }}</span>
                  </div>
                  <div class="bar-track">
                    <div class="bar-fill" [style.width.%]="bar.percent" [class]="bar.class"></div>
                  </div>
                </div>
              }
            </div>
          }
        </div>
      }
    </section>
  `,
  styles: `
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 1.25rem;
      margin-bottom: 2.5rem;
    }
    .stat-tile {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      padding: 1.5rem;
      text-decoration: none;
      border-radius: var(--radius-lg);
      border: 1px solid var(--border);
      background: var(--surface);
      transition:
        transform var(--transition),
        border-color var(--transition),
        box-shadow var(--transition);
    }
    .stat-tile:hover {
      transform: translateY(-3px);
      border-color: var(--border-strong);
      box-shadow: var(--shadow-glow);
    }
    .stat-num {
      font-family: var(--font-display);
      font-size: 2.5rem;
      font-weight: 800;
      line-height: 1;
      color: var(--cyan);
    }
    .stat-tile--alt .stat-num {
      color: var(--magenta);
    }
    .stat-tile--ep .stat-num {
      color: var(--lime);
    }
    .stat-tile--fav .stat-num {
      color: var(--amber);
    }
    .stat-name {
      font-weight: 600;
      color: var(--text);
      font-size: 1rem;
    }
    .stat-cta {
      margin-top: 0.5rem;
      font-size: 0.8rem;
      color: var(--text-dim);
      transition: color var(--transition);
    }
    .stat-tile:hover .stat-cta {
      color: var(--cyan);
    }
    .panel {
      padding: 1.75rem;
      background: var(--glass);
      backdrop-filter: blur(12px);
      border: 1px solid var(--border);
      border-radius: var(--radius-xl);
    }
    .panel-title {
      margin: 0 0 1.25rem;
      font-family: var(--font-display);
      font-size: 1.1rem;
      font-weight: 700;
    }
    .panel-empty {
      margin: 0;
      color: var(--text-muted);
    }
    .bars {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .bar-label {
      display: flex;
      justify-content: space-between;
      margin-bottom: 0.35rem;
      font-size: 0.88rem;
      color: var(--text-muted);
    }
    .bar-count {
      font-weight: 700;
      color: var(--text);
    }
    .bar-track {
      height: 8px;
      background: var(--bg-elevated);
      border-radius: 999px;
      overflow: hidden;
    }
    .bar-fill {
      height: 100%;
      border-radius: 999px;
      min-width: 4px;
      transition: width 0.6s ease-out;
    }
    .bar-fill--alive {
      background: linear-gradient(90deg, var(--lime), #4ade80);
    }
    .bar-fill--dead {
      background: linear-gradient(90deg, var(--coral), #f43f5e);
    }
    .bar-fill--unknown {
      background: linear-gradient(90deg, var(--text-dim), var(--text-muted));
    }
  `,
})
export class Dashboard implements OnInit {
  private readonly characterService = inject(CharacterService);
  private readonly locationService = inject(LocationService);
  private readonly episodeService = inject(EpisodeService);
  private readonly favorisService = inject(FavorisService);

  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly totalCharacters = signal(0);
  readonly totalLocations = signal(0);
  readonly totalEpisodes = signal(0);

  readonly nombreFavoris = this.favorisService.nombre;
  readonly repartition = this.favorisService.repartitionParStatut;

  readonly favorisBars = computed(() => {
    const r = this.repartition();
    const total = this.nombreFavoris() || 1;
    return [
      {
        label: 'Vivants',
        count: r.Alive,
        percent: (r.Alive / total) * 100,
        class: 'bar-fill bar-fill--alive',
      },
      {
        label: 'Morts',
        count: r.Dead,
        percent: (r.Dead / total) * 100,
        class: 'bar-fill bar-fill--dead',
      },
      {
        label: 'Inconnus',
        count: r.unknown,
        percent: (r.unknown / total) * 100,
        class: 'bar-fill bar-fill--unknown',
      },
    ];
  });

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.loading.set(true);
    this.error.set(null);

    let completed = 0;
    const done = (): void => {
      completed++;
      if (completed === 3) {
        this.loading.set(false);
      }
    };

    const onErr = (): void => {
      this.error.set('Impossible de charger les statistiques.');
      this.loading.set(false);
    };

    this.characterService.getCount().subscribe({
      next: (n) => {
        this.totalCharacters.set(n);
        done();
      },
      error: onErr,
    });
    this.locationService.getCount().subscribe({
      next: (n) => {
        this.totalLocations.set(n);
        done();
      },
      error: onErr,
    });
    this.episodeService.getCount().subscribe({
      next: (n) => {
        this.totalEpisodes.set(n);
        done();
      },
      error: onErr,
    });
  }
}
