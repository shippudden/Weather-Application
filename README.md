# Beautiful Weather Application

A stunning weather application built with HTML, CSS, and JavaScript that fetches real-time weather data from OpenWeatherMap API.

## 📸 Screenshots & Demo

### 🎥 Live Demo

> [🌐 **Live Demo**](your-demo-link-here)

### 📱 Screenshots

![](./Images/Screenshot%202025-08-12%20101442.jpg)
![](./Images/Screenshot%202025-08-12%20101533.jpg)
![](./Images/Screenshot%202025-08-12%20101653.jpg)

## Features

- **Real-time Weather Data**: Fetches current weather and 5-day forecasts from OpenWeatherMap API
- **Dynamic Backgrounds**: Background changes based on weather conditions (clear, cloudy, rainy, snowy, stormy)
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop devices
- **Temperature Units**: Switch between Celsius and Fahrenheit
- **Geolocation Support**: Automatically detects your location for weather data
- **City Search**: Search for weather in any city worldwide
- **Detailed Weather Info**: Temperature, humidity, wind speed, pressure, visibility, and more
- **5-Day Forecast**: Extended weather forecast with daily highs and lows
- **Beautiful Animations**: Smooth transitions and micro-interactions
- **Dynamic Weather Particles**: Animated particles that match current weather conditions (rain, snow, sparkles, etc.)
- **Smart Text Adaptation**: Text colors automatically adjust for optimal readability on different backgrounds
- **Professional Skeleton Loaders**: Beautiful loading animations that preview the app structure
- **Enhanced Error Handling**: Clean error messages with auto-dismiss functionality

## Setup Instructions

### 1. Get OpenWeatherMap API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Go to your API keys section
4. Copy your API key

### 2. Configure the Application

1. Open `script.js`
2. Find the line: `this.apiKey = 'YOUR_API_KEY_HERE';`
3. Replace `'YOUR_API_KEY_HERE'` with your actual API key

### 3. Run the Application

1. Open `index.html` in your web browser
2. Allow location access when prompted (optional)
3. Start searching for cities or use your current location

## API Integration

The application uses OpenWeatherMap's free tier which includes:
- Current weather data
- 5-day weather forecast
- 1000 API calls per day (free tier)

### API Endpoints Used

- **Current Weather**: `https://api.openweathermap.org/data/2.5/weather`
- **5-Day Forecast**: `https://api.openweathermap.org/data/2.5/forecast`

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Features in Detail

### Dynamic Weather Backgrounds
- **Clear/Sunny**: Warm gradient (yellow to orange to pink)
- **Cloudy**: Cool blue gradient
- **Rainy**: Deep blue to indigo gradient
- **Snowy**: Light blue gradient
- **Stormy**: Dark gray to black gradient

### Animated Weather Particles
- **Rain**: 100 realistic raindrops with diagonal falling animation
- **Snow**: 50 snowflakes with gentle floating and rotation effects
- **Drizzle**: 60 lighter droplets for subtle rain effect
- **Cloudy**: 8 floating cloud shapes moving across the screen
- **Clear/Sunny**: 30 sparkling particles with twinkling animation
- **Storms**: 5 lightning bolts with dramatic flashing effects

### Smart UI Adaptations
- **Dynamic Text Colors**: Text automatically adjusts for optimal contrast on different backgrounds
- **Skeleton Loading**: Professional loading animations that show the app structure
- **Smooth Transitions**: All elements fade and transform smoothly between states

### Weather Details Displayed
- Current temperature with feels-like temperature
- Weather condition description
- Humidity percentage
- Wind speed (converted to km/h)
- Atmospheric pressure
- Visibility distance
- Sunrise and sunset times
- Daily high and low temperatures

### Error Handling
- Invalid city names
- Network connectivity issues
- API key problems
- Geolocation errors

## Customization

