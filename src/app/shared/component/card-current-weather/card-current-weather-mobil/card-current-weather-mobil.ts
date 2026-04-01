import { Component, inject } from '@angular/core';
import { WeatherService } from '../../../../weather/services/wheater-services';

@Component({
  selector: 'app-card-current-weather-mobil',
  imports: [],
  templateUrl: './card-current-weather-mobil.html',
  styles: ``,
})
export class CardCurrentWeatherMobil {
  weatherService = inject(WeatherService);
  weather = this.weatherService.weather;
}
