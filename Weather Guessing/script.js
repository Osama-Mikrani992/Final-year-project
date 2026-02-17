const cityInput = document.getElementById('cityInput');
const loadingDiv = document.getElementById('loading');
const weatherResultDiv = document.getElementById('weatherResult');
const errorMessageDiv = document.getElementById('errorMessage');

// Store current weather data for refresh
let lastSearchCity = null;

// Enhanced weather codes mapping with emojis
const weatherDescriptions = {
    0: '☀️ Clear Sky',
    1: '🌤️ Mainly Clear',
    2: '⛅ Partly Cloudy',
    3: '☁️ Overcast',
    45: '🌫️ Foggy',
    48: '🌫️ Rime Fog',
    51: '🌧️ Light Drizzle',
    53: '🌧️ Moderate Drizzle',
    55: '🌧️ Dense Drizzle',
    61: '🌧️ Slight Rain',
    63: '🌧️ Moderate Rain',
    65: '🌧️ Heavy Rain',
    71: '❄️ Slight Snow',
    73: '❄️ Moderate Snow',
    75: '❄️ Heavy Snow',
    77: '❄️ Snow Grains',
    80: '🌧️ Rain Showers',
    81: '🌧️ Heavy Showers',
    82: '🌧️ Violent Showers',
    85: '❄️ Snow Showers',
    86: '❄️ Heavy Snow Showers',
    95: '⛈️ Thunderstorm',
    96: '⛈️ Thunderstorm with Hail',
    99: '⛈️ Violent Thunderstorm'
};

// Get weather icon emoji
function getWeatherIcon(code) {
    return weatherDescriptions[code]?.split(' ')[0] || '🌤️';
}

// Search weather when user presses Enter
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchWeather();
    }
});

// Clear error when typing
cityInput.addEventListener('input', () => {
    if (errorMessageDiv.style.display === 'block') {
        hideError();
    }
});

async function searchWeather() {
    const cityName = cityInput.value.trim();

    if (!cityName) {
        showError('Please enter a city name to search');
        return;
    }

    lastSearchCity = cityName;
    showLoading();
    await fetchWeatherData(cityName);
}

async function refreshWeather() {
    if (lastSearchCity) {
        showLoading();
        await fetchWeatherData(lastSearchCity);
    }
}

