import { Component, inject, OnInit } from '@angular/core';
import { CardStats } from "../../../shared/component/card-stats/card-stats";
import { CardForecast } from "../../../shared/component/card-forecast/card-forecast";
import { CardCurrentWeather } from "../../../shared/component/card-current-weather/card-current-weather";
import { HeaderDashboard } from "../../component/header/header-dashboard/header-dashboard";
import { HeaderDashboardMobil } from "../../component/header/header-dashboard-mobil/header-dashboard-mobil";
import { CardCurrentWeatherMobil } from "../../../shared/component/card-current-weather/card-current-weather-mobil/card-current-weather-mobil";
import { CardForecastMobil } from "../../../shared/component/card-forecast/card-forecast-mobil/card-forecast-mobil";
import { CardStatsMobil } from "../../../shared/component/card-stats/card-stats-mobil/card-stats-mobil";
import { MapBase } from "../../component/map-base/map-base";
import { DetectionScreen } from '../../services/detection-screen';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  imports: [CardStats, CardForecast, CardCurrentWeather, HeaderDashboard, HeaderDashboardMobil, CardCurrentWeatherMobil, CardForecastMobil, CardStatsMobil, MapBase],
})
export class Dashboard {
  public dScreen = inject(DetectionScreen);

}
