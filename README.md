# Weather Dashboard 🌤️

A fully-featured, responsive weather application that displays current weather conditions and a 5-day forecast for any city worldwide using the OpenWeatherMap API.

![Weather Dashboard](https://img.shields.io/badge/Status-Production-green)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)

## ✨ Features

### Core Functionality
- 🔍 **Search by City** - Find weather for any city worldwide
- 🌡️ **Current Weather** - Real-time temperature and conditions
- 📅 **5-Day Forecast** - Extended weather predictions
- 📱 **Fully Responsive** - Works seamlessly on mobile, tablet, and desktop

### Advanced Features
- 🔄 **Temperature Toggle** - Switch between Fahrenheit and Celsius
- 📍 **Current Location** - Automatic weather detection using geolocation
- 🕐 **Search History** - Quick access to your last 5 searched cities
- 🎨 **Dynamic Backgrounds** - Color themes change based on weather conditions
- ⚡ **Auto-Complete** - Smart city suggestions as you type with keyboard navigation

### User Experience
- 💨 **Real-time Data** - Wind speed, humidity, pressure, and feels-like temperature
- ⏳ **Loading States** - Visual feedback during API calls
- ❌ **Error Handling** - Clear error messages for invalid searches
- 🎯 **Keyboard Navigation** - Arrow keys and Enter support for autocomplete
- 💾 **Data Persistence** - Search history saved in browser

## 🚀 Technologies Used

- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with animations, gradients, and responsive design
- **JavaScript (ES6+)** - Async/await, fetch API, localStorage, geolocation
- **OpenWeatherMap API** - Real-time weather data
- **Git** - Version control

## 📦 Setup Instructions

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- An OpenWeatherMap API key (free tier available)

### Installation

1. **Clone or download this repository**
   ```bash
   git clone https://github.com/yourusername/weather-dashboard.git
   cd weather-dashboard
   ```

2. **Get your API key**
   - Sign up at [OpenWeatherMap](https://openweathermap.org/api)
   - Navigate to "API keys" in your account
   - Copy your API key

3. **Configure the project**
   - Open `script.js`
   - Replace `'YOUR_API_KEY_HERE'` on line 5 with your actual API key:
     ```javascript
     const API_KEY = 'your_actual_api_key_here';
     ```

4. **Run the project**
   - Simply open `index.html` in your browser
   - OR use a local server:
     ```bash
     # Python
     python -m http.server 8000
     
     # Node.js
     npx http-server
     ```

## 🎯 Usage

1. **Search by City Name**
   - Type a city name in the search box
   - Select from autocomplete suggestions or press Enter
   - View current weather and 5-day forecast

2. **Use Current Location**
   - Click the 📍 button
   - Allow location access when prompted
   - View weather for your current location

3. **Toggle Temperature Units**
   - Click the °F/°C button to switch units
   - All temperatures update instantly

4. **Access Search History**
   - Previously searched cities appear below the search bar
   - Click any city to quickly search again
   - Clear history with the "Clear History" button

5. **Keyboard Navigation**
   - Type in search box to see suggestions
   - Use ↑↓ arrow keys to navigate
   - Press Enter to select
   - Press Esc to close dropdown

## 📁 Project Structure

```
weather-dashboard/
│
├── index.html          # Main HTML structure
├── style.css           # All styling and responsive design
├── script.js           # JavaScript logic and API integration
└── README.md           # Project documentation
```

## 🎓 Learning Objectives

This project demonstrates proficiency in:

### HTML/CSS
- ✅ Semantic HTML5 structure
- ✅ CSS Grid and Flexbox layouts
- ✅ Mobile-first responsive design
- ✅ CSS animations and transitions
- ✅ Custom gradients and color schemes

### JavaScript
- ✅ Async/await for asynchronous operations
- ✅ Fetch API for HTTP requests
- ✅ DOM manipulation and event handling
- ✅ LocalStorage for data persistence
- ✅ Geolocation API
- ✅ Debouncing for performance optimization
- ✅ Array methods (filter, map, forEach, slice)
- ✅ Regular expressions for text matching
- ✅ Error handling with try-catch

### API Integration
- ✅ RESTful API consumption
- ✅ JSON data parsing
- ✅ API key management
- ✅ Query parameters and URL construction
- ✅ Multiple endpoint integration

### User Experience
- ✅ Loading states and spinners
- ✅ Error messages and validation
- ✅ Keyboard navigation
- ✅ Autocomplete functionality
- ✅ Responsive feedback

## 🌟 Key Features Breakdown

### 1. Temperature Unit Toggle
Converts all displayed temperatures between Fahrenheit and Celsius with a single click. Uses conversion formulas and re-renders the UI dynamically.

### 2. Search History with localStorage
Saves the last 5 searched cities in the browser's localStorage. Data persists across sessions and provides quick-access buttons for recently viewed cities.

### 3. Geolocation Integration
Uses the browser's Geolocation API to automatically detect the user's location and display local weather. Includes permission handling and error management.

### 4. Weather-Based Dynamic Backgrounds
Automatically changes the page's gradient background based on current weather conditions (sunny, rainy, cloudy, etc.) for an immersive experience.

### 5. Smart Autocomplete
Provides intelligent city suggestions as you type, with debouncing to optimize performance. Supports keyboard navigation (arrow keys, Enter, Escape) and click selection.

## 🚀 Future Enhancements

Potential features for future versions:

- [ ] Hourly forecast view
- [ ] Weather maps and radar
- [ ] Air quality index
- [ ] Multiple city comparison
- [ ] Weather alerts and notifications
- [ ] Dark mode toggle
- [ ] Custom location bookmarks
- [ ] Social media sharing
- [ ] Weather-based activity suggestions

## 📸 Screenshots

*Add screenshots of your app here after deployment*

## 🌐 Live Demo

**[View Live App ->] (https://z-man-weatherdash.netlify.app/)**

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- Portfolio: [Your Portfolio](https://yourportfolio.com)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Weather icons from OpenWeatherMap
- Inspiration from modern weather applications

---

**Built with ❤️ as part of a 4-week intensive web development learning path**
