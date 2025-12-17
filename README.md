# Weather Dashboard 🌤️

A responsive weather application that displays current weather conditions and a 5-day forecast for any city using the OpenWeatherMap API.

## Features

- 🔍 Search weather by city name
- 🌡️ Current temperature and weather conditions
- 💨 Wind speed, humidity, and pressure information
- 📅 5-day weather forecast
- 📱 Fully responsive design (mobile, tablet, desktop)
- ⚡ Real-time data from OpenWeatherMap API

## Technologies Used

- **HTML5** - Structure and semantic markup
- **CSS3** - Styling, animations, and responsive design
- **JavaScript (ES6+)** - Logic, API integration, and DOM manipulation
- **OpenWeatherMap API** - Weather data

## Setup Instructions

### 1. Get an API Key

1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to "API keys" section
4. Copy your API key

### 2. Configure the Project

1. Open `script.js`
2. Replace `'YOUR_API_KEY_HERE'` with your actual API key:
   ```javascript
   const API_KEY = 'your_actual_api_key_here';
   ```

### 3. Run the Project

Simply open `index.html` in your web browser, or use a local server:

```bash
# Option 1: Python
python -m http.server 8000

# Option 2: Node.js
npx http-server

# Option 3: VS Code Live Server extension
```

Then navigate to `http://localhost:8000`

## Usage

1. Enter a city name in the search box
2. Press Enter or click the "Search" button
3. View current weather conditions
4. Scroll down to see the 5-day forecast

## Project Structure

```
weather-dashboard/
│
├── index.html          # Main HTML structure
├── style.css           # All styling and responsive design
├── script.js           # JavaScript logic and API calls
└── README.md           # Project documentation
```

## Learning Objectives

This project demonstrates:

- ✅ HTML semantic structure
- ✅ CSS Grid and Flexbox layouts
- ✅ Mobile-first responsive design
- ✅ JavaScript DOM manipulation
- ✅ Fetch API for HTTP requests
- ✅ Async/await for asynchronous operations
- ✅ Error handling and user feedback
- ✅ Git version control

## Future Enhancements

- [ ] Add temperature unit toggle (°F / °C)
- [ ] Save favorite cities to localStorage
- [ ] Display weather maps
- [ ] Add geolocation for current location weather
- [ ] Hourly forecast view
- [ ] Dark mode toggle

## API Reference

This project uses the OpenWeatherMap API:

- **Current Weather:** `api.openweathermap.org/data/2.5/weather`
- **5-Day Forecast:** `api.openweathermap.org/data/2.5/forecast`

## Development Timeline

- **Days 1-2:** HTML/CSS structure and styling ✅
- **Days 3-5:** JavaScript functionality and API integration
- **Days 6-7:** Testing, polish, and deployment

## Author

[Your Name]
- GitHub: [Your GitHub]
- LinkedIn: [Your LinkedIn]

## License

This project is open source and available under the MIT License.
