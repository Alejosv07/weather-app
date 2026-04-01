import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { apiResult, AQIResult } from '../interfaces/interface';
import { Geocoding } from './geocoding';
@Injectable({
  providedIn: 'root'
})
export class WeatherService {

  private baseUrl = 'https://api.open-meteo.com/v1/forecast';

  weather = signal<apiResult | null>(null);
  airQuality = signal<number | null>(null);
  loading = signal(false);
  displayName = signal("");
  geocode = inject(Geocoding);
  selectedCoords = signal<{ lat: number, lon: number } | null>(null);

  constructor(private http: HttpClient) { }

  loadWeather(lat: number, lng: number) {
    this.selectedCoords.set({ lat: lat, lon: lng });
    this.loading.set(true);

    this.http.get<apiResult>(this.baseUrl, {
      params: {
        latitude: lat,
        longitude: lng,
        current: "temperature_2m,weathercode,wind_speed_10m,relative_humidity_2m,apparent_temperature,pressure_msl,visibility,uv_index",
        daily: 'temperature_2m_max,temperature_2m_min,weathercode,sunrise,sunset,uv_index_max',
        hourly: 'temperature_2m,precipitation_probability',
        timezone: 'auto'
      }
    }).subscribe({
      next: (data) => {
        this.weather.set(data);
        this.loading.set(false);
        this.geocode.loadByLatLong(lat, lng).subscribe({
          next: (city) => {

            this.displayName.set(city.display_name!);
          }
        });
        this.loadAirQuality(lat, lng).subscribe(res => {
          this.airQuality.set(res.current.european_aqi);
        });
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }


  loadAirQuality(lat: number, lng: number) {
    return this.http.get<AQIResult>(
      'https://air-quality-api.open-meteo.com/v1/air-quality',
      {
        params: {
          latitude: lat,
          longitude: lng,
          current: 'european_aqi'
        }
      }
    );
  }

  getforecast() {
    const w = this.weather();

    if (!w) return [];

    return w.daily.time.slice(1, 6).map((date, i) => ({
      date,
      max: w.daily.temperature_2m_max[i + 1],
      code: w.daily.weathercode[i + 1]
    }));
  }

  getHourlyForecast() {
    const w = this.weather();
    if (!w) return [];

    return w.hourly.time.slice(0, 24).map((time, i) => ({
      time,
      temp: w.hourly.temperature_2m[i],
      precip: w.hourly.precipitation_probability[i]
    }));
  }

  formatHour(date: string): string {
    const d = new Date(date);
    return d.toLocaleTimeString('en-US', {
      hour: 'numeric',
      hour12: true
    });
  }

  getBarHeight(temp: number): string {
    const min = 10;
    const max = 40;

    const percent = ((temp - min) / (max - min)) * 100;

    return Math.max(10, percent) + '%';
  }

  getWeatherDescription(code: number): string {
    const map: Record<number, string> = {
      0: 'Clear Sky',
      1: 'Mainly Clear',
      2: 'Partly Cloudy',
      3: 'Overcast',
      45: 'Fog',
      48: 'Depositing Rime Fog',
      51: 'Light Drizzle',
      53: 'Moderate Drizzle',
      55: 'Dense Drizzle',
      61: 'Slight Rain',
      63: 'Moderate Rain',
      65: 'Heavy Rain',
      71: 'Slight Snow',
      73: 'Moderate Snow',
      75: 'Heavy Snow',
      80: 'Rain Showers',
      95: 'Thunderstorm'
    };

    return map[code] || 'Unknown';
  }

  getUVLabel(uv: number): string {
    if (uv < 3) return 'Low';
    if (uv < 6) return 'Moderate';
    if (uv < 8) return 'High';
    if (uv < 11) return 'Very High';
    return 'Extreme';
  }

  getVisibilityKm(v: number): string {
    return (v / 1000).toFixed(1) + ' km';
  }

  getVisibilityLabel(v: number): string {
    if (v > 20000) return 'Very Clear';
    if (v > 10000) return 'Clear';
    if (v > 5000) return 'Moderate';
    return 'Low Visibility';
  }

  getPressureLabel(p: number): string {
    if (p < 1000) return 'Low';
    if (p > 1020) return 'High';
    return 'Normal';
  }

  getFeelsLikeLabel(temp: number, feels: number, humidity: number): string {

    const diff = feels - temp;

    if (humidity > 70 && diff > 1) return 'Humidity effect';
    if (diff > 2) return 'Feels hotter';
    if (diff < -2) return 'Feels cooler';

    return 'Comfortable';
  }

  getWeatherIcon(code: number, temp: number): string {

    if (code >= 95) return 'thunderstorm';
    if (code >= 61) return 'rainy';
    if (code === 3) return 'cloud';
    if (code === 2) return 'partly_cloudy_day';
    if (code === 1) return 'wb_cloudy';

    if (code === 0) {
      if (temp >= 30) return 'wb_sunny';
      if (temp >= 20) return 'sunny';
      if (temp >= 10) return 'wb_twilight';
      return 'ac_unit';
    }

    return 'help';
  }

  getFormatDate(dateInput: string): string {

    const fecha = new Date(dateInput);


    const opciones: Intl.DateTimeFormatOptions = {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZoneName: 'short'
    };

    const formateador = new Intl.DateTimeFormat('en-US', opciones);
    return formateador.format(fecha);

  }

  formatDay(date: string): string {
    const d = new Date(date + 'T12:00:00')
    return d.toLocaleDateString('en-US', {
      weekday: 'short',
      day: 'numeric',
      month: 'short'
    });
  }

  getIconColor(code: number): string {
    if (code >= 61) return 'text-primary';
    if (code === 3) return 'text-slate-400';
    return 'text-yellow-500';
  }

  getDetailedForecast() {
    const w = this.weather();
    if (!w) return [];

    return w.daily.time
      .map((date, i) => ({
        date,
        max: w.daily.temperature_2m_max[i],
        min: w.daily.temperature_2m_min[i],
        code: w.daily.weathercode[i],
        uv: w.daily.uv_index_max[i],
        sunrise: w.daily.sunrise[i],
        sunset: w.daily.sunset[i]
      }))
      .slice(1, 8);
  }

  formatDateShort(date: string): string {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  }

  formatDayName(date: string): string {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long'
    });
  }

  formatTime(date: string): string {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit'
    });
  }

  getMoonPhase(date: Date): { name: string; icon: string; illumination: number } {

    const lp = 2551443; // ciclo lunar en segundos
    const now = date.getTime() / 1000;
    const new_moon = new Date(1970, 0, 7, 20, 35, 0).getTime() / 1000;
    const phase = ((now - new_moon) % lp) / lp;

    let name = '';
    let icon = 'brightness_3';
    let illumination = Math.round(phase * 100);

    if (phase < 0.03 || phase > 0.97) {
      name = 'New Moon';
      icon = 'brightness_2';
    } else if (phase < 0.25) {
      name = 'Waxing Crescent';
      icon = 'brightness_3';
    } else if (phase < 0.27) {
      name = 'First Quarter';
      icon = 'brightness_4';
    } else if (phase < 0.5) {
      name = 'Waxing Gibbous';
      icon = 'brightness_5';
    } else if (phase < 0.53) {
      name = 'Full Moon';
      icon = 'brightness_7';
    } else if (phase < 0.75) {
      name = 'Waning Gibbous';
      icon = 'brightness_6';
    } else if (phase < 0.77) {
      name = 'Last Quarter';
      icon = 'brightness_4';
    } else {
      name = 'Waning Crescent';
      icon = 'brightness_3';
    }

    return { name, icon, illumination };
  }

  getAQILabel(aqi: number): string {
    if (aqi <= 20) return 'Good';
    if (aqi <= 40) return 'Fair';
    if (aqi <= 60) return 'Moderate';
    if (aqi <= 80) return 'Poor';
    if (aqi <= 100) return 'Very Poor';
    return 'Extremely Poor';
  }

  getAQIColor(aqi: number): string {
    if (aqi <= 20) return 'text-green-500';
    if (aqi <= 40) return 'text-lime-500';
    if (aqi <= 60) return 'text-yellow-500';
    if (aqi <= 80) return 'text-orange-500';
    return 'text-red-500';
  }

  getTodayDate(): string {
    return new Date().toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short'
    });
  }

}
