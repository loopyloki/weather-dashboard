// Weather Dashboard JavaScript
// Complete implementation with API integration

// API Configuration
const API_KEY = '1c6e733e50eaaf8914269ad2a892c716'; // Replace with your OpenWeatherMap API key
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5';

// DOM Elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const errorMessage = document.getElementById('errorMessage');
const loading = document.getElementById('loading');
const currentWeather = document.getElementById('currentWeather');
const forecast = document.getElementById('forecast');

// Weather display elements
const cityName = document.getElementById('cityName');
const currentDate = document.getElementById('currentDate');
const weatherIcon = document.getElementById('weatherIcon');
const temperature = document.getElementById('temperature');
const weatherDescription = document.getElementById('weatherDescription');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const pressure = document.getElementById('pressure');
const forecastCards = document.getElementById('forecastCards');

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

// Main search handler
async function handleSearch() {
    const city = cityInput.value.trim();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }
    
    // Check if API key is set
    if (API_KEY === 'YOUR_API_KEY_HERE') {
        showError('Please add your OpenWeatherMap API key to script.js');
        return;
    }
    
    try {
        setLoading(true);
        
        // Fetch current weather and forecast
        await Promise.all([
            fetchCurrentWeather(city),
            fetchForecast(city)
        ]);
        
    } catch (error) {
        console.error('Error:', error);
        showError('Failed to fetch weather data. Please try again.');
    } finally {
        setLoading(false);
    }
}

// Fetch current weather data
async function fetchCurrentWeather(city) {
    const url = `${API_BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=imperial`;
    
    console.log('Fetching URL:', url);
    console.log('Using API Key:', API_KEY);
    
    const response = await fetch(url);
    
    console.log('Response status:', response.status);
    
    if (!response.ok) {
        const errorData = await response.json();
        console.log('Error details:', errorData);
        
        if (response.status === 404) {
            throw new Error('City not found');
        }
        if (response.status === 401) {
            throw new Error(`API Key Error: ${errorData.message}`);
        }
        throw new Error('Failed to fetch weather data');
    }
    
    const data = await response.json();
    console.log('Weather data received:', data);
    displayCurrentWeather(data);
}

// Fetch 5-day forecast data
async function fetchForecast(city) {
    const url = `${API_BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=imperial`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
        throw new Error('Failed to fetch forecast data');
    }
    
    const data = await response.json();
    displayForecast(data);
}

// Display current weather
function displayCurrentWeather(data) {
    // Update city name and date
    cityName.textContent = `${data.name}, ${data.sys.country}`;
    currentDate.textContent = formatDate(new Date());
    
    // Update weather icon
    weatherIcon.src = getWeatherIconUrl(data.weather[0].icon);
    weatherIcon.alt = data.weather[0].description;
    
    // Update temperature
    temperature.textContent = Math.round(data.main.temp);
    
    // Update description
    weatherDescription.textContent = data.weather[0].description;
    
    // Update weather details
    feelsLike.textContent = `${Math.round(data.main.feels_like)}°F`;
    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${Math.round(data.wind.speed)} mph`;
    pressure.textContent = `${data.main.pressure} hPa`;
    
    // Show the current weather card
    currentWeather.classList.remove('hidden');
}

// Display 5-day forecast
function displayForecast(data) {
    // Clear previous forecast
    forecastCards.innerHTML = '';
    
    // Get one forecast per day (at 12:00 PM)
    const dailyForecasts = data.list.filter(item => {
        return item.dt_txt.includes('12:00:00');
    });
    
    // Take only 5 days
    const fiveDayForecasts = dailyForecasts.slice(0, 5);
    
    // Create forecast cards
    fiveDayForecasts.forEach(item => {
        const card = createForecastCard(item);
        forecastCards.appendChild(card);
    });
    
    // Show the forecast section
    forecast.classList.remove('hidden');
}

// Create a single forecast card
function createForecastCard(data) {
    const card = document.createElement('div');
    card.className = 'forecast-card';
    
    const date = new Date(data.dt * 1000);
    const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
    const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    
    card.innerHTML = `
        <div class="forecast-date">${dayName}<br>${dateStr}</div>
        <div class="forecast-icon">
            <img src="${getWeatherIconUrl(data.weather[0].icon)}" alt="${data.weather[0].description}">
        </div>
        <div class="forecast-temp">${Math.round(data.main.temp)}°F</div>
        <div class="forecast-desc">${data.weather[0].description}</div>
    `;
    
    return card;
}

// Helper function to format date
function formatDate(date) {
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
}

// Helper function to get weather icon URL
function getWeatherIconUrl(iconCode) {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

// Helper function to show errors
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
    
    // Hide error after 5 seconds
    setTimeout(() => {
        errorMessage.classList.add('hidden');
    }, 5000);
}

// Helper function to show/hide loading
function setLoading(isLoading) {
    if (isLoading) {
        loading.classList.remove('hidden');
        currentWeather.classList.add('hidden');
        forecast.classList.add('hidden');
        errorMessage.classList.add('hidden');
    } else {
        loading.classList.add('hidden');
    }
}

// Optional: Load weather for a default city on page load
// Uncomment the line below to automatically search for a city when page loads
// window.addEventListener('load', () => {
//     cityInput.value = 'New York';
//     handleSearch();
// });

