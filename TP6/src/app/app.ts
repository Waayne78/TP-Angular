import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FavorisService } from './services/favoris';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="archive">
      <header class="archive-header">
        <div class="archive-header-inner">
          <div class="brand">
            <span class="brand-mark" aria-hidden="true"></span>
            <div>
              <p class="brand-tag">TP6 · GraphQL</p>
              <h1 class="brand-title">DigiArchive</h1>
            </div>
          </div>

          <div class="header-meta">
            <span class="badge badge-gql">API locale</span>
            @if (favoris.nombre() > 0) {
              <span class="badge badge-fav">{{ favoris.nombre() }} favori(s)</span>
            }
            <nav class="header-nav">
              <a
                routerLink="/"
                routerLinkActive="is-active"
                [routerLinkActiveOptions]="{ exact: true }"
              >
                Catalogue
              </a>
            </nav>
          </div>
        </div>
      </header>

      <main class="archive-main">
        <router-outlet />
      </main>

      <footer class="archive-footer">
        <span>Digimon API via GraphQL</span>
        <span class="footer-sep">·</span>
        <span>Port 4000</span>
      </footer>
    </div>
  `,
  styleUrl: './app.scss',
})
export class App {
  favoris = inject(FavorisService);
}
