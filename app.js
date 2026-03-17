// This file contains the JavaScript logic for the SkyFetch Weather Dashboard application.

const apiKey = 'YOUR_API_KEY'; // Replace with your actual API key
const cityInput = document.getElementById('city-input');
const searchButton = document.getElementById('search-button');
const weatherDisplay = document.getElementById('weather-display');
const loadingSpinner = document.getElementById('loading-spinner');
const errorMessage = document.getElementById('error-message');

async function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    showLoading();
    try {
        const response = await axios.get(url);
        displayWeather(response.data);
    } catch (error) {
        handleError(error);
    } finally {
        hideLoading();
    }
}

function displayWeather(data) {
    const { name, main, weather } = data;
    weatherDisplay.innerHTML = `
        <h2>${name}</h2>
        <p>Temperature: ${main.temp} °C</p>
        <p>Condition: ${weather[0].description}</p>
    `;
    errorMessage.textContent = '';
}

function handleError(error) {
    if (error.response && error.response.status === 404) {
        errorMessage.textContent = 'City not found. Please try again.';
    } else {
        errorMessage.textContent = 'An error occurred. Please try again later.';
    }
    weatherDisplay.innerHTML = '';
}

function showLoading() {
    loadingSpinner.style.display = 'flex';
    searchButton.disabled = true;
}

function hideLoading() {
    loadingSpinner.style.display = 'none';
    searchButton.disabled = false;
}

function searchWeather() {
    const city = cityInput.value.trim();
    if (city === '') {
        errorMessage.textContent = 'Please enter a city name.';
        return;
    }
    errorMessage.textContent = '';
    getWeather(city);
    cityInput.value = '';
}

// Event listeners
searchButton.addEventListener('click', searchWeather);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchWeather();
    }
});

// Initial load
document.addEventListener('DOMContentLoaded', () => {
    weatherDisplay.innerHTML = '<p>Welcome! Enter a city name to get the weather.</p>';
});

searchButton.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
        cityInput.value = '';
    } else {
        errorMessage.textContent = 'Please enter a city name.';
    }
});

cityInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        searchButton.click();
    }
});

// Initial welcome message
weatherDisplay.innerHTML = '<h2>Welcome to SkyFetch! Enter a city to get the weather.</h2>';