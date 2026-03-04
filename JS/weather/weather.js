const apiKey = "95852808deca52d2bc5080b1a3c9b7dd";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?";

async function openWeather(latitude, longitude) {
  const url = `${apiUrl}lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric&lang=ja`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("取得失敗");
  }

  const data = await response.json();
  return data;
}

// フォームから緯度経度をイベントで取得
async function getLatitudeLongitude(event) {
  event.preventDefault();

  // 要素の取得
  const latitudeInput = document.getElementById("latitude");
  const longitudeInput = document.getElementById("longitude");
  const weatherResult = document.getElementById("weatherResult");

  weatherResult.innerHTML = ""

  // 要素の作成
  const tmpP = document.createElement("p");
  const weatherP = document.createElement("p");

  try {
    const data = await openWeather(
      latitudeInput.value,
      longitudeInput.value
    );

    weatherP.innerHTML = `天気: ${data.weather[0].description}`
    tmpP.innerHTML = `気温: ${data.main.temp}℃`;

  } catch (error) {
    weatherP.innerHTML = `天気情報の取得に失敗しました。`
    tmpP.innerHTML = "気温情報の取得に失敗しました。";
  }

  weatherResult.append(tmpP, weatherP)

  // 緯度軽度の値を空にする
  latitudeInput.value = ''
  longitudeInput.value = ''
}

// weatherForm取得
const weatherForm = document.getElementById('weatherForm');
// submitイベント実行
weatherForm.addEventListener('submit', getLatitudeLongitude)