async function fetchWeatherData(cityName) {
    try {
        // Step 1: Geocoding - Get coordinates from city name
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=10&language=en&format=json`
        );

        if (!geoResponse.ok) {
            throw new Error('Could not connect to location service');
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            showError(`🔍 "${cityName}" not found. Try searching for a different city.`);
            return;
        }

        const city = geoData.results[0];
        const { latitude, longitude, name, country, timezone, admin1 } = city;

        // Validate: Check if it's a state/province instead of a city
        // If the result is admin_level 2 or below and no proper city found, it's likely a state
        if (city.admin_level && city.admin_level <= 2) {
            // Check if there are any proper city results (admin_level >= 3)
            const cityResults = geoData.results.filter(r => r.admin_level >= 3);
            if (cityResults.length === 0) {
                showError(`⚠️ \"${cityName}\" is a state/province, not a city!\n💡 Please type a city name instead.\nExample: Try \"Bangalore\" instead of \"Karnataka\"`);
                return;
            }
        }

        // Step 2: Get detailed weather data including 7-day forecast
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,pressure_msl,cloud_cover,uv_index,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=${timezone}`
        );

        if (!weatherResponse.ok) {
            throw new Error('Could not fetch weather data');
        }

        const weatherData = await weatherResponse.json();
        const current = weatherData.current;
        const daily = weatherData.daily;

        displayWeather(name, country, admin1, current, latitude, longitude, daily);

    } catch (error) {
        console.error('Error:', error);
        showError('⚠️ An error occurred. Please try again later.');
    }
}

function displayWeather(cityName, country, admin1, weatherData, latitude, longitude, daily) {
    // Update location info
    document.getElementById('cityName').textContent = `${cityName}${admin1 ? ', ' + admin1 : ''}`;
    document.getElementById('coordinator').textContent = `${country} • ${latitude.toFixed(2)}°N, ${longitude.toFixed(2)}°E`;

    // Get weather description
    const weatherCode = weatherData.weather_code;
    const description = weatherDescriptions[weatherCode] || '🌤️ Unknown';
    const icon = getWeatherIcon(weatherCode);

    // Update main temperature display
    document.getElementById('weatherIcon').textContent = icon;
    document.getElementById('temperature').textContent = `${Math.round(weatherData.temperature_2m)}°C`;
    document.getElementById('description').textContent = description;

    // Update detailed weather info
    document.getElementById('feelsLike').textContent = `${Math.round(weatherData.apparent_temperature)}°C`;
    document.getElementById('humidity').textContent = `${weatherData.relative_humidity_2m}%`;
    document.getElementById('windSpeed').textContent = `${Math.round(weatherData.wind_speed_10m)} km/h`;
    document.getElementById('pressure').textContent = `${Math.round(weatherData.pressure_msl)} hPa`;

    // Update additional info
    document.getElementById('uvIndex').textContent = weatherData.uv_index ? weatherData.uv_index.toFixed(1) : '-';
    document.getElementById('cloudCover').textContent = weatherData.cloud_cover ? `${weatherData.cloud_cover}%` : '-';

    // Calculate visibility (approximation based on cloud cover)
    const visibility = Math.round((100 - weatherData.cloud_cover) * 0.1) + 5;
    document.getElementById('visibility').textContent = `${visibility} km`;

    // Display 7-day forecast
    displayWeeklyForecast(daily);

    // Hide loading and error, show result
    hideLoading();
    hideError();
    showWeatherResult();
}

function showLoading() {
    loadingDiv.style.display = 'flex';
    weatherResultDiv.style.display = 'none';
    errorMessageDiv.style.display = 'none';
}

function showWeatherResult() {
    weatherResultDiv.style.display = 'block';
}

function hideLoading() {
    loadingDiv.style.display = 'none';
}

function hideError() {
    errorMessageDiv.style.display = 'none';
}

function showError(message) {
    document.getElementById('errorText').textContent = message;
    errorMessageDiv.style.display = 'flex';
    weatherResultDiv.style.display = 'none';
    loadingDiv.style.display = 'none';
}

// Focus on input when page loads
window.addEventListener('load', () => {
    cityInput.focus();
});

function displayWeeklyForecast(daily) {
    const forecastContainer = document.getElementById('forecastContainer');
    forecastContainer.innerHTML = '';

    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    for (let i = 0; i < 7; i++) {
        const date = new Date(daily.time[i]);
        const dayName = daysOfWeek[date.getDay()];
        const dayNum = date.getDate();
        const weatherCode = daily.weather_code[i];
        const maxTemp = Math.round(daily.temperature_2m_max[i]);
        const minTemp = Math.round(daily.temperature_2m_min[i]);
        const icon = getWeatherIcon(weatherCode);
        const description = weatherDescriptions[weatherCode]?.split(' ').slice(1).join(' ') || 'Unknown';

        const forecastCard = document.createElement('div');
        forecastCard.className = 'forecast-card';
        forecastCard.innerHTML = `
            <div class="forecast-day">${dayName}</div>
            <div class="forecast-date">${dayNum}</div>
            <div class="forecast-icon">${icon}</div>
            <div class="forecast-temp">${maxTemp}° / ${minTemp}°</div>
            <div class="forecast-condition">${description}</div>
        `;
        forecastContainer.appendChild(forecastCard);
    }

    document.getElementById('weeklyForecast').style.display = 'block';
}

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + R to refresh
    if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
        if (lastSearchCity) {
            e.preventDefault();
            refreshWeather();
        }
    }
});
