import { Component } from '@angular/core';
import { HeaderMap } from "../../component/header/header-map/header-map";
import { CardLegend } from "../../../shared/component/card-legend/card-legend";
import { FilterStatusWeather } from "../../component/filter-status-weather/filter-status-weather";
import { MapBase } from "../../component/map-base/map-base";

@Component({
  selector: 'app-map',
  imports: [HeaderMap, CardLegend, FilterStatusWeather, MapBase],
  templateUrl: './map.html',
  styles: ``,
})
export class Map {
  layoutClass = 'p-0';
}
