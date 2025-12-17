// Weather Dashboard JavaScript
// Complete implementation with API integration

// API Configuration
const API_KEY = '1c6e733e50eaaf8914269ad2a892c716'; // Replace with your OpenWeatherMap API key
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Temperature unit state
let isCelsius = false;
let currentWeatherData = null;
let currentForecastData = null;

// Popular cities for autocomplete
const POPULAR_CITIES = [
    'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix',
    'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose',
    'Austin', 'Jacksonville', 'Fort Worth', 'Columbus', 'Charlotte',
    'San Francisco', 'Indianapolis', 'Seattle', 'Denver', 'Boston',
    'Miami', 'Atlanta', 'Las Vegas', 'Portland', 'Detroit',
    'London', 'Paris', 'Tokyo', 'Berlin', 'Madrid',
    'Rome', 'Moscow', 'Dubai', 'Sydney', 'Melbourne',
    'Toronto', 'Vancouver', 'Montreal', 'Singapore', 'Hong Kong',
    'Mumbai', 'Delhi', 'Bangkok', 'Istanbul', 'Cairo',
    'Lagos', 'Johannesburg', 'Nairobi', 'Buenos Aires', 'São Paulo',
    'Rio de Janeiro', 'Mexico City', 'Lima', 'Bogota', 'Santiago',
    'Manchester', 'Edinburgh', 'Glasgow', 'Liverpool', 'Birmingham',
    'Barcelona', 'Munich', 'Amsterdam', 'Brussels', 'Vienna',
    'Prague', 'Warsaw', 'Budapest', 'Athens', 'Lisbon',
    'Stockholm', 'Copenhagen', 'Oslo', 'Helsinki', 'Dublin',
    'Zurich', 'Geneva', 'Milan', 'Venice', 'Florence',
    'Naples', 'Osaka', 'Kyoto', 'Shanghai', 'Beijing',
    'Seoul', 'Taipei', 'Kuala Lumpur', 'Manila', 'Jakarta',
    'Hanoi', 'Ho Chi Minh City', 'Phnom Penh', 'Yangon', 'Dhaka'
].sort();

// DOM Elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const unitToggle = document.getElementById('unitToggle');
const locationBtn = document.getElementById('locationBtn');
const errorMessage = document.getElementById('errorMessage');
const loading = document.getElementById('loading');
const currentWeather = document.getElementById('currentWeather');
const forecast = document.getElementById('forecast');
const searchHistory = document.getElementById('searchHistory');
const historyButtons = document.getElementById('historyButtons');
const clearHistoryBtn = document.getElementById('clearHistory');
const autocompleteDropdown = document.getElementById('autocompleteDropdown');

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
        hideAutocomplete();
    }
});
unitToggle.addEventListener('click', toggleTemperatureUnit);
locationBtn.addEventListener('click', handleLocationSearch);
clearHistoryBtn.addEventListener('click', clearSearchHistory);

// Autocomplete event listeners
let debounceTimer;
cityInput.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
        handleAutocomplete(e.target.value);
    }, 300); // Wait 300ms after user stops typing
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!cityInput.contains(e.target) && !autocompleteDropdown.contains(e.target)) {
        hideAutocomplete();
    }
});

// Keyboard navigation for autocomplete
let selectedIndex = -1;
cityInput.addEventListener('keydown', (e) => {
    const items = autocompleteDropdown.querySelectorAll('.autocomplete-item');
    
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedIndex = Math.min(selectedIndex + 1, items.length - 1);
        updateSelectedItem(items);
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedIndex = Math.max(selectedIndex - 1, -1);
        updateSelectedItem(items);
    } else if (e.key === 'Enter' && selectedIndex >= 0) {
        e.preventDefault();
        items[selectedIndex].click();
    } else if (e.key === 'Escape') {
        hideAutocomplete();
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
        
        // Save to search history after successful fetch
        saveToHistory(city);
        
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
    currentWeatherData = data; // Store for unit conversion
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
    currentForecastData = data; // Store for unit conversion
    displayForecast(data);
}

// Fetch current weather by coordinates
async function fetchCurrentWeatherByCoords(lat, lon) {
    const url = `${API_BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=imperial`;
    
    console.log('Fetching URL by coords:', url);
    
    const response = await fetch(url);
    
    console.log('Response status:', response.status);
    
    if (!response.ok) {
        const errorData = await response.json();
        console.log('Error details:', errorData);
        throw new Error('Failed to fetch weather data');
    }
    
    const data = await response.json();
    console.log('Weather data received:', data);
    currentWeatherData = data;
    displayCurrentWeather(data);
}

// Fetch 5-day forecast by coordinates
async function fetchForecastByCoords(lat, lon) {
    const url = `${API_BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=imperial`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
        throw new Error('Failed to fetch forecast data');
    }
    
    const data = await response.json();
    currentForecastData = data;
    displayForecast(data);
}