You can easily customize the application by modifying:
- **Colors**: Update CSS custom properties in `styles.css`
- **Animations**: Modify transition durations and effects
- **Particle Effects**: Adjust particle counts and animation speeds in the JavaScript functions
- **Layout**: Adjust grid layouts and spacing
- **Weather Icons**: Replace Font Awesome icons with custom ones
- **Background Gradients**: Customize weather-specific background colors
- **Text Themes**: Modify dynamic text color schemes for different weather conditions

## License

This project is open source and available under the MIT License.

---

## 🚀 Step-by-Step Development Guide

If you want to build this application from scratch and understand the execution flow, follow this step-by-step approach:

### **Phase 1: Basic Structure & Setup**

**Step 1: Create the Basic Class Structure**
```javascript
class WeatherApp {
    constructor() {
        this.apiKey = 'fa2b244a839786898c55c8d9fa1bd93a';
        this.baseUrl = 'https://api.openweathermap.org/data/2.5';
        this.tempUnit = 'celsius';
        this.currentWeather = null;
        this.forecast = null;
        console.log('WeatherApp initialized');
    }
}

// Test: Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    new WeatherApp();
});
```
**Test**: Open browser console, you should see "WeatherApp initialized"

---

### **Phase 2: UI Helper Functions**

**Step 2: Add Loading & Error Display Functions**
```javascript
showLoading() {
    document.getElementById('loading').classList.remove('hidden');
    document.getElementById('main-content').classList.add('hidden');
    console.log('Loading shown');
}

hideLoading() {
    document.getElementById('loading').classList.add('hidden');
    document.getElementById('main-content').classList.remove('hidden');
    console.log('Loading hidden');
}

showError(message) {
    const errorElement = document.getElementById('error-message');
    const errorText = document.getElementById('error-text');
    errorText.textContent = message;
    errorElement.classList.remove('hidden');
    console.log('Error shown:', message);
}

hideError() {
    document.getElementById('error-message').classList.add('hidden');
    console.log('Error hidden');
}
```
**Test**: Add temporary buttons to test these functions:
```javascript
// Add to constructor for testing
setTimeout(() => {
    this.showLoading();
    setTimeout(() => this.hideLoading(), 2000);
}, 1000);
```

---

### **Phase 3: Temperature Conversion**

**Step 3: Add Temperature Functions**
```javascript
convertTemperature(temp) {
    const result = this.tempUnit === 'fahrenheit' ? Math.round((temp * 9/5) + 32) : Math.round(temp);
    console.log(`Converting ${temp}°C to ${result}°${this.tempUnit === 'celsius' ? 'C' : 'F'}`);
    return result;
}

setTempUnit(unit) {
    console.log(`Setting temperature unit to: ${unit}`);
    this.tempUnit = unit;
    
    // Update button states
    document.getElementById('celsius-btn').classList.toggle('active', unit === 'celsius');
    document.getElementById('fahrenheit-btn').classList.toggle('active', unit === 'fahrenheit');
    
    // Update displayed temperatures if weather data exists
    if (this.currentWeather) {
        this.updateWeatherDisplay();
    }
}
```
**Test**: 
```javascript
// Add to constructor for testing
console.log('25°C =', this.convertTemperature(25), '°C');
this.setTempUnit('fahrenheit');
console.log('25°C =', this.convertTemperature(25), '°F');
```

---

### **Phase 4: Event Binding**

**Step 4: Add Event Listeners**
```javascript
bindEvents() {
    console.log('Binding events...');
    
    // Search form
    document.getElementById('search-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const city = document.getElementById('search-input').value.trim();
        console.log('Search submitted for city:', city);
        if (city) {
            this.fetchWeatherByCity(city);
            document.getElementById('search-input').value = '';
        }
    });

    // Location button
    document.getElementById('location-btn').addEventListener('click', () => {
        console.log('Location button clicked');
        this.getCurrentLocationWeather();
    });

    // Temperature unit toggle
    document.getElementById('celsius-btn').addEventListener('click', () => {
        console.log('Celsius button clicked');
        this.setTempUnit('celsius');
    });

    document.getElementById('fahrenheit-btn').addEventListener('click', () => {
        console.log('Fahrenheit button clicked');
        this.setTempUnit('fahrenheit');
    });
    
    console.log('Events bound successfully');
}

// Add init() method to constructor
init() {
    console.log('Initializing app...');
    this.bindEvents();
}
```
**Update constructor**:
```javascript
constructor() {
    // ... existing code ...
    this.init(); // Add this line
}
```
**Test**: Click buttons and submit search form, check console for logs

