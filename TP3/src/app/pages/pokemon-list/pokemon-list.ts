import { Component, inject, signal, computed } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { PokemonApiService } from '../../services/pokemon-api';

@Component({
  selector: 'app-pokemon-list',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.scss',
})
export class PokemonList {
  private api = inject(PokemonApiService);

  pokemons = toSignal(this.api.getList(), { initialValue: [] });
  recherche = signal('');

  loading = computed(() => this.pokemons().length === 0);
  filtres = computed(() => {
    const q = this.recherche().toLowerCase().trim();
    return this.pokemons().filter(p => p.name.includes(q));
  });
  nombreAffiche = computed(() => this.filtres().length);
  total = computed(() => this.pokemons().length);

  onSearch(event: Event) {
    this.recherche.set((event.target as HTMLInputElement).value);
  }

  effacerRecherche() {
    this.recherche.set('');
  }
}
