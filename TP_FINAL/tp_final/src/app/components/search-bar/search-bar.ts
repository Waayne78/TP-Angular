import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule],
  template: `
    <div class="search-bar">
      <label class="field-label" for="search-input">Recherche</label>
      <div class="search-wrap">
        <span class="search-icon" aria-hidden="true">⌕</span>
        <input
          id="search-input"
          class="field-input"
          type="search"
          placeholder="Nom du personnage…"
          [(ngModel)]="term"
          (ngModelChange)="onSearch($event)"
        />
      </div>
    </div>
  `,
  styles: `
    .search-bar {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
      flex: 1;
      min-width: min(100%, 280px);
    }
    .search-wrap {
      position: relative;
    }
    .search-icon {
      position: absolute;
      left: 1rem;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-dim);
      font-size: 1rem;
      pointer-events: none;
    }
    .search-wrap .field-input {
      padding-left: 2.5rem;
    }
  `,
})
export class SearchBarComponent {
  readonly searchChange = output<string>();
  term = '';

  onSearch(value: string): void {
    this.searchChange.emit(value);
  }
}
