async function getWeather() {
  const city = document.getElementById("city").value;
  const apiKey = "03ee63108c5a0ff4e52c30973bbbd698";

  if (!city) return;

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await res.json();

    if (data.cod !== 200) {
      document.getElementById("result").innerText = "City not found";
      return;
    }

    document.getElementById("result").innerHTML = `
      <h3>${data.name}</h3>
      <p>${data.main.temp}°C</p>
      <p>${data.weather[0].main}</p>
    `;
  } catch (err) {
    document.getElementById("result").innerText = "Error fetching data";
  }
}
