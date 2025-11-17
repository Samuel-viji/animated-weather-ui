import React from 'react';
import { Weather } from '../types';
import { WeatherIcon } from './Icons';

interface WeatherCardProps {
  data: Weather;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ data }) => {
  const { name, main, weather, wind, forecast } = data;

  return (
    <div className="w-full max-w-sm rounded-[40px] p-6 md:p-8 text-white bg-[#5C6784] shadow-[12px_12px_24px_#4d566f,-12px_-12px_24px_#6b7899]">
      <div className="w-40 h-28 md:w-48 md:h-32 mx-auto -mt-16 md:-mt-20">
        <WeatherIcon condition={weather[0].main} description={weather[0].description} isLarge={true} />
      </div>

      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold">{name}</h1>
        <p className="text-white/80 capitalize">{weather[0].description}</p>
      </div>

      <div className="flex items-center justify-center gap-6 my-6 text-center">
        <div className="text-6xl md:text-7xl font-bold">
          {Math.round(main.temp)}°
        </div>
        <div className="w-px h-20 bg-white/20"></div>
        <div className="text-left space-y-2">
          <div>
            <p className="text-xs text-white/70 tracking-wider">WIND</p>
            <p className="font-semibold">{wind.speed.toFixed(1)} m/s</p>
          </div>
          <div>
            <p className="text-xs text-white/70 tracking-wider">HUMIDITY</p>
            <p className="font-semibold">{main.humidity}%</p>
          </div>
        </div>
      </div>

      <div className="flex justify-between gap-2 md:gap-3">
        {forecast && forecast.slice(0, 3).map((day, index) => (
          <div 
            key={index} 
            className="flex-1 text-center rounded-2xl p-3 bg-[#5C6784] shadow-[inset_6px_6px_12px_#4d566f,inset_-6px_-6px_12px_#6b7899]"
          >
            <p className="font-semibold text-sm">{day.day}</p>
            <div className="w-12 h-10 mx-auto my-1">
              <WeatherIcon condition={day.main} />
            </div>
            <p className="font-bold">{Math.round(day.temp)}°</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherCard;