import { Component, computed, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { FavorisService } from '../../services/favoris';
import { PokemonApiService } from '../../services/pokemon-api';

@Component({
  selector: 'app-favoris',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './favoris.html',
  styleUrl: './favoris.scss',
})
export class Favoris {
  favoris = inject(FavorisService);
  private api = inject(PokemonApiService);

  pokemons = toSignal(this.api.getList(), { initialValue: [] });

  loading = computed(() => this.pokemons().length === 0);

  favorisPokemon = computed(() => {
    const names = new Set(this.favoris.favoris());
    return this.pokemons().filter((p) => names.has(p.name));
  });
}
