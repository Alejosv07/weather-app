import { Component, inject } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { WeatherService } from '../../../../weather/services/wheater-services';

@Component({
  selector: 'app-card-forecast-mobil',
  imports: [NgClass],
  templateUrl: './card-forecast-mobil.html',
  styles: ``,
})
export class CardForecastMobil {
  weatherService = inject (WeatherService);

  weather = this.weatherService.weather;
}