---

### **Phase 5: Data Parsing (Offline Testing)**

**Step 5: Add Data Parsing Functions**
```javascript
parseWeatherData(data) {
    console.log('Parsing weather data:', data);
    
    const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });
    
    const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });
    
    const parsed = {
        location: `${data.name}, ${data.sys.country}`,
        temperature: data.main.temp,
        condition: data.weather[0].description,
        humidity: data.main.humidity,
        windSpeed: Math.round(data.wind.speed * 3.6),
        pressure: data.main.pressure,
        visibility: data.visibility ? Math.round(data.visibility / 1000) : 10,
        feelsLike: data.main.feels_like,
        maxTemp: data.main.temp_max,
        minTemp: data.main.temp_min,
        date: new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        }),
        sunrise: sunrise,
        sunset: sunset
    };
    
    console.log('Parsed weather data:', parsed);
    return parsed;
}

parseForecastData(data) {
    console.log('Parsing forecast data:', data);
    
    const dailyForecasts = [];
    const processedDates = new Set();
    
    data.list.forEach((item, index) => {
        const date = new Date(item.dt * 1000);
        const dateString = date.toDateString();
        
        if (!processedDates.has(dateString) && dailyForecasts.length < 5) {
            processedDates.add(dateString);
            
            // Find min/max temps for the day
            const dayForecasts = data.list.filter(forecast => {
                const forecastDate = new Date(forecast.dt * 1000);
                return forecastDate.toDateString() === dateString;
            });
            
            const temps = dayForecasts.map(f => f.main.temp);
            const maxTemp = Math.max(...temps);
            const minTemp = Math.min(...temps);
            
            let dayName;
            if (index === 0) {
                dayName = 'Today';
            } else if (index <= 8) {
                dayName = 'Tomorrow';
            } else {
                dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
            }
            
            dailyForecasts.push({
                day: dayName,
                date: date.toISOString().split('T')[0],
                maxTemp: maxTemp,
                minTemp: minTemp,
                condition: item.weather[0].description
            });
        }
    });
    
    const parsed = { daily: dailyForecasts };
    console.log('Parsed forecast data:', parsed);
    return parsed;
}
```
**Test with mock data**:
```javascript
// Add to constructor for testing
const mockWeatherData = {
    name: "London",
    sys: { country: "GB", sunrise: 1642581600, sunset: 1642612800 },
    main: { temp: 15, feels_like: 13, temp_max: 18, temp_min: 12, humidity: 65, pressure: 1013 },
    weather: [{ description: "partly cloudy" }],
    wind: { speed: 3.5 },
    visibility: 10000
};

const testParsed = this.parseWeatherData(mockWeatherData);
console.log('Test parsing result:', testParsed);
```

---

### **Phase 6: UI Update Functions**

**Step 6: Add Weather Icon Function**
```javascript
getWeatherIcon(condition) {
    const conditionLower = condition.toLowerCase();
    console.log('Getting icon for condition:', condition);
    
    if (conditionLower.includes('clear') || conditionLower.includes('sunny')) {
        return 'fas fa-sun';
    }
    if (conditionLower.includes('partly cloudy') || conditionLower.includes('few clouds')) {
        return 'fas fa-cloud-sun';
    }
    if (conditionLower.includes('cloud') || conditionLower.includes('overcast')) {
        return 'fas fa-cloud';
    }
    if (conditionLower.includes('rain') || conditionLower.includes('shower')) {
        return 'fas fa-cloud-rain';
    }
    if (conditionLower.includes('drizzle')) {
        return 'fas fa-cloud-drizzle';
    }
    if (conditionLower.includes('snow') || conditionLower.includes('blizzard')) {
        return 'fas fa-snowflake';
    }
    if (conditionLower.includes('storm') || conditionLower.includes('thunder')) {
        return 'fas fa-bolt';
    }
    
    return 'fas fa-cloud';
}
```

