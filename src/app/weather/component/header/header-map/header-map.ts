import { Component, inject } from '@angular/core';
import { SearchInput } from "../../../../shared/component/search-input/search-input";
import { WeatherService } from '../../../services/wheater-services';

@Component({
  selector: 'app-header-map',
  imports: [SearchInput],
  templateUrl: './header-map.html',
  styles: ``,
})
export class HeaderMap {
  weatherService = inject(WeatherService);

  async shareMap() {
    const coords = this.weatherService.selectedCoords();
    const locationName = this.weatherService.displayName() || 'esta ubicación';

    const mapUrl = coords
      ? `https://www.google.com/maps?q=${coords.lat},${coords.lon}`
      : window.location.href;

    const shareData = {
      title: 'Clima en ' + locationName,
      text: `¡Mira el clima y la ubicación de ${locationName} en tiempo real!`,
      url: mapUrl
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
        alert('Enlace copiado al portapapeles (Tu navegador no soporta compartir directamente)');
      }
    } catch (err) {
      console.log('Error al compartir:', err);
    }
  }
}
