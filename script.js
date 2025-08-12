class WeatherApp {
    constructor() {
        this.apiKey = 'fa2b244a839786898c55c8d9fa1bd93a'
        this.baseUrl = 'https://api.openweathermap.org/data/2.5'
        this.tempUnit = 'celsius'
        this.currentWeather = null
        this.forecast = null
        this.init()
    }

    init() {
        this.bindEvents()
        this.getCurrentLocationWeather()
    }

    bindEvents() {
        document.getElementById('searchForm').addEventListener('submit', (event) => {
            event.preventDefault()
            let city = document.getElementById('searchInput').value.trim()
            if (city) {
                this.fetchWeatherByCity(city)
                document.getElementById('searchInput').value = ''
            }
        })

        document.getElementById('locationBtn').addEventListener('click', () => {
            this.getCurrentLocationWeather()
        })

        document.getElementById('celsiusBtn').addEventListener('click', () => {
            this.setTempUnit('celsius')
        })

        document.getElementById('fahrenheitBtn').addEventListener('click', () => {
            this.setTempUnit('fahrenheit')
        })
    }

    setTempUnit(unit) {
        this.tempUnit = unit // sets the unit to the active unit selected

        document.getElementById('celsiusBtn').classList.toggle('active', unit === 'celsius')
        document.getElementById('fahrenheitBtn').classList.toggle('active', unit === 'fahrenheit')

        // Update displayed temperatures
        if (this.currentWeather) {
            this.updateWeatherDisplay()
        }
    }

    convertTemperature(temp) {
        return this.tempUnit === 'fahrenheit' ? Math.round((temp * 9/5) + 32) : Math.round(temp)
    }

    // This function handles errors for all error messages
    showError(message) {
        const errorElement = document.getElementById('errorMessage')
        const errorText = document.getElementById('errorText')
        errorText.innerText = message
        errorElement.classList.remove('hidden')

        setTimeout(() => {
            errorElement.classList.add('hidden')
        }, 5000);
    }

    hideError() {
        document.getElementById('errorMessage').classList.add('hidden')
    }

    showLoading() {
        document.getElementById('loading').classList.remove('hidden')
        document.getElementById('main-content').classList.add('hidden')
    }

    hideLoading() {
        document.getElementById('loading').classList.add('hidden')
        document.getElementById('main-content').classList.remove('hidden')
    }

    async getCurrentLocationWeather() {
        try {
            this.showLoading()
            this.hideError()

            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    async (position) => {
                        const {latitude, longitude} = position.coords
                        await this.fetchWeatherData(latitude, longitude)
                    }, () => {
                        // Fallback to default city if geolocation fails
                        this.fetchWeatherByCity('Lagos')
                    }
                )
            } else {
                this.fetchWeatherByCity('Lagos')
            }
        } catch (error) {
            this.showError('Failed to fetch weather data')
            this.hideLoading()
        }
    }

    async fetchWeatherData(latitude, longitude) {
        try {
            const [weatherResponse, forecastResponse] = await Promise.all([
                fetch(`${this.baseUrl}/weather?lat=${latitude}&lon=${longitude}&appid=${this.apiKey}&units=metric`),
                fetch(`${this.baseUrl}/forecast?lat=${latitude}&lon=${longitude}&appid=${this.apiKey}&units=metric`)
            ])

            if (!weatherResponse.ok || !forecastResponse.ok) {
                throw new Error("Weather data not available"); 
            }

            const weatherData = await weatherResponse.json()
            const forecastData = await forecastResponse.json()

            this.currentWeather = this.parseWeatherData(weatherData)
            this.forecast = this.parseForecastData(forecastData)

            this.updateWeatherDisplay()
            this.updateBackgroundTheme()
            this.hideLoading()
        } catch (error) {
            this.showError('Failed to fetch weather data. Please check your API key.')
            this.hideLoading()
        }
    }

    async fetchWeatherByCity(city) {
        try {
            this.showLoading()
            this.hideError()

            const weatherResponse = await fetch(`${this.baseUrl}/weather?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=metric`)

            if (!weatherResponse.ok) {
                if (weatherResponse.status === 404) {
                    throw new Error("City not found");
                }
                throw new Error("Weather data not available");
            }

            const weatherData = await weatherResponse.json()

            // Get forecast data using coordinates from weather response
            const forecastResponse = await fetch(`${this.baseUrl}/forecast?lat=${weatherData.coord.lat}&lon=${weatherData.coord.lon}&appid=${this.apiKey}&units=metric`)

            if (!forecastResponse.ok) {
                throw new Error("Forecast data not available ");
            }

            const forecastData = await forecastResponse.json()

            this.currentWeather = this.parseWeatherData(weatherData)
            this.forecast = this.parseForecastData(forecastData)

            this.updateWeatherDisplay()
            this.updateBackgroundTheme()
            this.hideLoading()
        } catch (error) {
            this.showError(error.message || 'City not found. Please try again')
            this.hideLoading()
        }
    }

    parseWeatherData(data) {
        const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        })

        const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        })

    // Handle missing country code greacefully
        let locationDisplay = data.name
        if (data.sys.country && data.sys.country !== '') {
            locationDisplay = `${data.name}, ${data.sys.country}`
        }
        

        return {
            location: locationDisplay,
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
        }
    }

    parseForecastData(data) {
        const dailyForecasts = []
        const processedDates = new Set()

        data.list.forEach((item, index) => {
            const date = new Date(item.dt * 1000)
            const dateString = date.toDateString()

            if (!processedDates.has(dateString) && dailyForecasts.length < 5) {
                processedDates.add(dateString)

            // Find min/max temps for the day
                const dayForecasts = data.list.filter(forecast => {
                    const forecastDate = new Date(forecast.dt * 1000)
                    return forecastDate.toDateString() === dateString
                })

                const temps = dayForecasts.map(f => f.main.temp)
                const maxTemp = Math.max(...temps)
                const minTemp = Math.min(...temps)

                let dayName
                if (index === 0) {
                    dayName = 'Today'
                } else if (index <= 8){
                    dayName = 'Tomorrow'
                } else {
                    dayName = date.toLocaleDateString('en-US', { weekday: 'long' })
                }

                dailyForecasts.push({
                    day: dayName,
                    date: date.toISOString().split('T')[0], // "2025-08-10T15:30:00.000Z" split the T part and pick one portion ("2023-08-10")
                    maxTemp: maxTemp,
                    minTemp: minTemp,
                    condition: item.weather[0].description
                })
            }
        });
        return { daily: dailyForecasts }
    }

    updateWeatherDisplay() {
        if (!this.currentWeather) return

        const weather = this.currentWeather

        // update current weather
        document.getElementById('currentLocation').innerText = weather.location
        document.getElementById('currentDate').innerText = weather.date
        document.getElementById('currentTemp').innerText = `${this.convertTemperature(weather.temperature)}°${this.tempUnit === 'celsius' ? 'C' : 'F'}`
        document.getElementById('currentCondition').innerText = weather.condition
        document.getElementById('sunriseTime').innerText = weather.sunrise
        document.getElementById('sunsetTime').innerText = weather.sunset
        document.getElementById('tempHigh').innerText = `${this.convertTemperature(weather.maxTemp)}°${this.tempUnit === 'celsius' ? 'C' : 'F'}`
        document.getElementById('tempLow').innerText = `${this.convertTemperature(weather.minTemp)}°${this.tempUnit === 'celsius' ? 'C' : 'F'}`

        // Update weather details
        document.getElementById('feelsLike').innerText = `${this.convertTemperature(weather.feelsLike)}°${this.tempUnit === 'celsius' ? 'C' : 'F'}`
        document.getElementById('humidity').innerText = `${weather.humidity}%`
        document.getElementById('windSpeed').innerText = `${weather.windSpeed} km/h`
        document.getElementById('pressure').innerText = `${weather.pressure} hPa`
        document.getElementById('visibility').innerText = `${weather.visibility} km`

        document.getElementById('current-icon').className = `weather-icon ${this.getWeatherIcon(weather.condition)}`

        this.updateForecastDisplay()
    }

    updateForecastDisplay() {
        if (!this.forecast) return

        const forecastContainer = document.getElementById('forecastContainer')
        forecastContainer.innerHTML = ''

        this.forecast.daily.forEach(day => {
            const card = document.createElement('div')
            card.className = 'forecast-card'

            card.innerHTML = `
                <h3 class='forecast-day'>${day.day}</h3>
                <div class='forecast-icon-container'>
                    <i class='forecast-icon ${this.getWeatherIcon(day.condition)}'></i>
                </div>
                <p class='forecast-condition'>${day.condition}</p>

                <div class='forecast-temps'>
                    <p class='forecast-high'>${this.convertTemperature(day.maxTemp)}°${this.tempUnit === 'celsius' ? 'C' : 'F'}</p>
                    <p class='forecast-low'>${this.convertTemperature(day.minTemp)}°${this.tempUnit === 'celsius' ? 'C' : 'F'}</p>
                </div>
            `
            forecastContainer.appendChild(card)
        })
    }

    getWeatherIcon(condition) {
        const conditionLower = condition.toLowerCase()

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
        if (conditionLower.includes('mist') || conditionLower.includes('fog') || conditionLower.includes('haze')) {
            return 'fas fa-smog';
        }
        return 'fas fa-cloud'
    }

    updateBackgroundTheme() {
        if (!this.currentWeather) return

        const app = document.getElementById('app')
        const condition = this.currentWeather.condition.toLowerCase()

        // Remove all theme classes
        app.classList.remove('clear', 'cloudy', 'rainy', 'snowy', 'stormy')

        // Add appropriate theme class
        if (condition.includes('clear') || condition.includes('sunny')) {
            app.classList.add('clear')
        } else if(condition.includes('cloud')) {
            app.classList.add('cloudy')
        } else if(condition.includes('rain')) {
            app.classList.add('rainy')
        } else if(condition.includes('snow')) {
            app.classList.add('snowy')
        }  else if(condition.includes('storm') || condition.includes('thunder')) {
            app.classList.add('stormy')
        } 

        this.updateWeatherParticles(condition)
    }

    updateWeatherParticles(condition) {
        const particlesContainer = document.getElementById('weather-particles');
        particlesContainer.innerHTML = ''; // Clear existing particles
        
        const conditionLower = condition.toLowerCase();
        
        if (conditionLower.includes('rain') && !conditionLower.includes('drizzle')) {
            this.createRainParticles(particlesContainer);
        } else if (conditionLower.includes('drizzle')) {
            this.createDrizzleParticles(particlesContainer);
        } else if (conditionLower.includes('snow')) {
            this.createSnowParticles(particlesContainer);
        } else if (conditionLower.includes('cloud')) {
            this.createCloudParticles(particlesContainer);
        } else if (conditionLower.includes('clear') || conditionLower.includes('sunny')) {
            this.createSparkleParticles(particlesContainer);
        } else if (conditionLower.includes('storm') || conditionLower.includes('thunder')) {
            this.createLightningParticles(particlesContainer);
        }
    }

    createRainParticles(container) {
        const particleCount = 100;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle rain-particle';
            
            // Random positioning
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 2 + 's';
            particle.style.animationDuration = (Math.random() * 0.5 + 0.8) + 's';
            
            container.appendChild(particle);
        }
    }

    createDrizzleParticles(container) {
        const particleCount = 60;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle drizzle-particle';
            
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 3 + 's';
            particle.style.animationDuration = (Math.random() * 0.5 + 1.5) + 's';
            
            container.appendChild(particle);
        }
    }

    createSnowParticles(container) {
        const particleCount = 50;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle snow-particle';
            
            // Random size for snowflakes
            const size = Math.random() * 6 + 4;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 5 + 's';
            particle.style.animationDuration = (Math.random() * 2 + 3) + 's';
            
            container.appendChild(particle);
        }
    }

    createCloudParticles(container) {
        const particleCount = 8;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle cloud-particle';
            
            // Random vertical positioning
            particle.style.top = Math.random() * 60 + '%';
            particle.style.animationDelay = Math.random() * 10 + 's';
            particle.style.animationDuration = (Math.random() * 10 + 20) + 's';
            
            // Random opacity
            particle.style.opacity = Math.random() * 0.3 + 0.2;
            
            container.appendChild(particle);
        }
    }

    createSparkleParticles(container) {
        const particleCount = 30;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle sparkle-particle';
            
            // Random positioning across the screen
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 4 + 's';
            particle.style.animationDuration = (Math.random() * 2 + 2) + 's';
            
            container.appendChild(particle);
        }
    }

    createLightningParticles(container) {
        const particleCount = 5;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle lightning-particle';
            
            // Random positioning
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 30 + '%';
            particle.style.animationDelay = Math.random() * 6 + 's';
            particle.style.animationDuration = (Math.random() * 2 + 4) + 's';
            
            // Random rotation for more natural lightning
            particle.style.transform = `rotate(${Math.random() * 20 - 10}deg)`;
            
            container.appendChild(particle);
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new WeatherApp()
})