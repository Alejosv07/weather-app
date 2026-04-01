import { Component, inject } from '@angular/core';
import { WeatherService } from '../../../weather/services/wheater-services';
import { MapBase } from "../../../weather/component/map-base/map-base";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-card-current-weather',
  imports: [MapBase, RouterLink],
  standalone:true,
  templateUrl: './card-current-weather.html',
  styles: ``,
})
export class CardCurrentWeather {
  weatherService = inject(WeatherService);
  weather = this.weatherService.weather;
}
