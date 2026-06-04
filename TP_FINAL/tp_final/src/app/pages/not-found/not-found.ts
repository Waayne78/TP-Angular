import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section class="page not-found">
      <div class="glitch-wrap">
        <span class="code-label">Erreur dimensionnelle</span>
        <h1 class="code">404</h1>
      </div>
      <p class="message">Cette page n'existe pas dans cette réalité.</p>
      <a routerLink="/dashboard" class="btn btn-primary">Retour à la vue d'ensemble</a>
    </section>
  `,
  styles: `
    .not-found {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      min-height: 50vh;
      padding: 3rem 1rem;
    }
    .glitch-wrap {
      position: relative;
      margin-bottom: 1rem;
    }
    .code-label {
      display: block;
      font-size: 0.72rem;
      font-weight: 600;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--magenta);
      margin-bottom: 0.5rem;
    }
    .code {
      margin: 0;
      font-family: var(--font-display);
      font-size: clamp(5rem, 18vw, 9rem);
      font-weight: 800;
      line-height: 1;
      background: linear-gradient(180deg, var(--cyan), var(--magenta));
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      text-shadow: none;
    }
    .message {
      margin: 0 0 2rem;
      max-width: 24rem;
      color: var(--text-muted);
      font-size: 1.1rem;
    }
  `,
})
export class NotFound {}
