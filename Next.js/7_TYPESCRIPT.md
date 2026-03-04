# TypeScript を使うことができる

## 1. Next.js との連携

Next.js のアプリを TypeScript と連携させ、今まで書いてきた Next.js のコードを TypeScript 版に書き換えてください。

```ts
export type WeatherResponse = {
  name: string,
  weather: {
    description: string;
  }[];
  main: {
    temp_max: number;
    temp_min: number;
  };
};
```

```tsx
"use client";

import { useState } from "react";
import { WeatherResponse } from "../../../types/weather";

const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?";

async function getWeather(place: string): Promise<WeatherResponse | null> {
  const url = `${apiUrl}q=${place}&units=metric&lang=ja&appid=${apiKey}`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("データ取得エラー");
    }
    return response.json();
  } catch (error) {
    console.log("エラーが発生しました:", error);
    return null;
  }
}

export default function WeatherPage() {
  const [city, setCity] = useState<string>("");
  const [weather, setWeather] = useState<WeatherResponse | null>(null);

  const fetchWeather = async () => {
    const data = await getWeather(city);
    if (data) {
      setWeather(data);
    }
  };

  return (
    <div className="bg-orange-100 h-screen flex flex-col justify-center items-center">
      <div className="p-8 bg-orange-300 rounded-lg ">
        <div className="flex flex-col mb-8">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="都市名を入力"
            className="bg-white p-1"
          />
          <button
            onClick={fetchWeather}
            type="button"
            className="mt-4 p-3 bg-orange-700 text-white rounded-2xl hover:text-orange-700 hover:bg-white transition delay-50 duration-200 ease-in-out"
            >
              天気情報を取得する
          </button>
        </div>

        {weather && (
          <>
            <h1>{weather.name}の天気</h1>
            <p>天気：{weather.weather[0].description}</p>
            <p>最高気温: {weather.main.temp_max}°C</p>
            <p>最低気温: {weather.main.temp_min}°C</p>
          </>
        )}
      </div>
    </div>
  );
}
```