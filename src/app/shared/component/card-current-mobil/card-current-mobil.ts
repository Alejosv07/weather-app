import { Component, inject } from '@angular/core';
import { WeatherService } from '../../../weather/services/wheater-services';

@Component({
  selector: 'app-card-current-mobil',
  imports: [],
  templateUrl: './card-current-mobil.html',
  styles: ``,
})
export class CardCurrentMobil {
  weatherService = inject(WeatherService);
  weather = this.weatherService.weather;
}
