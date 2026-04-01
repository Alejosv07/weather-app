import { Component, ElementRef, inject, signal, ViewChild } from '@angular/core';
import { Subject, debounceTime, distinctUntilChanged, switchMap, of } from 'rxjs';
import { Geocoding } from '../../../weather/services/geocoding';
import { nominationApiResultSearch } from '../../../weather/interfaces/interface';
import { WeatherService } from '../../../weather/services/wheater-services';
import { GeolocationService } from '../../../weather/services/geolocation';

@Component({
  selector: 'app-search-input',
  imports: [],
  templateUrl: './search-input.html'
})
export class SearchInput {
  private searchSubject = new Subject<string>();
  private geoCode = inject(Geocoding);
  private weatherService = inject(WeatherService);
  private location = inject(GeolocationService);

  public loading = this.geoCode.loading;
  public localitationSearch = this.geoCode.localitationSearch;
  weather = this.weatherService.weather;

  @ViewChild('inputText') inputReferencia!: ElementRef<HTMLInputElement>;

  constructor() {
    this.searchSubject.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap(city => {
        if (city.length < 3) {
          this.localitationSearch.set(null);
          return of(null);
        }

        return this.geoCode.loadByCity(city);
      })
    ).subscribe({
      next: (data) => {
        if (data) {
          this.localitationSearch.set(data as nominationApiResultSearch[]);
        }
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  onKeyUp(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchSubject.next(value);
  }

  selectCity(item: any) {

    this.geoCode.localitationSearch.set(null);
    this.inputReferencia.nativeElement.value = item.display_name;
    this.weatherService.loadWeather(item.lat,item.lon);

  }

  localitationLocal (){
    this.location.getLocation().subscribe({
      next: (location)=>{
        this.weatherService.loadWeather(location.lat,location.lng);
      }
    });
  }
}
