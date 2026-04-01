import { Component, inject } from '@angular/core';
import { WeatherService } from '../../../../weather/services/wheater-services';

@Component({
  selector: 'app-card-stats-mobil',
  imports: [],
  templateUrl: './card-stats-mobil.html',
  styles: ``,
})
export class CardStatsMobil {
  weatherService = inject(WeatherService);

  weather = this.weatherService.weather;
}
