import { Component, inject } from '@angular/core';
import { GeolocationService } from '../../../weather/services/geolocation';
import { WeatherService } from '../../../weather/services/wheater-services';

@Component({
  selector: 'app-card-stats',
  imports: [],
  templateUrl: './card-stats.html',
  styles: ``,
})
export class CardStats {
  weatherService = inject(WeatherService);

  weather = this.weatherService.weather;
}
