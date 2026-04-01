import { AfterViewInit, Component, effect, inject, Input, untracked, OnDestroy } from '@angular/core';
import { WeatherService } from '../../services/wheater-services';
import * as L from 'leaflet';
import { MapService } from '../../services/map';

@Component({
  selector: 'app-map-base',
  standalone: true,
  templateUrl: './map-base.html',
  styles: [`
    #map { height: 100%; width: 100%; min-height: 160px; }
    :host ::ng-deep .leaflet-overlay-pane {
      display: block !important;
      z-index: 5000 !important;
    }
    :host ::ng-deep .leaflet-overlay-pane img {
      filter: saturate(10) contrast(2) brightness(1) !important;
      opacity: 0.8 !important;
    }
  `],
})
export class MapBase implements AfterViewInit {
  private weatherService = inject(WeatherService);
  private mapService = inject(MapService);

  @Input() enableClick = true;
  @Input() showMarker = true;
  @Input() enableLayers = false;

  private isMapReady = false;

  constructor() {
    effect(() => {
      const coords = this.weatherService.selectedCoords();

      if (coords && this.showMarker && this.isMapReady) {
        untracked(() => {
          this.mapService.updateMarker(coords.lat, coords.lon);
        });
      }
    });

    effect(() => {
      const currentLayer = this.mapService.activeLayer();
      if (this.enableLayers && this.isMapReady) {
        untracked(() => {
          this.mapService.setLayer(currentLayer);
        });
      }
    });
  }

  ngAfterViewInit(): void {
    const saved = this.mapService.getSavedMarker();
    const initialCoords: [number, number] = [13.7, -89.2];

    const leafletMap = this.mapService.initMap('map', initialCoords, 12);

    if (this.enableLayers) {
      this.mapService.setLayer(this.mapService.activeLayer());
    }

    if (this.enableClick) {
      leafletMap.on('click', (e: L.LeafletMouseEvent) => {
        this.weatherService.loadWeather(e.latlng.lat, e.latlng.lng);
      });
    }
    setTimeout(() => {
      leafletMap.invalidateSize();
      this.isMapReady = true;

      const coords = this.weatherService.selectedCoords();
      if (coords) {
        this.mapService.updateMarker(coords.lat, coords.lon);
      }
    }, 500);
  }
}
