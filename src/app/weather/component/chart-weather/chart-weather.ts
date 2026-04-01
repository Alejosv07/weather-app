import { Component, computed, inject } from '@angular/core';
import { WeatherService } from '../../services/wheater-services';

@Component({
  selector: 'app-chart-weather',
  imports: [],
  templateUrl: './chart-weather.html',
  styles: ``,
})
export class ChartWeather {
weatherService = inject(WeatherService);
hourly = computed(() => this.weatherService.getHourlyForecast());
}
