import React from "react";
import { MapPin, Droplets, Wind, Gauge, Eye } from "lucide-react";
import { CurrentWeatherData } from "../types";
import MetricCard from "./MetricCard";

interface Props {
  data: CurrentWeatherData;
}

export default function WeatherCard({ data }: Props) {
  return (
    <div
      className="
      bg-white/10 backdrop-blur-xl 
      border border-white/10 
      shadow-xl rounded-3xl 
      p-8 text-left
      "
    >
      {/* Top: Location + Icon */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <MapPin size={24} className="text-white/90" />
            <h2 className="text-3xl font-bold text-white">
              {data.name} <span className="text-white/50 text-2xl">{data.sys.country}</span>
            </h2>
          </div>
          <p className="text-white/70 text-lg capitalize">
            {data.weather[0].description}
          </p>
        </div>

        <img
          src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`}
          alt="weather icon"
          className="w-28 h-28 drop-shadow-lg"
        />
      </div>

      {/* Temperature */}
      <div className="flex items-end gap-2 mb-10">
        <span className="text-8xl font-extrabold text-white">
          {Math.round(data.main.temp)}
        </span>
        <span className="text-4xl text-white/70 mb-3">°C</span>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard
          icon={<Droplets size={20} />}
          label="Humidity"
          value={`${data.main.humidity}%`}
        />

        <MetricCard
          icon={<Wind size={20} />}
          label="Wind Speed"
          value={`${data.wind.speed} m/s`}
        />

        <MetricCard
          icon={<Gauge size={20} />}
          label="Pressure"
          value={`${data.main.pressure} hPa`}
        />

        <MetricCard
          icon={<Eye size={20} />}
          label="Visibility"
          value={`${(data.visibility / 1000).toFixed(1)} km`}
        />
      </div>
    </div>
  );
}
