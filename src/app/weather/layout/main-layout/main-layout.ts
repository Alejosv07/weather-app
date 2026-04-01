import { Component, inject } from '@angular/core';
import { Sidebar } from "../../component/sidebar/sidebar";
import { RouterOutlet } from '@angular/router';
import { Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { NgClass } from '@angular/common';
import { WeatherService } from '../../services/wheater-services';
import { Loading } from '../../../shared/component/loading/loading';
import { GeolocationService } from '../../services/geolocation';
import { SidebarMobil } from "../../component/sidebar-mobil/sidebar-mobil";
import { DetectionScreen } from '../../services/detection-screen';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [Sidebar, RouterOutlet, NgClass, Loading, SidebarMobil],
  templateUrl: './main-layout.html',
  styles: ``,
})
export class MainLayout {
  private geoService = inject(GeolocationService);
  public weatherService = inject(WeatherService);
  public dScreen = inject(DetectionScreen);

  weather = this.weatherService.weather;
  layoutClass = 'p-4 md:p-8';

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
  ) {}

  ngOnInit() {
    this.geoService.getLocation().subscribe(coords => {
      this.weatherService.loadWeather(coords.lat, coords.lng);
    });

    this.updateLayoutClass();

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updateLayoutClass();
      });
  }

  private updateLayoutClass() {
    let route = this.activatedRoute;

    while (route.firstChild) {
      route = route.firstChild;
    }

    this.layoutClass =
      route.snapshot.data['layoutClass'] ??
      this.activatedRoute.snapshot.data['layoutClass'] ??
      'p-4 md:p-8';
  }
}
