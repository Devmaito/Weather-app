javascript
function getWeather() {
  fetch("https://api.openweathermap.org/data/2.5/weather?q=London&appid=a4e47ec4bf8dafa33d063515cac14d68")
    .then(res => res.json())
    .then(data => {
      document.getElementById("result").innerText =
        data.weather[0].description;
    });
}
