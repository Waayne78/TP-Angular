import { Component, inject, input, signal, OnInit, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DigimonGraphqlService } from '../../services/digimon-graphql';
import { FavorisService } from '../../services/favoris';
import { Digimon } from '../../models/digimon.model';

@Component({
  selector: 'app-digimon-detail',
  imports: [RouterLink],
  templateUrl: './digimon-detail.html',
  styleUrl: './digimon-detail.scss',
})
export class DigimonDetail implements OnInit {
  private service = inject(DigimonGraphqlService);
  protected favoris = inject(FavorisService);

  id = input.required<string>();

  digimon = signal<Digimon | null>(null);
  loading = signal(true);

  imageUrl = computed(() => {
    const d = this.digimon();
    return d?.images?.[0]?.href ?? null;
  });

  ngOnInit() {
    this.service.getDigimon(Number(this.id())).subscribe({
      next: (d) => {
        this.digimon.set(d);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  toggleFavori(d: Digimon): void {
    const img = d.images?.[0]?.href ?? '';
    this.favoris.toggle({ id: d.id, name: d.name, image: img });
  }
}