**Step 7: Add Background Theme Function**
```javascript
updateBackgroundTheme() {
    if (!this.currentWeather) return;
    
    console.log('Updating background theme for:', this.currentWeather.condition);
    
    const app = document.getElementById('app');
    const condition = this.currentWeather.condition.toLowerCase();
    
    // Remove all theme classes
    app.classList.remove('clear', 'cloudy', 'rainy', 'snowy', 'stormy');
    
    // Add appropriate theme class
    if (condition.includes('clear') || condition.includes('sunny')) {
        app.classList.add('clear');
        console.log('Applied clear theme');
    } else if (condition.includes('cloud')) {
        app.classList.add('cloudy');
        console.log('Applied cloudy theme');
    } else if (condition.includes('rain')) {
        app.classList.add('rainy');
        console.log('Applied rainy theme');
    } else if (condition.includes('snow')) {
        app.classList.add('snowy');
        console.log('Applied snowy theme');
    } else if (condition.includes('storm') || condition.includes('thunder')) {
        app.classList.add('stormy');
        console.log('Applied stormy theme');
    }
}
```

**Step 8: Add Display Update Functions**
```javascript
updateWeatherDisplay() {
    if (!this.currentWeather) {
        console.log('No weather data to display');
        return;
    }
    
    console.log('Updating weather display with:', this.currentWeather);
    
    const weather = this.currentWeather;
    
    // Update current weather
    document.getElementById('current-location').textContent = weather.location;
    document.getElementById('current-date').textContent = weather.date;
    document.getElementById('current-temp').textContent = `${this.convertTemperature(weather.temperature)}°`;
    document.getElementById('current-condition').textContent = weather.condition;
    document.getElementById('sunrise-time').textContent = weather.sunrise;
    document.getElementById('sunset-time').textContent = weather.sunset;
    document.getElementById('temp-high').textContent = `${this.convertTemperature(weather.maxTemp)}°`;
    document.getElementById('temp-low').textContent = `${this.convertTemperature(weather.minTemp)}°`;
    
    // Update weather details
    document.getElementById('feels-like').textContent = `${this.convertTemperature(weather.feelsLike)}°${this.tempUnit === 'celsius' ? 'C' : 'F'}`;
    document.getElementById('humidity').textContent = `${weather.humidity}%`;
    document.getElementById('wind-speed').textContent = `${weather.windSpeed} km/h`;
    document.getElementById('pressure').textContent = `${weather.pressure} hPa`;
    document.getElementById('visibility').textContent = `${weather.visibility} km`;
    
    // Update weather icon
    document.getElementById('current-icon').className = `weather-icon ${this.getWeatherIcon(weather.condition)}`;
    
    // Update forecast
    this.updateForecastDisplay();
    
    console.log('Weather display updated successfully');
}

updateForecastDisplay() {
    if (!this.forecast) {
        console.log('No forecast data to display');
        return;
    }
    
    console.log('Updating forecast display with:', this.forecast);
    
    const container = document.getElementById('forecast-container');
    container.innerHTML = '';
    
    this.forecast.daily.forEach((day, index) => {
        console.log(`Creating forecast card ${index + 1}:`, day);
        
        const card = document.createElement('div');
        card.className = 'forecast-card';
        
        card.innerHTML = `
            <h3 class="forecast-day">${day.day}</h3>
            <div class="forecast-icon-container">
                <i class="forecast-icon ${this.getWeatherIcon(day.condition)}"></i>
            </div>
            <p class="forecast-condition">${day.condition}</p>
            <div class="forecast-temps">
                <p class="forecast-high">${this.convertTemperature(day.maxTemp)}°</p>
                <p class="forecast-low">${this.convertTemperature(day.minTemp)}°</p>
            </div>
        `;
        
        container.appendChild(card);
    });
    
    console.log('Forecast display updated successfully');
}
```
**Test with mock data**:
```javascript
// Add to constructor after the parsing test
this.currentWeather = testParsed;
this.forecast = { daily: [
    { day: 'Today', maxTemp: 18, minTemp: 12, condition: 'partly cloudy' },
    { day: 'Tomorrow', maxTemp: 20, minTemp: 14, condition: 'sunny' }
]};

setTimeout(() => {
    this.updateWeatherDisplay();
    this.updateBackgroundTheme();
}, 2000);
```

