async function getWeather() {
    const location = document.getElementById('locationInput').value;
    const apiKey = '879df85d0fb44a28879133023251604';
    const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(location)}&aqi=yes`;

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('Location not found');

      const data = await response.json();
      const temp = data.current.temp_c;
      const condition = data.current.condition.text;
      document.getElementById('result').innerHTML = 
        `${data.location.name}, ${data.location.country}'
       <br>  Temperature: ${temp}°C<br>
         Condition: ${condition}`;
    } catch (error) {
      document.getElementById('result').innerText = 'Error: ' + error.message;
    }
  }
//   0fd236519b2a462db47b331b67c6b052 0fd236519b2a462db47b331b67c6b052
//https:newsapi.org/v2/everything?q=tesla&from=2025-03-16&sortBy=publishedAt&apiKey=0fd236519b2a462db47b331b67c6b052
  //http:api.weatherapi.com/v1/current.json?key=879df85d0fb44a28879133023251604&q=London&aqi=yes