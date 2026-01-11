
const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");
const apiKey = "b34102ad7046abcc6f4fcec33cf3e5d1";

weatherForm.addEventListener("submit", async event => {

    event.preventDefault();

    const city = cityInput.value;

    if(city) {
        try {
            const weatherData = await getWeatherData(city);
            displayWeatherInfo(weatherData);
        } catch (error) {
            console.error(error);
            displayError("An error occurred while fetching the weather data.");
        }

    }
    else {
        displayError("Please enter a city name.");
    }
});

async function getWeatherData(city) {

    const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response =  await fetch(apiURL);

    console.log(response);

    if(!response.ok) {
        try{
            throw new Error("Could not get weather data");
        } catch (error) {
            console.error(error);
            displayError("An error occurred while fetching the weather data.");
        }
    }
    const data = await response.json();

    return data;

}

function displayWeatherInfo(data) {
    console.log(data);

    const {name: city, main: {temp, humidity}, weather: [{description,id}]} = data;

    card.textContent = "";
    card.style.display = "flex";

    const cityDisplay = document.createElement("h1");
    const tempDisplay = document.createElement("p");
    const humidityDisplay = document.createElement("p");
    const descDisplay = document.createElement("p");
    const weatherEmoji = document.createElement("p");

    cityDisplay.textContent = city;
    tempDisplay.textContent = `Temperature: ${(temp).toFixed(1)} °C`;
    humidityDisplay.textContent = `Humidity: ${humidity}%`;
    descDisplay.textContent = `Conditions: ${description}`;
    weatherEmoji.textContent = getWeatherEmoji(id);

    tempDisplay.classList.add("tempDisplay");
    cityDisplay.classList.add("cityDisplay");
    humidityDisplay.classList.add("humidityDisplay");
    descDisplay.classList.add("descDisplay");
    weatherEmoji.classList.add("weatherEmoji");

    card.appendChild(tempDisplay);
    card.appendChild(cityDisplay);
    card.appendChild(humidityDisplay);
    card.appendChild(descDisplay);
    card.appendChild(weatherEmoji);

}

function getWeatherEmoji(weatherID) {
    switch(true) {
        case weatherID >= 200 && weatherID < 300:
            return "⛈️"; // Thunderstorm
        case weatherID >= 300 && weatherID < 500:
            return "🌦️"; // Drizzle
        case weatherID >= 500 && weatherID < 600:
            return "🌧️"; // Rain
        case weatherID >= 600 && weatherID < 700:
            return "❄️"; // Snow
        case weatherID >= 700 && weatherID < 800:
            return "🌫️"; // Atmosphere
        case weatherID === 800:
            return "☀️"; // Clear
        case weatherID > 800 && weatherID < 900:
            return "☁️"; // Clouds
        default:
            return "❓"; // Default/Unknown
    }

}

function displayError(message) {

    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add("errorDisplay");

    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errorDisplay);
}