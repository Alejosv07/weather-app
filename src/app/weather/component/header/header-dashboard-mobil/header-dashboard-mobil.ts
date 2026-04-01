import { Component, effect, inject } from '@angular/core';
import { WeatherService } from '../../../services/wheater-services';
import { GeolocationService } from '../../../services/geolocation';
import { DateNow } from '../../../services/date-now';
import { SearchInput } from "../../../../shared/component/search-input/search-input";

@Component({
  selector: 'app-header-dashboard-mobil',
  imports: [SearchInput],
  templateUrl: './header-dashboard-mobil.html',
  styles: ``,
})
export class HeaderDashboardMobil {
  weatherService = inject(WeatherService);
  geoService = inject(GeolocationService);
  timeService = inject(DateNow);
  weather = this.weatherService.weather;

  constructor() {
    this.timeService.dateNow.set(this.weatherService.formatTime(new Date().toISOString()));
    effect(() => {
      const localWeather = this.weatherService.weather();

      if (localWeather) {
        this.timeService.dateNow.set(this.weatherService.formatTime(new Date().toISOString()));
      }
    })
  }
}
