import { Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GeolocationService {

  public latLocal = signal<number>(0);
  public lngLocal = signal<number>(0);

  getLocation(): Observable<{ lat: number; lng: number }> {
    return new Observable(observer => {

      if (!navigator.geolocation) {
        observer.error('Geolocation not supported');
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          observer.next({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          observer.complete();
          this.latLocal.set(position.coords.latitude);
          this.lngLocal.set(position.coords.longitude);
        },
        (error) => observer.error(error)
      );

    });
  }

  formatCoords(): string {
    const latDir = this.latLocal() >= 0 ? 'N' : 'S';
    const lngDir = this.lngLocal() >= 0 ? 'E' : 'W';

    const latFormatted = Math.abs(this.latLocal()).toFixed(2);
    const lngFormatted = Math.abs(this.lngLocal()).toFixed(2);

    return `${latFormatted}°${latDir}, ${lngFormatted}°${lngDir}`;
  }
}
