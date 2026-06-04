import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-error-message',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="error-box" role="alert">
      <span class="error-icon" aria-hidden="true">!</span>
      <p>{{ message() }}</p>
      <button type="button" class="btn btn-secondary" (click)="retry.emit()">
        Réessayer
      </button>
    </div>
  `,
  styles: `
    .error-box {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
      text-align: center;
      padding: 2.5rem 1.5rem;
      background: rgba(251, 113, 133, 0.08);
      border: 1px solid rgba(251, 113, 133, 0.35);
      border-radius: var(--radius-lg);
      color: var(--coral);
    }
    .error-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 2.5rem;
      height: 2.5rem;
      border-radius: 50%;
      background: rgba(251, 113, 133, 0.2);
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 1.1rem;
    }
    .error-box p {
      margin: 0;
      max-width: 28rem;
      line-height: 1.5;
    }
  `,
})
export class ErrorMessageComponent {
  readonly message = input.required<string>();
  readonly retry = output<void>();
}