// Handle location-based search
async function handleLocationSearch() {
    // Check if geolocation is supported
    if (!navigator.geolocation) {
        showError('Geolocation is not supported by your browser');
        return;
    }
    
    // Check if API key is set
    if (API_KEY === 'YOUR_API_KEY_HERE') {
        showError('Please add your OpenWeatherMap API key to script.js');
        return;
    }
    
    // Disable button while getting location
    locationBtn.disabled = true;
    locationBtn.textContent = '⏳';
    setLoading(true);
    
    // Get current position
    navigator.geolocation.getCurrentPosition(
        async (position) => {
            try {
                const { latitude, longitude } = position.coords;
                console.log('Location found:', latitude, longitude);
                
                // Fetch weather by coordinates
                await Promise.all([
                    fetchCurrentWeatherByCoords(latitude, longitude),
                    fetchForecastByCoords(latitude, longitude)
                ]);
                
                // Save location to history (using city name from response)
                if (currentWeatherData) {
                    saveToHistory(currentWeatherData.name);
                    cityInput.value = currentWeatherData.name;
                }
                
            } catch (error) {
                console.error('Error:', error);
                showError('Failed to fetch weather for your location');
            } finally {
                setLoading(false);
                locationBtn.disabled = false;
                locationBtn.textContent = '📍';
            }
        },
        (error) => {
            // Handle geolocation errors
            setLoading(false);
            locationBtn.disabled = false;
            locationBtn.textContent = '📍';
            
            switch (error.code) {
                case error.PERMISSION_DENIED:
                    showError('Location access denied. Please enable location permissions.');
                    break;
                case error.POSITION_UNAVAILABLE:
                    showError('Location information unavailable.');
                    break;
                case error.TIMEOUT:
                    showError('Location request timed out.');
                    break;
                default:
                    showError('An error occurred while getting your location.');
            }
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
}

// Display current weather
function displayCurrentWeather(data) {
    console.log('=== DISPLAY CURRENT WEATHER ===');
    console.log('Full weather data:', data);
    console.log('Weather main condition:', data.weather[0].main);
    
    // Update city name and date
    cityName.textContent = `${data.name}, ${data.sys.country}`;
    currentDate.textContent = formatDate(new Date());
    
    // Update weather icon
    weatherIcon.src = getWeatherIconUrl(data.weather[0].icon);
    weatherIcon.alt = data.weather[0].description;
    
    // Update temperature with conversion
    temperature.textContent = Math.round(convertTemperature(data.main.temp));
    
    // Update description
    weatherDescription.textContent = data.weather[0].description;
    
    // Update weather details with conversion
    feelsLike.textContent = `${Math.round(convertTemperature(data.main.feels_like))}${getUnitSymbol()}`;
    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${Math.round(data.wind.speed)} mph`;
    pressure.textContent = `${data.main.pressure} hPa`;
    
    // Update background based on weather
    console.log('Calling updateBackgroundWeather with:', data.weather[0].main);
    updateBackgroundWeather(data.weather[0].main);
    console.log('Current body classes:', document.body.className);
    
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
        <div class="forecast-temp">${Math.round(convertTemperature(data.main.temp))}${getUnitSymbol()}</div>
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

// Temperature conversion functions
function fahrenheitToCelsius(temp) {
    return (temp - 32) * 5 / 9;
}

function celsiusToFahrenheit(temp) {
    return (temp * 9 / 5) + 32;
}

function convertTemperature(temp) {
    if (isCelsius) {
        return fahrenheitToCelsius(temp);
    }
    return temp;
}

function getUnitSymbol() {
    return isCelsius ? '°C' : '°F';
}

// Toggle temperature unit
function toggleTemperatureUnit() {
    isCelsius = !isCelsius;
    unitToggle.textContent = isCelsius ? '°C' : '°F';
    
    // Re-display data with new units if data exists
    if (currentWeatherData) {
        displayCurrentWeather(currentWeatherData);
    }
    if (currentForecastData) {
        displayForecast(currentForecastData);
    }
}

// Search History Functions
const HISTORY_KEY = 'weatherSearchHistory';
const MAX_HISTORY = 5;

// Get search history from localStorage
function getSearchHistory() {
    const history = localStorage.getItem(HISTORY_KEY);
    return history ? JSON.parse(history) : [];
}

// Save city to search history
function saveToHistory(city) {
    let history = getSearchHistory();
    
    // Remove city if it already exists (to avoid duplicates)
    history = history.filter(item => item.toLowerCase() !== city.toLowerCase());
    
    // Add city to the beginning
    history.unshift(city);
    
    // Keep only the last MAX_HISTORY items
    history = history.slice(0, MAX_HISTORY);
    
    // Save to localStorage
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    
    // Update the display
    displaySearchHistory();
}

// Display search history buttons
function displaySearchHistory() {
    const history = getSearchHistory();
    
    if (history.length === 0) {
        searchHistory.classList.add('hidden');
        return;
    }
    
    // Clear previous buttons
    historyButtons.innerHTML = '';
    
    // Create button for each city
    history.forEach(city => {
        const btn = document.createElement('button');
        btn.className = 'history-btn';
        btn.textContent = city;
        btn.addEventListener('click', () => {
            cityInput.value = city;
            handleSearch();
        });
        historyButtons.appendChild(btn);
    });
    
    // Show the history section
    searchHistory.classList.remove('hidden');
}

// Clear search history
function clearSearchHistory() {
    localStorage.removeItem(HISTORY_KEY);
    searchHistory.classList.add('hidden');
    historyButtons.innerHTML = '';
}

// Load search history on page load
window.addEventListener('load', () => {
    displaySearchHistory();
});

// Weather-based background update
function updateBackgroundWeather(weatherMain) {
    // Map weather conditions to CSS classes
    const weatherMap = {
        'Clear': 'clear-sky',
        'Clouds': 'clouds',
        'Rain': 'rain',
        'Drizzle': 'drizzle',
        'Thunderstorm': 'thunderstorm',
        'Snow': 'snow',
        'Mist': 'mist',
        'Fog': 'fog',
        'Haze': 'haze',
        'Smoke': 'mist',
        'Dust': 'mist',
        'Sand': 'mist',
        'Ash': 'mist',
        'Squall': 'thunderstorm',
        'Tornado': 'thunderstorm'
    };
    
    // Get the appropriate class
    const newWeatherClass = weatherMap[weatherMain] || 'clear-sky';
    
    // Remove all weather classes first
    document.body.classList.remove(
        'clear-sky', 'sunny', 'clouds', 'rain', 
        'drizzle', 'thunderstorm', 'snow', 'mist', 'fog', 'haze'
    );
    
    // Add the new weather class
    document.body.classList.add(newWeatherClass);
    
    console.log('Background updated to:', newWeatherClass, 'from weather:', weatherMain);
}

// Autocomplete Functions
function handleAutocomplete(query) {
    if (!query || query.length < 2) {
        hideAutocomplete();
        return;
    }
    
    // Filter cities that match the query
    const matches = POPULAR_CITIES.filter(city => 
        city.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 8); // Limit to 8 suggestions
    
    if (matches.length === 0) {
        showNoResults();
        return;
    }
    
    displayAutocomplete(matches, query);
}

function displayAutocomplete(cities, query) {
    autocompleteDropdown.innerHTML = '';
    selectedIndex = -1;
    
    cities.forEach(city => {
        const item = document.createElement('div');
        item.className = 'autocomplete-item';
        
        // Highlight matching part
        const regex = new RegExp(`(${query})`, 'gi');
        item.innerHTML = city.replace(regex, '<strong>$1</strong>');
        
        item.addEventListener('click', () => {
            cityInput.value = city;
            hideAutocomplete();
            handleSearch();
        });
        
        autocompleteDropdown.appendChild(item);
    });
    
    autocompleteDropdown.classList.remove('hidden');
}

function showNoResults() {
    autocompleteDropdown.innerHTML = '<div class="autocomplete-no-results">No cities found</div>';
    autocompleteDropdown.classList.remove('hidden');
}

function hideAutocomplete() {
    autocompleteDropdown.classList.add('hidden');
    autocompleteDropdown.innerHTML = '';
    selectedIndex = -1;
}

function updateSelectedItem(items) {
    items.forEach((item, index) => {
        if (index === selectedIndex) {
            item.classList.add('active');
            item.scrollIntoView({ block: 'nearest' });
        } else {
            item.classList.remove('active');
        }
    });
}

