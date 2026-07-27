
let api = import.meta.env.VITE_WEATHER_API_KEY;

async function getWeatherData(city) {
    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api}&units=metric`
    );
    const data = await response.json();
    console.log(data);
    return data;

}

export default getWeatherData;