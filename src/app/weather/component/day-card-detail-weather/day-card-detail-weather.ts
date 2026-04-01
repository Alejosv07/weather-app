import { Component, inject } from '@angular/core';
import { WeatherService } from '../../services/wheater-services';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-day-card-detail-weather',
  imports: [CommonModule],
  templateUrl: './day-card-detail-weather.html',
  styles: ``,
})
export class DayCardDetailWeather {
  weatherService = inject(WeatherService);

  air = this.weatherService.airQuality;

  get moon() {
    const weather = this.weatherService.weather();
    if (!weather) return null;

    return this.weatherService.getMoonPhase(new Date(weather.current.time));
  }
}
