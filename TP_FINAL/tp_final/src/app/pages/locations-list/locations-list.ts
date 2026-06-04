import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocationService } from '../../services/location.service';
import { Location } from '../../models/location.model';
import { PaginatorComponent } from '../../components/paginator/paginator';
import { LoaderComponent } from '../../components/loader/loader';
import { ErrorMessageComponent } from '../../components/error-message/error-message';

@Component({
  selector: 'app-locations-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, PaginatorComponent, LoaderComponent, ErrorMessageComponent],
  template: `
    <section class="page">
      <header class="page-hero page-hero--compact">
        <p class="page-eyebrow">Géographie</p>
        <h1 class="page-title">Dimensions & lieux</h1>
        <p class="page-lead">Parcourez les mondes et dimensions de l'univers.</p>
      </header>

      @if (loading()) {
        <app-loader />
      } @else if (error()) {
        <app-error-message [message]="error()!" (retry)="load()" />
      } @else {
        <div class="data-list">
          @for (loc of locations(); track loc.id) {
            <a class="loc-row" [routerLink]="['/locations', loc.id]">
              <span class="loc-icon" aria-hidden="true">◇</span>
              <div class="loc-content">
                <h3>{{ loc.name }}</h3>
                <p>{{ loc.type }} · {{ loc.dimension }}</p>
              </div>
              <span class="loc-count">{{ loc.residents.length }} résident(s)</span>
              <span class="loc-arrow" aria-hidden="true">→</span>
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
    .loc-row {
      display: grid;
      grid-template-columns: auto 1fr auto auto;
      align-items: center;
      gap: 1rem 1.25rem;
      padding: 1.15rem 1.35rem;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      text-decoration: none;
      color: var(--text);
      transition:
        border-color var(--transition),
        background var(--transition),
        transform var(--transition);
    }
    .loc-row:hover {
      border-color: var(--border-strong);
      background: var(--surface-hover);
      transform: translateX(4px);
    }
    .loc-icon {
      font-size: 1.1rem;
      color: var(--magenta);
    }
    .loc-content h3 {
      margin: 0 0 0.2rem;
      font-family: var(--font-display);
      font-size: 1rem;
      font-weight: 700;
    }
    .loc-content p {
      margin: 0;
      font-size: 0.85rem;
      color: var(--text-muted);
    }
    .loc-count {
      font-size: 0.8rem;
      color: var(--text-dim);
      white-space: nowrap;
    }
    .loc-arrow {
      color: var(--cyan);
      font-weight: 700;
      opacity: 0;
      transition: opacity var(--transition);
    }
    .loc-row:hover .loc-arrow {
      opacity: 1;
    }
    @media (max-width: 560px) {
      .loc-row {
        grid-template-columns: auto 1fr;
      }
      .loc-count,
      .loc-arrow {
        display: none;
      }
    }
  `,
})
export class LocationsList implements OnInit {
  private readonly locationService = inject(LocationService);

  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly locations = signal<Location[]>([]);
  readonly currentPage = signal(1);
  readonly totalPages = signal(1);

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.locationService.getAll(this.currentPage()).subscribe({
      next: (res) => {
        this.locations.set(res.results);
        this.totalPages.set(res.info.pages);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Erreur lors du chargement des lieux.');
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
