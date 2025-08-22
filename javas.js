async function getWeather() {
  const city = document.getElementById("search").value; // city from input
  const url = 'https://weatherapi-com.p.rapidapi.com/current.json?q=' + city;

  const options = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': 'c6984c086bmshdacebde403e9542p124647jsn1f64f8bb5400',
      'x-rapidapi-host': 'weatherapi-com.p.rapidapi.com'
    }
  };

  try {
    const response = await fetch(url, options);
    const data = await response.json();

    console.log(data); // check the exact response

    // update values in HTML (fixed)
    document.getElementById("temp").innerHTML =
      data.current.temp_c + " <sup>°C</sup>";
    document.getElementById("ws").innerText =
      data.current.wind_kph + " km/h";
    document.getElementById("hmdt").innerText =
      data.current.humidity + " %";

  } catch (error) {
    console.error("API Error:", error);
    alert("Could not fetch weather. Try another city.");
  }
}