---

### **Phase 7: API Integration**

**Step 9: Add Geolocation Function**
```javascript
async getCurrentLocationWeather() {
    try {
        console.log('Getting current location weather...');
        this.showLoading();
        this.hideError();
        
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    console.log('Geolocation success:', position.coords);
                    const { latitude, longitude } = position.coords;
                    await this.fetchWeatherData(latitude, longitude);
                },
                (error) => {
                    console.log('Geolocation failed:', error);
                    // Fallback to default city if geolocation fails
                    this.fetchWeatherByCity('London');
                }
            );
        } else {
            console.log('Geolocation not supported');
            this.fetchWeatherByCity('London');
        }
    } catch (error) {
        console.error('getCurrentLocationWeather error:', error);
        this.showError('Failed to get weather data');
        this.hideLoading();
    }
}
```

**Step 10: Add API Fetch Functions**
```javascript
async fetchWeatherData(lat, lon) {
    try {
        console.log(`Fetching weather data for coordinates: ${lat}, ${lon}`);
        
        const [weatherResponse, forecastResponse] = await Promise.all([
            fetch(`${this.baseUrl}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`),
            fetch(`${this.baseUrl}/forecast?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`)
        ]);
        
        console.log('API responses received');
        
        if (!weatherResponse.ok || !forecastResponse.ok) {
            throw new Error('Weather data not available');
        }
        
        const weatherData = await weatherResponse.json();
        const forecastData = await forecastResponse.json();
        
        console.log('Raw weather data:', weatherData);
        console.log('Raw forecast data:', forecastData);
        
        this.currentWeather = this.parseWeatherData(weatherData);
        this.forecast = this.parseForecastData(forecastData);
        
        this.updateWeatherDisplay();
        this.updateBackgroundTheme();
        this.hideLoading();
        
        console.log('Weather data fetch completed successfully');
    } catch (error) {
        console.error('fetchWeatherData error:', error);
        this.showError('Failed to fetch weather data. Please check your API key.');
        this.hideLoading();
    }
}

async fetchWeatherByCity(city) {
    try {
        console.log(`Fetching weather data for city: ${city}`);
        this.showLoading();
        this.hideError();
        
        const weatherResponse = await fetch(
            `${this.baseUrl}/weather?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=metric`
        );
        
        console.log('City weather API response received');
        
        if (!weatherResponse.ok) {
            if (weatherResponse.status === 404) {
                throw new Error('City not found');
            }
            throw new Error('Weather data not available');
        }
        
        const weatherData = await weatherResponse.json();
        console.log('Raw city weather data:', weatherData);
        
        // Get forecast data using coordinates from weather response
        const forecastResponse = await fetch(
            `${this.baseUrl}/forecast?lat=${weatherData.coord.lat}&lon=${weatherData.coord.lon}&appid=${this.apiKey}&units=metric`
        );
        
        if (!forecastResponse.ok) {
            throw new Error('Forecast data not available');
        }
        
        const forecastData = await forecastResponse.json();
        console.log('Raw city forecast data:', forecastData);
        
        this.currentWeather = this.parseWeatherData(weatherData);
        this.forecast = this.parseForecastData(forecastData);
        
        this.updateWeatherDisplay();
        this.updateBackgroundTheme();
        this.hideLoading();
        
        console.log('City weather data fetch completed successfully');
    } catch (error) {
        console.error('fetchWeatherByCity error:', error);
        this.showError(error.message || 'City not found. Please try again.');
        this.hideLoading();
    }
}
```

