const apiKey = "a4f19b1a009643e383395054250107"; 

const findBtn = document.querySelector('.find-btn');
const locationInput = document.querySelector('.location-input');

findBtn.addEventListener('click', async () => {
  const location = locationInput.value.trim();
  if (!location) return;

  try {
    const response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${location}&days=3&aqi=no&alerts=no`);
    const data = await response.json();

    // تحديث معلومات اليوم
    const today = data.forecast.forecastday[0];
    document.getElementById('city-name').textContent = data.location.name;
    document.getElementById('today-temp').textContent = `${data.current.temp_c}°C`;
    document.getElementById('today-desc').textContent = today.day.condition.text;
    document.getElementById('humidity').textContent = `${today.day.avghumidity}%`;
    document.getElementById('wind').textContent = `${today.day.maxwind_kph}km/h`;
    document.getElementById('direction').textContent = today.hour[12].wind_dir;
    document.querySelector(".weather-card img").src = "https:" + today.day.condition.icon;

    // تحديد اليوم والتاريخ
    const todayDate = new Date(today.date);
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    document.getElementById('today-day').textContent = days[todayDate.getDay()];
    document.getElementById('today-date').textContent = `${todayDate.getDate()} ${todayDate.toLocaleString('default', { month: 'long' })}`;

    // اليوم الثاني
    const day2 = data.forecast.forecastday[1];
    const day2Date = new Date(day2.date);
    document.getElementById('next-day-1').textContent = days[day2Date.getDay()];
    document.getElementById('next1-max').textContent = `${day2.day.maxtemp_c}°C`;
    document.getElementById('next1-min').textContent = `${day2.day.mintemp_c}°C`;
    document.getElementById('next1-desc').textContent = day2.day.condition.text;
    document.querySelectorAll(".weather-card img")[1].src = "https:" + day2.day.condition.icon;

    // اليوم الثالث
    const day3 = data.forecast.forecastday[2];
    const day3Date = new Date(day3.date);
    document.getElementById('next-day-2').textContent = days[day3Date.getDay()];
    document.getElementById('next2-max').textContent = `${day3.day.maxtemp_c}°C`;
    document.getElementById('next2-min').textContent = `${day3.day.mintemp_c}°C`;
    document.getElementById('next2-desc').textContent = day3.day.condition.text;
    document.querySelectorAll(".weather-card img")[2].src = "https:" + day3.day.condition.icon;

  } catch (error) {
    alert('❌ Failed to fetch weather data. Check the city name or API key.');
    console.error(error);
  }
});
