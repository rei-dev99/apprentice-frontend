# データを取得できる

あなたがお住まいの地域の天気を表示する「天気予報アプリ」を作成しましょう。

## 1. API の選定

天気予報の API は複数あります。こだわりがなければ [OpenWeatherMap API](https://openweathermap.org/) を使用してください。他のものを使用しても構いません。

## 2. プロジェクトのセットアップ

Next.js プロジェクトを新規に作成するか、既存のプロジェクトに新しいページを追加してください。

## 3. 天気予報ページの作成

天気予報ページを作成してください。天気予報ページは以下のような構成になります。

```html
<div>
  <h1>お住まいの地域の天気</h1>
  <p>最高気温: 12°C</p>
</div>
```

## 4. API からデータを取得する

API からデータを取得して、天気予報ページに表示してください。その際に天気予報 API のライブラリが存在したとしても使用せず、直接 API を叩いてください。

## 5. 情報の追加

最高気温の他の天気情報も表示してください。

## 6. 動的レンダリング

都市名を入力するテキストボックスと、天気情報を取得するボタンを追加してください。ボタンをクリックすると、入力された都市名の天気情報を取得して表示してください。

HTML は以下を参考にしてください。

```html
<div>
  <input
    type="text"
    placeholder="都市名を入力"
  />
  <button>天気情報を取得する</button>

  <div>
    <h1>{都市名}の天気</h1>
    <p>最高気温: {気温}°C</p>
  </div>
</div>
```

完成コード
```tsx
"use client"

import { useState } from "react";

const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?";

async function getWeather(place: string) {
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

export default function weatherPage() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<any>(null);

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

鍵の置き場所
next.config.ts
```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  env: {
    NEXT_PUBLIC_OPENWEATHER_API_KEY: 'ここに鍵があります',
  },
};

export default nextConfig;
```