**Final Step: Update init() method**
```javascript
init() {
    console.log('Initializing app...');
    this.bindEvents();
    this.getCurrentLocationWeather(); // Add this line
}
```

---

## 🔄 **Execution Flow Summary**

When the app runs, here's the exact order of execution:

1. **Page loads** → `DOMContentLoaded` event fires
2. **Constructor runs** → Sets up properties and calls `init()`
3. **`init()` runs** → Calls `bindEvents()` and `getCurrentLocationWeather()`
4. **`bindEvents()` runs** → Sets up all click/submit event listeners
5. **`getCurrentLocationWeather()` runs** → Shows loading, requests geolocation
6. **Geolocation success** → Calls `fetchWeatherData(lat, lon)`
7. **`fetchWeatherData()` runs** → Makes API calls to OpenWeatherMap
8. **API responses received** → Calls `parseWeatherData()` and `parseForecastData()`
9. **Data parsed** → Calls `updateWeatherDisplay()` and `updateBackgroundTheme()`
10. **UI updated** → Calls `hideLoading()`, user sees weather data

### **User Interaction Flow**
- **Search submitted** → `fetchWeatherByCity()` → same flow as steps 7-10
- **Temperature button clicked** → `setTempUnit()` → `updateWeatherDisplay()`
- **Location button clicked** → `getCurrentLocationWeather()` → same flow as steps 5-10

This step-by-step approach lets you build and test each piece individually before moving to the next phase!

---

## JavaScript Code Explanation

### Application Architecture

The weather application is built using a class-based architecture with the main `WeatherApp` class handling all functionality:

```javascript
class WeatherApp {
    constructor() {
        this.apiKey = 'fa2b244a839786898c55c8d9fa1bd93a';
        this.baseUrl = 'https://api.openweathermap.org/data/2.5';
        this.tempUnit = 'celsius';
        this.currentWeather = null;
        this.forecast = null;
        this.init();
    }
}
```

### Key Methods Breakdown

#### 1. **Initialization (`init()`)**
```javascript
init() {
    this.bindEvents();
    this.getCurrentLocationWeather();
}
```
- Sets up event listeners for user interactions
- Automatically fetches weather for user's current location on app load

#### 2. **Event Binding (`bindEvents()`)**
```javascript
bindEvents() {
    // Search form submission
    document.getElementById('search-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const city = document.getElementById('search-input').value.trim();
        if (city) {
            this.fetchWeatherByCity(city);
            document.getElementById('search-input').value = '';
        }
    });
    
    // Location button click
    document.getElementById('location-btn').addEventListener('click', () => {
        this.getCurrentLocationWeather();
    });
    
    // Temperature unit toggle buttons
    document.getElementById('celsius-btn').addEventListener('click', () => {
        this.setTempUnit('celsius');
    });
    
    document.getElementById('fahrenheit-btn').addEventListener('click', () => {
        this.setTempUnit('fahrenheit');
    });
}
```
- Handles form submissions, button clicks, and user interactions
- Prevents default form behavior and manages input validation

#### 3. **API Data Fetching**

