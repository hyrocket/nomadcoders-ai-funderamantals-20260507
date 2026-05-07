const weather = document.querySelector("#weather span:first-child");
const city = document.querySelector("#weather span:last-child");

const API_KEY = "fcaa6b955420a7009a3409cc7ccfc51e"; 

function onGeoOk(position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=kr`;
  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      city.innerText = data.name;
      weather.innerText = `${data.weather[0].description} / ${Math.round(data.main.temp)}°C`;
    });
}

function onGeoError() {
  alert("위치를 찾을 수 없어요. 날씨 정보를 가져올 수 없습니다.");
}

navigator.geolocation.getCurrentPosition(onGeoOk, onGeoError);