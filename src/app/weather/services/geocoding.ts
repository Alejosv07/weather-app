import { Injectable, signal } from '@angular/core';
import { nominationApiResultReverse, nominationApiResultSearch } from '../interfaces/interface';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Geocoding {
  private baseUrl = 'https://nominatim.openstreetmap.org';
  private endpoints = {
    search: '/search',
    reverse: '/reverse'
  };

  localitationSearch = signal<nominationApiResultSearch[] | null>(null);
  localitationLatLon = signal<nominationApiResultReverse | null>(null);
  loading = signal(false);

  constructor(private http: HttpClient) { }
  loadByCity(cityInput: string) {
    this.loading.set(true);
    return this.http.get<nominationApiResultSearch[]>(this.baseUrl + this.endpoints.search, {
      params: {
        q: cityInput,
        format: "json"
      }
    });
  }

  loadByLatLong(lat: number, lon: number) {
    this.loading.set(true);
    return this.http.get<nominationApiResultReverse>(this.baseUrl + this.endpoints.reverse, {
      params: {
        lat: lat.toString(),
        lon: lon.toString(),
        format: "json"
      }
    });
  }
}
