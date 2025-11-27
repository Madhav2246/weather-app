// src/components/ForecastCard.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { ForecastDay } from '../types';

type Props = {
  day: ForecastDay;
};

export default function ForecastCard({ day }: Props) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="bg-white/4 border border-white/7 rounded-2xl p-4 text-white/90 flex flex-col items-center gap-2"
    >
      <div className="text-sm font-medium">{new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}</div>
      <img src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`} alt="icon" className="w-16 h-16" />
      <div className="text-sm capitalize text-white/80">{day.description}</div>
      <div className="mt-2 flex gap-2 items-baseline">
        <div className="text-xl font-bold">{Math.round(day.temp_max)}°</div>
        <div className="text-sm text-white/60">{Math.round(day.temp_min)}°</div>
      </div>
    </motion.div>
  );
}
