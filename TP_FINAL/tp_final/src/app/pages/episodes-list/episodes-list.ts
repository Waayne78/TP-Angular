import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { EpisodeService } from '../../services/episode.service';
import { Episode } from '../../models/episode.model';
import { PaginatorComponent } from '../../components/paginator/paginator';
import { LoaderComponent } from '../../components/loader/loader';
import { ErrorMessageComponent } from '../../components/error-message/error-message';
import { TruncatePipe } from '../../pipes/truncate.pipe';

@Component({
  selector: 'app-episodes-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, PaginatorComponent, LoaderComponent, ErrorMessageComponent, TruncatePipe],
  template: `
    <section class="page">
      <header class="page-hero page-hero--compact">
        <p class="page-eyebrow">Chronologie</p>
        <h1 class="page-title">Épisodes</h1>
        <p class="page-lead">Le catalogue complet des épisodes de la série.</p>
      </header>

      @if (loading()) {
        <app-loader />
      } @else if (error()) {
        <app-error-message [message]="error()!" (retry)="load()" />
      } @else {
        <div class="ep-grid">
          @for (ep of episodes(); track ep.id) {
            <a class="ep-card" [routerLink]="['/episodes', ep.id]">
              <span class="ep-badge">{{ ep.episode }}</span>
              <h3>{{ ep.name | truncate:55 }}</h3>
              <time>{{ ep.air_date }}</time>
            </a>
          }
        </div>
        <app-paginator
          [currentPage]="currentPage()"
          [totalPages]="totalPages()"
          (prev)="goPrev()"
          (next)="goNext()"
        />
      }
    </section>
  `,
  styles: `
    .ep-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 1rem;
    }
    .ep-card {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      padding: 1.25rem;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      text-decoration: none;
      color: var(--text);
      transition:
        border-color var(--transition),
        transform var(--transition),
        box-shadow var(--transition);
    }
    .ep-card:hover {
      border-color: var(--border-strong);
      transform: translateY(-2px);
      box-shadow: var(--shadow-glow);
    }
    .ep-badge {
      align-self: flex-start;
      padding: 0.2rem 0.55rem;
      border-radius: 6px;
      font-family: var(--font-display);
      font-size: 0.75rem;
      font-weight: 800;
      background: rgba(34, 211, 238, 0.15);
      color: var(--cyan);
      letter-spacing: 0.04em;
    }
    .ep-card h3 {
      margin: 0;
      font-size: 0.95rem;
      font-weight: 600;
      line-height: 1.35;
    }
    .ep-card time {
      font-size: 0.8rem;
      color: var(--text-dim);
    }
  `,
})
export class EpisodesList implements OnInit {
  private readonly episodeService = inject(EpisodeService);

  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly episodes = signal<Episode[]>([]);
  readonly currentPage = signal(1);
  readonly totalPages = signal(1);

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.episodeService.getAll(this.currentPage()).subscribe({
      next: (res) => {
        this.episodes.set(res.results);
        this.totalPages.set(res.info.pages);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Erreur lors du chargement des épisodes.');
        this.loading.set(false);
      },
    });
  }

  goPrev(): void {
    if (this.currentPage() > 1) {
      this.currentPage.update((p) => p - 1);
      this.load();
    }
  }

  goNext(): void {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update((p) => p + 1);
      this.load();
    }
  }
}
