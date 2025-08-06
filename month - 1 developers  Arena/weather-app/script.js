async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const apiKey = "YOUR_API_KEY"; // Get it from https://openweathermap.org/
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  const response = await fetch(url);
  const data = await response.json();

  if (data.cod === 200) {
    const result = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p>Temp: ${data.main.temp}°C</p>
      <p>Weather: ${data.weather[0].description}</p>
    `;
    document.getElementById("weatherResult").innerHTML = result;
  } else {
    document.getElementById("weatherResult").innerText = "City not found!";
  }
}
