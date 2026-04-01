import { Component, inject } from '@angular/core';
import { HeaderForecast } from "../../component/header/header-forecast/header-forecast";
import { ChartWeather } from "../../component/chart-weather/chart-weather";
import { DayDetailWeather } from "../../component/day-detail-weather/day-detail-weather";
import { DayCardDetailWeather } from "../../component/day-card-detail-weather/day-card-detail-weather";
import { DetectionScreen } from '../../services/detection-screen';
import { HeaderDashboardMobil } from "../../component/header/header-dashboard-mobil/header-dashboard-mobil";
import { CardCurrentMobil } from "../../../shared/component/card-current-mobil/card-current-mobil";
import { DayDetailWeatherMobil } from "../../component/day-detail-weather/day-detail-weather-mobil/day-detail-weather-mobil";

@Component({
  selector: 'app-forecast',
  imports: [HeaderForecast, ChartWeather, DayDetailWeather, DayCardDetailWeather, HeaderDashboardMobil, CardCurrentMobil, DayDetailWeatherMobil],
  templateUrl: './forecast.html',
  styles: ``,
})
export class Forecast {
  public dScreen = inject(DetectionScreen);
}
