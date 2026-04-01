import { Component, computed, inject } from '@angular/core';
import { WeatherService } from '../../../services/wheater-services';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-day-detail-weather-mobil',
  imports: [NgClass],
  templateUrl: './day-detail-weather-mobil.html',
  styles: ``,
})
export class DayDetailWeatherMobil {
  weatherService = inject(WeatherService);
  detailed = computed(() => this.weatherService.getDetailedForecast());
}
