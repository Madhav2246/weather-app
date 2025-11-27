import React, { useState, useEffect } from 'react';
import {
  Search,
  Cloud,
  Droplets,
  Wind,
  Eye,
  Gauge,
  MapPin,
  Calendar
} from 'lucide-react';
import AnimatedBg from './components/AnimatedBg';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function WeatherApp() {
  const [city, setCity] = useState<string>('');
  const [currentWeather, setCurrentWeather] = useState<CurrentWeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [recentCities, setRecentCities] = useState<string[]>([]);

  // ------------------ INTERFACES ------------------
  interface WeatherMain {
    temp: number;
    humidity: number;
    pressure: number;
  }

  interface WeatherCondition {
    main: string;
    description: string;
    icon: string;
  }

  interface WindData {
    speed: number;
  }

  interface Sys {
    country: string;
  }

  interface CurrentWeatherData {
    name: string;
    sys: Sys;
    weather: WeatherCondition[];
    main: WeatherMain;
    wind: WindData;
    visibility: number;
  }

  interface ForecastDay {
    date: string;
    icon: string;
    description: string;
    temp_max: number;
    temp_min: number;
    humidity: number;
    wind_speed: number;
  }

  interface ForecastData {
    forecast: ForecastDay[];
  }

  // ------------------ RECENT CITIES ------------------
  useEffect(() => {
    const stored = localStorage.getItem('recentCities');
    if (stored) {
      setRecentCities(JSON.parse(stored));
    }
  }, []);

  const saveToRecent = (cityName: string): void => {
    const updated = [cityName, ...recentCities.filter(c => c !== cityName)].slice(0, 5);
    setRecentCities(updated);
    localStorage.setItem('recentCities', JSON.stringify(updated));
  };

  // ------------------ FETCH WEATHER ------------------
  const fetchWeather = async (searchCity: string): Promise<void> => {
    if (!searchCity.trim()) return;

    setLoading(true);
    setError('');

    try {
      const [currentRes, forecastRes] = await Promise.all([
        fetch(`${API_BASE_URL}/api/weather/current/${searchCity}`),
        fetch(`${API_BASE_URL}/api/weather/forecast/${searchCity}`)
      ]);

      if (!currentRes.ok || !forecastRes.ok) {
        throw new Error('City not found');
      }

      const currentData: CurrentWeatherData = await currentRes.json();
      const forecastData: ForecastData = await forecastRes.json();

      setCurrentWeather(currentData);
      setForecast(forecastData);
      saveToRecent(searchCity);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data');
      setCurrentWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (): void => {
    fetchWeather(city);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter') handleSearch();
  };

  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  // ------------------ UI ------------------
  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* WEATHER-REACTIVE DYNAMIC BACKGROUND */}
      <AnimatedBg condition={currentWeather?.weather[0]?.main} />

      {/* FOREGROUND CONTENT */}
      <div className="relative z-10 p-6 md:p-10 max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg">
            Weather Forecast
          </h1>
          <p className="text-white/90 text-lg mt-2">Get real-time accurate weather updates</p>
        </div>

        {/* SEARCH BAR */}
        <div className="mb-10">
          <div className="relative max-w-2xl mx-auto">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Search any city..."
              className="w-full px-6 py-4 pr-14 rounded-full text-lg shadow-xl focus:outline-none focus:ring-4 focus:ring-white/40 backdrop-blur bg-white/20 text-white placeholder-white/70"
            />
            <button
              onClick={handleSearch}
              disabled={loading}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full shadow-lg hover:scale-110 transition-all"
            >
              <Search size={22} />
            </button>
          </div>
        </div>

        {/* RECENT CITIES */}
        {recentCities.length > 0 && !currentWeather && (
          <div className="max-w-2xl mx-auto mb-8 bg-white/10 border border-white/20 backdrop-blur-md rounded-2xl p-4 text-white">
            <p className="text-sm mb-3">Recent Searches:</p>
            <div className="flex flex-wrap gap-2">
              {recentCities.map((c, i) => (
                <button
                  key={i}
                  onClick={() => fetchWeather(c)}
                  className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-full text-sm transition-all hover:scale-105"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div className="text-center text-white text-xl">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent mx-auto"></div>
            <p className="mt-4">Fetching weather...</p>
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="max-w-2xl mx-auto bg-red-500/90 text-white px-6 py-4 rounded-2xl shadow-xl">
            <p className="font-semibold">Error: {error}</p>
          </div>
        )}

        {/* CURRENT WEATHER */}
        {currentWeather && !loading && (
          <div className="animate-fade-in">
            <div className="bg-white/20 border border-white/30 backdrop-blur-xl rounded-3xl p-8 mb-8 shadow-2xl">

              {/* TOP AREA */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="text-white" size={24} />
                    <h2 className="text-4xl font-bold text-white">{currentWeather.name}</h2>
                    <span className="text-2xl text-white/80">{currentWeather.sys.country}</span>
                  </div>
                  <p className="text-white/90 text-lg capitalize">
                    {currentWeather.weather[0].description}
                  </p>
                </div>

                <img
                  src={`https://openweathermap.org/img/wn/${currentWeather.weather[0].icon}@4x.png`}
                  alt="weather icon"
                  className="w-32 drop-shadow-2xl"
                />
              </div>

              {/* TEMPERATURE */}
              <div className="flex items-end gap-2 mb-8">
                <span className="text-8xl font-bold text-white">
                  {Math.round(currentWeather.main.temp)}
                </span>
                <span className="text-5xl text-white/80 mb-4">°C</span>
              </div>

              {/* STATS GRID */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                
                {/* Humidity */}
                <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md">
                  <div className="flex items-center gap-2 mb-2">
                    <Droplets className="text-white" size={20} />
                    <span className="text-white/80 text-sm">Humidity</span>
                  </div>
                  <p className="text-2xl font-bold text-white">
                    {currentWeather.main.humidity}%
                  </p>
                </div>

                {/* Wind */}
                <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md">
                  <div className="flex items-center gap-2 mb-2">
                    <Wind className="text-white" size={20} />
                    <span className="text-white/80 text-sm">Wind</span>
                  </div>
                  <p className="text-2xl font-bold text-white">
                    {currentWeather.wind.speed} m/s
                  </p>
                </div>

                {/* Pressure */}
                <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md">
                  <div className="flex items-center gap-2 mb-2">
                    <Gauge className="text-white" size={20} />
                    <span className="text-white/80 text-sm">Pressure</span>
                  </div>
                  <p className="text-2xl font-bold text-white">
                    {currentWeather.main.pressure} hPa
                  </p>
                </div>

                {/* Visibility */}
                <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md">
                  <div className="flex items-center gap-2 mb-2">
                    <Eye className="text-white" size={20} />
                    <span className="text-white/80 text-sm">Visibility</span>
                  </div>
                  <p className="text-2xl font-bold text-white">
                    {(currentWeather.visibility / 1000).toFixed(1)} km
                  </p>
                </div>
              </div>
            </div>

            {/* FORECAST */}
            {forecast && (
              <div className="bg-white/20 border border-white/30 backdrop-blur-xl rounded-3xl p-8 shadow-2xl">
                <div className="flex items-center gap-2 mb-6">
                  <Calendar className="text-white" size={28} />
                  <h3 className="text-3xl font-bold text-white">5-Day Forecast</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  {forecast.forecast.map((day, idx) => (
                    <div
                      key={idx}
                      className="bg-white/10 p-6 rounded-2xl backdrop-blur-md hover:bg-white/20 transition hover:scale-105 cursor-pointer"
                    >
                      <p className="text-white font-semibold text-center mb-3">
                        {formatDate(day.date)}
                      </p>
                      <img
                        src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
                        alt="forecast icon"
                        className="w-16 mx-auto mb-2"
                      />
                      <p className="text-white/90 text-sm text-center capitalize mb-3">
                        {day.description}
                      </p>
                      <div className="flex justify-center gap-2 items-center">
                        <span className="text-white text-xl font-bold">
                          {Math.round(day.temp_max)}°
                        </span>
                        <span className="text-white/60 text-lg">
                          {Math.round(day.temp_min)}°
                        </span>
                      </div>

                      <div className="flex justify-center gap-4 mt-3 text-xs text-white/70">
                        <span className="flex items-center gap-1">
                          <Droplets size={14} /> {day.humidity}%
                        </span>
                        <span className="flex items-center gap-1">
                          <Wind size={14} /> {day.wind_speed.toFixed(1)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* EMPTY STATE */}
        {!currentWeather && !loading && !error && (
          <div className="text-center text-white mt-20">
            <Cloud size={80} className="mx-auto mb-6 opacity-80 animate-bounce" />
            <h3 className="text-3xl font-semibold mb-2">Search for a City</h3>
            <p className="text-white/80 text-lg">Enter a city name to begin</p>
          </div>
        )}

      </div>

      {/* ANIMATIONS */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
