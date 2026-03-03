const inputSearch = document.querySelector('.search input');
const searchButton = document.querySelector('.search button');
const weather = document.querySelector('.weather');
const error = document.querySelector('.error');
const weatherIcon = document.querySelector('.weather-icon img');

async function checkWeather(city) {
    const apiKey = '59a07123332cb49c0ba8d143b3fb20cc';
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

    const response = await fetch(apiUrl);
    const data = await response.json();

    console.log(data);
    updateUI(data);
}

function updateUI(data){
    document.querySelector('.city').innerText = data.name;
    document.querySelector('.temperature').innerText = Math.round(data.main.temp - 273.15) + '°C';
    document.querySelector('.humidity span').innerText = data.main.humidity + '%';
    document.querySelector('.wind-speed').innerText = data.wind.speed + ' km/h';
    document.querySelector('.time').innerText = new Date().toLocaleTimeString();

    const weatherIcons = {
        'Clouds': 'img/clouds.png',
        'Clear': 'img/clear.png',
        'Rain': 'img/rain.png',
        'Drizzle': 'img/drizzle.png',
        'Mist': 'img/mist.png',
        'Snow': 'img/snow.png',
        'Thunderstorm': 'img/thunderstorm.png',
        'Haze': 'img/haze.png',
        'Fog': 'img/fog.png',
        'Smoke': 'img/smoke.png',
        'Dust': 'img/dust.png',
        'Ash': 'img/ash.png',
        'Squall': 'img/squall.png'
    }

     const weatherCondition = data.weather[0].main;
     weatherIcon.src = weatherIcons[weatherCondition] || 'img/default.png';
     weather.style.display = 'block';
     error.style.display = 'none';

     console.log(data.weather[0].main);
}


searchButton.addEventListener('click', () => {
    checkWeather(inputSearch.value);
});