import { useState, useEffect } from "react";
import { fetchWeather } from "../API/Axios";
import Weathercard from "../Components/Weathercard";

const Weather = () => {
  const [city, setCity] = useState<string>("");
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string>("");
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");

  const getWeather = async () => {
    if (!city) return;
    try {
      const weatherData = await fetchWeather(city, unit);
      setData(weatherData);
      console.log(weatherData);
      
      setError("");
    } catch (error) {
      setData(null);
      setError("City Not Found");
    }
  };

  useEffect(() => {
    getWeather();
  }, [unit]);

  const toggleUnit = () => {
    setUnit(unit === "metric" ? "imperial" : "metric");
  };



  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center p-4">
      <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg max-w-md w-full p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Check the Weather Below
        </h2>

        <div className="flex flex-col gap-4">
          <input
            type="text"
            value={city}
            placeholder="Enter city name"
            onChange={(e) => setCity(e.target.value)}
            className="p-5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />

          <div className="flex gap-2">
            <button
              onClick={getWeather}
              className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Search
            </button>

            {data && (
                 <button
              onClick={toggleUnit}
              className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition"
            >
              Switch to {unit === "metric" ? "°F" : "°C"}
            </button>
            )}
           
          </div>

          {error && (
            <p className="text-red-600 font-medium text-center">{error}</p>
          )}

          {data?.weather?.length > 0 && (
            <Weathercard
              name={data.name}
              country={data.sys.country}
              desc={data.weather[0].description}
              temp={data.main.temp}
              humidity={data.main.humidity}
              unit ={unit}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Weather;
