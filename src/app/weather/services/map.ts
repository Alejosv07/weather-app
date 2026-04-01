import { Injectable, signal } from '@angular/core';
import * as L from 'leaflet';

@Injectable({
  providedIn: 'root',
})
export class MapService {
  private map!: L.Map;
  private marker!: L.Marker;
  private layerTile!: L.TileLayer;
  private lastMarkerCoords: L.LatLngExpression | null = null;

  activeLayer = signal<'precipitation' | 'temperature' | 'wind'>('precipitation');

  constructor() {
    this.fixDefaultIcon();
  }

  initMap(id: string, coords: [number, number], zoom: number = 10): L.Map {

    this.map = L.map(id, { zoomControl: false }).setView(coords, zoom);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      opacity: 1,
      attribution: '© OpenStreetMap'
    }).addTo(this.map);

    if (this.lastMarkerCoords) {
      this.drawMarker(this.lastMarkerCoords);
    }

    return this.map;
  }

  setMap(mapInstance: L.Map) {
    this.map = mapInstance;
    if (this.lastMarkerCoords) {
      this.drawMarker(this.lastMarkerCoords);
    }
  }

  drawMarker(coords: L.LatLngExpression) {
    if (!this.map) return;

    if (this.marker) {
      this.map.removeLayer(this.marker);
    }

    this.marker = L.marker(coords).addTo(this.map);
  }

  updateMarker(lat: number, lng: number, zoom: number = 16) {
    if (!this.map || isNaN(lat) || isNaN(lng)) return;

    this.lastMarkerCoords = [lat, lng];
    this.map.invalidateSize();

    const safeZoom = zoom > 19 ? 16 : zoom;

    this.map.flyTo([lat, lng], safeZoom, {
      animate: true,
      duration: 1.5,
      easeLinearity: 0.25
    });

    this.drawMarker([lat, lng]);
  }

  setLayer(type: 'precipitation' | 'temperature' | 'wind') {
    if (!this.map) return;

    this.activeLayer.set(type);

    if (this.layerTile) {
      this.map.removeLayer(this.layerTile);
    }

    let variable = '';
    if (type === 'temperature') variable = 'temperature_2m';
    else if (type === 'precipitation') variable = 'precipitation';
    else if (type === 'wind') variable = 'wind_speed_10m';

    const url = `https://maps.open-meteo.com/v1/${type}/{z}/{x}/{y}.png?models=best_match&variable=${variable}`;

    this.layerTile = L.tileLayer(url, {
      opacity: 1.0,
      zIndex: 5000,
      pane: 'overlayPane',
      attribution: '© Open-Meteo'
    });

    this.layerTile.addTo(this.map);
    this.map.invalidateSize();
  }

  private fixDefaultIcon() {
    const iconDefault = L.icon({
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41]
    });
    L.Marker.prototype.options.icon = iconDefault;
  }

  setMarker(coords: L.LatLngExpression) {
    this.lastMarkerCoords = coords;
    if (this.map) {
      this.drawMarker(coords);
    }
  }

  getSavedMarker() {
    return this.lastMarkerCoords;
  }
}
