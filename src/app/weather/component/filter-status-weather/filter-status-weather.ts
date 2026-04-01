import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MapService } from '../../services/map';

@Component({
  selector: 'app-filter-status-weather',
  imports: [CommonModule],
  templateUrl: './filter-status-weather.html',
  styles: ``,
})
export class FilterStatusWeather {
  mapService = inject(MapService);
}
