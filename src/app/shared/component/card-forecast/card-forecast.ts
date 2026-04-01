import { Component, inject } from '@angular/core';
import { WeatherService } from '../../../weather/services/wheater-services';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-card-forecast',
  imports: [CommonModule, RouterLink],
  templateUrl: './card-forecast.html',
  standalone: true,
  styles: ``,
})
export class CardForecast {
  weatherService = inject (WeatherService);

  weather = this.weatherService.weather;
}
