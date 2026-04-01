import { Component, effect, inject, signal } from '@angular/core';
import { SearchInput } from "../../../../shared/component/search-input/search-input";
import { WeatherService } from '../../../services/wheater-services';
import { DateNow } from '../../../services/date-now';

@Component({
  selector: 'app-header-forecast',
  imports: [SearchInput],
  templateUrl: './header-forecast.html',
  styles: ``,
})
export class HeaderForecast {
  weatherService = inject(WeatherService);
  date = inject(DateNow);
  constructor() {
    this.date.dateNow.set(this.weatherService.formatTime(new Date().toISOString()));
    effect(() => {
      const localWeather = this.weatherService.weather();

      if (localWeather) {
        this.date.dateNow.set(this.weatherService.formatTime(new Date().toISOString()));
      }
    })
  }

  updateSameWeather(){
    const cords = this.weatherService.selectedCoords();
    if (cords) {
      this.weatherService.loadWeather(cords?.lat, cords?.lon);
    }
  }
}
