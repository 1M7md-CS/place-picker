import { PlacesService } from './../places.service';
import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';

import { PlacesContainer } from '../places-container/places-container';
import { Places } from '../places';
import { Place } from '../place.model';

@Component({
  selector: 'app-user-places',
  standalone: true,
  templateUrl: './user-places.html',
  styleUrl: './user-places.css',
  imports: [PlacesContainer, Places],
})
export class UserPlaces implements OnInit {
  private placesService = inject(PlacesService);
  private destroyRef = inject(DestroyRef);

  places = this.placesService.loadedUserPlaces;
  isFetching = signal(false);
  error = signal('');

  ngOnInit(): void {
    this.isFetching.set(true);

    const subscription = this.placesService.loadUserPlaces().subscribe({
      error: (error: Error) => this.error.set(error.message),
      complete: () => this.isFetching.set(false),
    });

    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }

  onRemovePlace(place: Place) {
    const subscription = this.placesService.removeUserPlace(place).subscribe();
    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }
}
