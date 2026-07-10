import { Component, inject } from '@angular/core';

import { AvailablePlaces } from './places/available-places/available-places';
import { UserPlaces } from './places/user-places/user-places';
import { ErrorModal } from './shared/modal/error-modal/error-modal';
import { ErrorService } from './shared/error.service';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [AvailablePlaces, UserPlaces, ErrorModal],
})
export class App {
  private errorService = inject(ErrorService);
  error = this.errorService.error;
}
