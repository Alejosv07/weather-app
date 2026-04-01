export interface apiResult {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current_units: CurrentUnits;
  current: Current;
  daily_units: DailyUnits;
  daily: Daily;
  hourly: Hourly;
}

export interface Current {
  time: string;
  interval: number;
  temperature_2m: number;
  weathercode: number;
  wind_speed_10m: number;
  relative_humidity_2m: number;
  apparent_temperature: number;
  pressure_msl: number;
  visibility: number;
  uv_index: number;
}

export interface CurrentUnits {
  time: string;
  interval: string;
  temperature_2m: string;
  weathercode: string;
  wind_speed_10m: string;
}

export interface Daily {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  weathercode: number[];
  sunrise: string[];
  sunset: string[];
  uv_index_max: number[];
}

export interface DailyUnits {
  time: string;
  temperature_2m_max: string;
  temperature_2m_min: string;
  weathercode: string;
}

export interface Hourly {
  time: string[];
  temperature_2m: number[];
  precipitation_probability: number[];
}

export interface nominationApiResultSearch {
  place_id: number;
  licence: string;
  osm_type: string;
  osm_id: number;
  lat: string;
  lon: string;
  class: string;
  type: string;
  place_rank: number;
  importance: number;
  addresstype: string;
  name: string;
  display_name: string;
  boundingbox: string[];
}


export interface nominationApiResultReverse {
  address: Address;
  display_name?: string;
}

export interface Address {
  road?: string;
  neighbourhood?: string;
  suburb?: string;
  city_district?: string;
  municipality?: string;
  district?: string;
  city?: string;
  county?: string;
  state?: string;
  postcode?: string;
  country?: string;
  country_code?: string;
  [key: string]: any;
}


export interface AQIResult {
  current: Current;
}

export interface Current {
  european_aqi: number;
}
