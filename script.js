document.getElementById("btn").onclick = function() {
    const city = document.getElementById("input").value;

    if(city === "") {
        alert("Please enter city name");
        return;
    }

    fetchAndDisplayWeather(city);
}

function fetchAndDisplayWeather(city) {
    const apiKey = "15bc951d12444f34db8df878e9ce9adb";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=th`;

    fetch(url)
    .then(response => {
        if(!response.ok) {
            throw new Error("Network response was not OK " + response.statusText);
        }
        return response.json();
    })
    .then(data => {
        const area = document.getElementById("weather-area");
        area.innerHTML = `
            <h2>${data.name}</h2>
            <p>${data.main.temp} C</p>
            <p>${data.weather[0].description}</p>
            <p>💧ความชื้น ${data.main.humidity}%</p>
            <p>🍃ลม ${data.wind.speed} km/h</p>
        `;
    })
    .catch(error => {
        console.log("There was a problem with the fetch operation", error);
        alert("Do not found this city, Please try again");
    })
}