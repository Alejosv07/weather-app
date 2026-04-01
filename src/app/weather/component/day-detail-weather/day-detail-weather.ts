import { Component, computed, inject } from '@angular/core';
import { WeatherService } from '../../services/wheater-services';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-day-detail-weather',
  imports: [CommonModule],
  templateUrl: './day-detail-weather.html',
  styles: ``,
})
export class DayDetailWeather {
  weatherService = inject(WeatherService);
  detailed = computed(() => this.weatherService.getDetailedForecast());
}
