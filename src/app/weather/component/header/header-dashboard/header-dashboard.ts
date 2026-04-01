import { Component, inject } from '@angular/core';
import { SearchInput } from "../../../../shared/component/search-input/search-input";
import { WeatherService } from '../../../services/wheater-services';
import { GeolocationService } from '../../../services/geolocation';

@Component({
  selector: 'app-header-dashboard',
  imports: [SearchInput],
  templateUrl: './header-dashboard.html',
  styles: ``,
})
export class HeaderDashboard {
  weatherService = inject(WeatherService);
  geoService = inject(GeolocationService);
  weather = this.weatherService.weather;

}
