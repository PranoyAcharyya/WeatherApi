import React from "react";

interface WeathercardProps {
  name: string;
  desc: string;
  temp: number;
  humidity: number;
  country: string;
  unit:string;
}

const Weathercard: React.FC<WeathercardProps> = ({
  name,
  desc,
  temp,
  humidity,
  country,
  unit
}) => {
  return (
    <div className="bg-white/90 backdrop-blur-md rounded-xl shadow-md p-8 mt-4 flex flex-col items-center text-center transition-transform transform">
      <h3 className="text-xl font-bold text-gray-800 mb-2">{name} , {country}</h3>
      <p className="text-gray-600 capitalize mb-2">{desc}</p>
      <p className="text-gray-700 font-semibold mb-1">
        Temp: {temp}{unit === "metric" ? "°F" : "°C"}
      </p>
      <p className="text-gray-700 font-semibold mb-1">Humidity: {humidity}%</p>
    </div>
  );
};

export default Weathercard;
