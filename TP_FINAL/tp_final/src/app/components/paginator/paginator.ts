import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-paginator',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="paginator" aria-label="Pagination">
      <button
        type="button"
        class="btn btn-ghost"
        [disabled]="currentPage() <= 1"
        (click)="prev.emit()"
      >
        ← Précédent
      </button>
      <div class="page-indicator">
        <span class="page-current">{{ currentPage() }}</span>
        <span class="page-sep">/</span>
        <span class="page-total">{{ totalPages() }}</span>
      </div>
      <button
        type="button"
        class="btn btn-ghost"
        [disabled]="currentPage() >= totalPages()"
        (click)="next.emit()"
      >
        Suivant →
      </button>
    </nav>
  `,
  styles: `
    .paginator {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1rem;
      margin-top: 2.5rem;
      padding: 1rem;
      flex-wrap: wrap;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
    }
    .page-indicator {
      display: flex;
      align-items: baseline;
      gap: 0.25rem;
      min-width: 5rem;
      justify-content: center;
      font-family: var(--font-display);
    }
    .page-current {
      font-size: 1.5rem;
      font-weight: 800;
      color: var(--cyan);
    }
    .page-sep {
      color: var(--text-dim);
      font-size: 0.9rem;
    }
    .page-total {
      font-size: 1rem;
      font-weight: 600;
      color: var(--text-muted);
    }
  `,
})
export class PaginatorComponent {
  readonly currentPage = input.required<number>();
  readonly totalPages = input.required<number>();
  readonly prev = output<void>();
  readonly next = output<void>();
}
