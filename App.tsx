import React, { useState, useEffect, useCallback } from 'react';
import { Weather, WeatherCondition } from './types';
import { getWeatherByCity, getWeatherByCoords } from './services/geminiService';
import AnimatedBackground from './components/AnimatedBackground';
import WeatherCard from './components/WeatherCard';
import { SearchIcon, LoaderIcon, LocationIcon } from './components/Icons';

export default function App() {
  const [weatherData, setWeatherData] = useState<Weather | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [city, setCity] = useState<string>('');
  const [weatherCondition, setWeatherCondition] = useState<WeatherCondition>(WeatherCondition.CLEAR);

  const fetchWeather = useCallback(async (location: { city?: string; lat?: number; lon?: number }) => {
    setLoading(true);
    setError(null);
    setWeatherData(null);
    try {
      let data;
      if (location.city) {
        data = await getWeatherByCity(location.city);
      } else if (location.lat !== undefined && location.lon !== undefined) {
        data = await getWeatherByCoords(location.lat, location.lon);
      } else {
        throw new Error('Please provide a location.');
      }
      
      if (data && data.weather && data.weather.length > 0) {
        setWeatherData(data);
        const mainCondition = data.weather[0].main;
        if (Object.values(WeatherCondition).includes(mainCondition as WeatherCondition)) {
          setWeatherCondition(mainCondition as WeatherCondition);
        } else {
          // Default to clear if condition is not one of the animated ones
          setWeatherCondition(WeatherCondition.CLEAR);
        }
      } else {
        throw new Error('Could not fetch weather data. Please try a different location.');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      console.error(err);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleGeolocation = useCallback(() => {
    if (navigator.geolocation) {
        setLoading(true);
        setError("Getting your location...");
        navigator.geolocation.getCurrentPosition(
            (position) => {
                fetchWeather({ lat: position.coords.latitude, lon: position.coords.longitude });
            },
            (err) => {
                console.error("Geolocation error:", err);
                setError('Could not get your location. Please search for a city.');
                setLoading(false);
                fetchWeather({city: 'New York'}); // fallback
            }
        );
    } else {
        setError('Geolocation is not supported by your browser.');
        setLoading(false);
        fetchWeather({city: 'New York'}); // fallback
    }
  }, [fetchWeather]);

  useEffect(() => {
    handleGeolocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (city.trim()) {
      fetchWeather({ city: city.trim() });
    }
  };

  return (
    <main className="relative h-screen w-screen overflow-hidden text-white bg-black">
      <AnimatedBackground condition={weatherCondition} />
      
      <div className="relative z-10 flex flex-col items-center justify-center h-full p-4 md:p-8 transition-opacity duration-500">
        <div className="w-full max-w-sm mx-auto mb-8">
          <form onSubmit={handleSearch} className="flex items-center gap-2 bg-[#3a415a]/80 p-2 rounded-full shadow-[inset_4px_4px_8px_#2d3245,inset_-4px_-4px_8px_#47506f]">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Search for a city..."
              className="w-full bg-transparent focus:outline-none px-4 py-1.5 placeholder-white/60"
            />
            <button type="button" onClick={handleGeolocation} className="p-2 rounded-full hover:bg-white/10 transition-colors" aria-label="Use current location">
              <LocationIcon />
            </button>
            <button type="submit" className="bg-[#5C6784] hover:bg-[#6C7593] transition-colors p-2.5 rounded-full shadow-[4px_4px_8px_#2d3245,-4px_-4px_8px_#47506f]" aria-label="Search">
              <SearchIcon />
            </button>
          </form>
        </div>

        <div className="flex-grow flex items-center justify-center w-full">
          {loading && (
            <div className="text-center">
              <LoaderIcon />
              <p className="mt-4 text-lg">{error || 'Fetching weather data...'}</p>
            </div>
          )}
          {error && !loading && (
             <div className="text-center bg-red-900/50 p-6 rounded-2xl border border-red-500/50">
                <h2 className="text-2xl font-bold mb-2">Error</h2>
                <p>{error}</p>
             </div>
          )}
          {!loading && weatherData && (
            <WeatherCard data={weatherData} />
          )}
        </div>
      </div>
    </main>
  );
}