**Current Weather by Coordinates:**
```javascript
async fetchWeatherData(lat, lon) {
    try {
        const [weatherResponse, forecastResponse] = await Promise.all([
            fetch(`${this.baseUrl}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`),
            fetch(`${this.baseUrl}/forecast?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`)
        ]);
        
        if (!weatherResponse.ok || !forecastResponse.ok) {
            throw new Error('Weather data not available');
        }
        
        const weatherData = await weatherResponse.json();
        const forecastData = await forecastResponse.json();
        
        this.currentWeather = this.parseWeatherData(weatherData);
        this.forecast = this.parseForecastData(forecastData);
        
        this.updateWeatherDisplay();
        this.updateBackgroundTheme();
        this.hideLoading();
    } catch (error) {
        this.showError('Failed to fetch weather data. Please check your API key.');
        this.hideLoading();
    }
}
```
- Uses `Promise.all()` to fetch current weather and forecast simultaneously
- Handles API responses and error states
- Updates UI after successful data retrieval

**Weather by City Name:**
```javascript
async fetchWeatherByCity(city) {
    try {
        this.showLoading();
        this.hideError();
        
        const weatherResponse = await fetch(
            `${this.baseUrl}/weather?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=metric`
        );
        
        if (!weatherResponse.ok) {
            if (weatherResponse.status === 404) {
                throw new Error('City not found');
            }
            throw new Error('Weather data not available');
        }
        
        const weatherData = await weatherResponse.json();
        
        // Get forecast using coordinates from weather response
        const forecastResponse = await fetch(
            `${this.baseUrl}/forecast?lat=${weatherData.coord.lat}&lon=${weatherData.coord.lon}&appid=${this.apiKey}&units=metric`
        );
        
        // ... rest of the method
    } catch (error) {
        this.showError(error.message || 'City not found. Please try again.');
        this.hideLoading();
    }
}
```
- Searches for cities using OpenWeatherMap's city search
- Uses `encodeURIComponent()` to handle special characters in city names
- Provides specific error messages for different failure scenarios

#### 4. **Data Processing**

**Weather Data Parsing:**
```javascript
parseWeatherData(data) {
    const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString('en-US', { // changes it to HH:MM format
        hour: '2-digit', // HH
        minute: '2-digit', // MM
        hour12: false
    });
    
    const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });
    
    return {
        location: `${data.name}, ${data.sys.country}`,
        temperature: data.main.temp,
        condition: data.weather[0].description,
        humidity: data.main.humidity,
        windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
        pressure: data.main.pressure,
        visibility: data.visibility ? Math.round(data.visibility / 1000) : 10,
        feelsLike: data.main.feels_like,
        maxTemp: data.main.temp_max,
        minTemp: data.main.temp_min,
        date: new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        }),
        sunrise: sunrise,
        sunset: sunset
    };
}
```
- Converts Unix timestamps to readable time formats
- Transforms wind speed from m/s to km/h for better readability
- Formats dates using JavaScript's `Intl` API for localization
- Handles missing data with fallback values

**Forecast Data Processing:**
```javascript
parseForecastData(data) {
    const dailyForecasts = [];
    const processedDates = new Set();
    
    data.list.forEach((item, index) => {
        const date = new Date(item.dt * 1000);
        const dateString = date.toDateString();
        
        if (!processedDates.has(dateString) && dailyForecasts.length < 5) {
            processedDates.add(dateString);
            
            // Find min/max temps for the day
            const dayForecasts = data.list.filter(forecast => {
                const forecastDate = new Date(forecast.dt * 1000);
                return forecastDate.toDateString() === dateString;
            });
            
            const temps = dayForecasts.map(f => f.main.temp);
            const maxTemp = Math.max(...temps);
            const minTemp = Math.min(...temps);
            
            // ... rest of processing
        }
    });
    
    return { daily: dailyForecasts };
}
```
- Groups 3-hour forecasts into daily summaries
- Calculates daily min/max temperatures from multiple data points
- Uses `Set` data structure to avoid duplicate dates
- Limits results to 5 days for UI consistency

#### 5. **UI Management**

