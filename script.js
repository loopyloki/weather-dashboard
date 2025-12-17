// Weather Dashboard JavaScript
// We'll add functionality here in Days 3-5

// API Configuration
const API_KEY = 'YOUR_API_KEY_HERE'; // We'll get this from OpenWeatherMap
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5';

// DOM Elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const errorMessage = document.getElementById('errorMessage');
const loading = document.getElementById('loading');
const currentWeather = document.getElementById('currentWeather');
const forecast = document.getElementById('forecast');

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

// Main search handler
function handleSearch() {
    const city = cityInput.value.trim();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }
    
    // We'll implement the actual search in Days 3-5
    console.log('Searching for:', city);
}

// Helper function to show errors
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
    setTimeout(() => {
        errorMessage.classList.add('hidden');
    }, 3000);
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

// We'll add more functions here:
// - fetchWeatherData()
// - displayCurrentWeather()
// - fetchForecast()
// - displayForecast()
// - formatDate()
// - getWeatherIconUrl()
