import { Component, computed, inject } from '@angular/core';
import { WeatherService } from '../../../weather/services/wheater-services';
import { MapService } from '../../../weather/services/map';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-card-legend',
  standalone: true,
  imports: [TitleCasePipe],
  templateUrl: './card-legend.html'
})
export class CardLegend {

  weatherService = inject(WeatherService);
  mapService = inject(MapService);

  layer = this.mapService.activeLayer;

  current = computed(() => this.weatherService.weather()?.current);

  rainProbability = computed(() => {
    return this.weatherService.weather()?.hourly?.precipitation_probability?.[0] ?? 0;
  });

  windLabel(speed: number) {
    if (speed < 10) return 'Calm';
    if (speed < 25) return 'Breezy';
    return 'Strong';
  }

  tempLabel(temp: number) {
    if (temp < 15) return 'Cold';
    if (temp < 28) return 'Comfort';
    return 'Hot';
  }
}
