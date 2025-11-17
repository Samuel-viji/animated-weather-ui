import { GoogleGenAI, Type } from "@google/genai";
import { Weather } from '../types';

const apiKey = import.meta.env.VITE_API_KEY;

if (!apiKey) {
    throw new Error("VITE_API_KEY environment variable is not set. Please check your .env file.");
}

const ai = new GoogleGenAI({ apiKey });

const forecastSchema = {
    type: Type.OBJECT,
    properties: {
        day: { type: Type.STRING, description: "Short day of the week, e.g., 'Mon', 'Tue'" },
        temp: { type: Type.NUMBER, description: "Forecasted temperature in Celsius." },
        main: { type: Type.STRING, description: "One of 'Clear', 'Clouds', 'Mist', 'Rain', 'Snow', 'Drizzle', 'Thunderstorm', 'Fog'" }
    },
    required: ["day", "temp", "main"]
};

const weatherResponseSchema = {
    type: Type.OBJECT,
    properties: {
        coord: { type: Type.OBJECT, properties: { lon: { type: Type.NUMBER }, lat: { type: Type.NUMBER } } },
        weather: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    id: { type: Type.INTEGER },
                    main: { type: Type.STRING, description: "One of 'Clear', 'Clouds', 'Mist', 'Rain', 'Snow', 'Drizzle', 'Thunderstorm', 'Fog'" },
                    description: { type: Type.STRING },
                    icon: { type: Type.STRING }
                }
            }
        },
        main: {
            type: Type.OBJECT,
            properties: {
                temp: { type: Type.NUMBER, description: "Temperature in Celsius." },
                feels_like: { type: Type.NUMBER },
                temp_min: { type: Type.NUMBER },
                temp_max: { type: Type.NUMBER },
                pressure: { type: Type.INTEGER },
                humidity: { type: Type.INTEGER }
            }
        },
        name: { type: Type.STRING },
        sys: {
            type: Type.OBJECT,
            properties: {
                country: { type: Type.STRING },
                sunrise: { type: Type.INTEGER },
                sunset: { type: Type.INTEGER }
            }
        },
        wind: {
            type: Type.OBJECT,
            properties: {
                speed: { type: Type.NUMBER },
                deg: { type: Type.NUMBER }
            }
        },
        forecast: {
            type: Type.ARRAY,
            description: "A 3-day weather forecast.",
            items: forecastSchema
        }
    },
     required: ["coord", "weather", "main", "name", "sys", "wind", "forecast"]
};

async function fetchWeatherData(prompt: string): Promise<Weather> {
    try {
        console.log("API Key present:", !!apiKey);
        console.log("Fetching weather with prompt:", prompt);
        
        const response = await ai.models.generateContent({
            model: "gemini-2.0-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: weatherResponseSchema,
            },
        });

        const jsonText = response.text.trim();
        const weatherData = JSON.parse(jsonText);
        
        const processWeatherCondition = (item: { main: string }) => {
            if (item.main === 'Fog') item.main = 'Mist';
            if (item.main === 'Drizzle') item.main = 'Rain';
            return item;
        }

        if (weatherData.weather && weatherData.weather[0]) {
            processWeatherCondition(weatherData.weather[0]);
        }
        if (weatherData.forecast && weatherData.forecast.length > 0) {
            weatherData.forecast.forEach(processWeatherCondition);
        }

        return weatherData as Weather;
    } catch (error) {
        console.error("Error fetching weather data from Gemini:", error);
        console.error("Error details:", error instanceof Error ? error.message : String(error));
        throw new Error("Failed to get weather data. The location might be invalid or the service is unavailable.");
    }
}

const getBasePrompt = (location: string) => `
  Get the current weather data and a 3-day forecast for ${location}.
  For the forecast, provide the short day of the week (e.g., 'Mon'), temperature, and main weather condition.
  Provide the output in JSON format matching the specified schema.
  The main weather condition for both current and forecast should be one of 'Clear', 'Clouds', 'Mist', or 'Rain' for this specific application's animation purposes, so pick the closest one if the actual weather is different (e.g., map 'Drizzle' to 'Rain', 'Fog' to 'Mist').
  Use Celsius for temperature.
`;

export const getWeatherByCity = (city: string): Promise<Weather> => {
    const prompt = getBasePrompt(`the city of ${city}`);
    return fetchWeatherData(prompt);
};

export const getWeatherByCoords = (lat: number, lon: number): Promise<Weather> => {
    const prompt = getBasePrompt(`the coordinates latitude ${lat} and longitude ${lon}`);
    return fetchWeatherData(prompt);
};