// src/types.ts
export interface WeatherMain {
  temp: number;
  humidity: number;
  pressure: number;
}

export interface WeatherCondition {
  main: string;
  description: string;
  icon: string;
}

export interface WindData {
  speed: number;
}

export interface Sys {
  country: string;
}

export interface CurrentWeatherData {
  name: string;
  sys: Sys;
  weather: WeatherCondition[];
  main: WeatherMain;
  wind: WindData;
  visibility: number;
}

export interface ForecastDay {
  date: string;
  icon: string;
  description: string;
  temp_max: number;
  temp_min: number;
  humidity: number;
  wind_speed: number;
}

export interface ForecastData {
  forecast: ForecastDay[];
}
