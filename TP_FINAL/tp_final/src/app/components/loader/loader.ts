import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-loader',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="loader" role="status" aria-label="Chargement en cours">
      <div class="portal" aria-hidden="true">
        <span class="ring ring-1"></span>
        <span class="ring ring-2"></span>
        <span class="core"></span>
      </div>
      <p class="loader-text">Synchronisation interdimensionnelle…</p>
    </div>
  `,
  styles: `
    .loader {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.5rem;
      padding: 4rem 1rem;
    }
    .portal {
      position: relative;
      width: 72px;
      height: 72px;
    }
    .ring {
      position: absolute;
      inset: 0;
      border-radius: 50%;
      border: 2px solid transparent;
    }
    .ring-1 {
      border-top-color: var(--cyan);
      border-right-color: var(--magenta);
      animation: spin 1.2s linear infinite;
    }
    .ring-2 {
      inset: 10px;
      border-bottom-color: var(--lime);
      border-left-color: var(--cyan);
      animation: spin 0.9s linear infinite reverse;
    }
    .core {
      position: absolute;
      inset: 22px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--magenta), var(--cyan));
      animation: pulse 1.5s ease-in-out infinite;
    }
    .loader-text {
      margin: 0;
      font-size: 0.88rem;
      color: var(--text-muted);
      letter-spacing: 0.04em;
    }
    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
    @keyframes pulse {
      0%,
      100% {
        opacity: 1;
        transform: scale(1);
      }
      50% {
        opacity: 0.7;
        transform: scale(0.85);
      }
    }
  `,
})
export class LoaderComponent {}