**Dynamic Background Updates:**
```javascript
updateBackgroundTheme() {
    if (!this.currentWeather) return;

    const app = document.getElementById('app');
    const condition = this.currentWeather.condition.toLowerCase();
    
    // Remove all theme classes
    app.classList.remove('clear', 'cloudy', 'rainy', 'snowy', 'stormy');
    
    // Add appropriate theme class based on weather condition
    if (condition.includes('clear') || condition.includes('sunny')) {
        app.classList.add('clear');
    } else if (condition.includes('cloud')) {
        app.classList.add('cloudy');
    } else if (condition.includes('rain')) {
        app.classList.add('rainy');
    } else if (condition.includes('snow')) {
        app.classList.add('snowy');
    } else if (condition.includes('storm') || condition.includes('thunder')) {
        app.classList.add('stormy');
    }
}
```
- Dynamically changes CSS classes based on weather conditions
- Uses string matching to categorize weather descriptions
- Provides smooth transitions between different weather themes

**Temperature Conversion:**
```javascript
convertTemperature(temp) {
    return this.tempUnit === 'fahrenheit' ? Math.round((temp * 9/5) + 32) : Math.round(temp);
}

setTempUnit(unit) {
    this.tempUnit = unit;
    
    // Update button states
    document.getElementById('celsius-btn').classList.toggle('active', unit === 'celsius');
    document.getElementById('fahrenheit-btn').classList.toggle('active', unit === 'fahrenheit');
    
    // Update displayed temperatures
    if (this.currentWeather) {
        this.updateWeatherDisplay();
    }
}
```
- Handles conversion between Celsius and Fahrenheit
- Updates UI button states and re-renders temperature displays
- Maintains user preference throughout the session

#### 6. **Error Handling & User Feedback**

**Loading States:**
```javascript
showLoading() {
    document.getElementById('loading').classList.remove('hidden');
    document.getElementById('main-content').classList.add('hidden');
}

hideLoading() {
    document.getElementById('loading').classList.add('hidden');
    document.getElementById('main-content').classList.remove('hidden');
}
```
- Manages skeleton loader visibility during API calls
- Provides visual feedback for better user experience

**Error Management:**
```javascript
showError(message) {
    const errorElement = document.getElementById('error-message');
    const errorText = document.getElementById('error-text');
    errorText.textContent = message;
    errorElement.classList.remove('hidden');
    
    // Auto-hide error after 5 seconds
    setTimeout(() => {
        errorElement.classList.add('hidden');
    }, 5000);
}
```
- Displays user-friendly error messages
- Automatically dismisses errors after 5 seconds
- Handles different error scenarios (network, API, city not found)

#### 7. **Geolocation Integration**

```javascript
getCurrentLocationWeather() {
    try {
        this.showLoading();
        this.hideError();
        
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const { latitude, longitude } = position.coords;
                    await this.fetchWeatherData(latitude, longitude);
                },
                () => {
                    // Fallback to default city if geolocation fails
                    this.fetchWeatherByCity('London');
                }
            );
        } else {
            this.fetchWeatherByCity('London');
        }
    } catch (error) {
        this.showError('Failed to get weather data');
        this.hideLoading();
    }
}
```
- Uses browser's Geolocation API to get user's coordinates
- Provides fallback behavior when geolocation is denied or unavailable
- Handles permissions and browser compatibility issues

### Application Flow

1. **Initialization**: App starts and requests user's location
2. **Data Fetching**: Retrieves weather data from OpenWeatherMap API
3. **Data Processing**: Parses and formats API responses
4. **UI Updates**: Updates DOM with weather information and background theme
5. **User Interaction**: Handles search queries and temperature unit changes
6. **Error Handling**: Manages API failures and user feedback

### Key Programming Concepts Used

- **Async/Await**: For handling API calls and asynchronous operations
- **Promise.all()**: For concurrent API requests
- **ES6 Classes**: Object-oriented structure for better code organization
- **DOM Manipulation**: Dynamic content updates and event handling
- **Error Handling**: Try-catch blocks and user-friendly error messages
- **Data Transformation**: Converting API responses to application-friendly formats
- **Local Storage**: Could be extended to cache user preferences
- **Responsive Design**: CSS media queries for different screen sizes