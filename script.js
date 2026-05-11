/* MAP */

const map = L.map('map').setView([20, 0], 2);

/* TILE */

L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '© OpenStreetMap'
    }
).addTo(map);

/* COUNTRY DATA */

let countriesData = [];

/* FETCH API */

fetch('https://restcountries.com/v3.1/all')

    .then(res => res.json())

    .then(data => {

        countriesData = data;

        data.forEach(country => {

            if (country.latlng) {

                const marker = L.marker([
                    country.latlng[0],
                    country.latlng[1]
                ]).addTo(map);

                marker.bindPopup(`
                <b>${country.name.common}</b>
                <br>
                Population:
                ${country.population.toLocaleString()}
            `);

                marker.on('click', () => {

                    showCountryDetails(country);

                });

            }

        });

    });

/* SHOW DETAILS */

function showCountryDetails(country) {

    document.getElementById(
        "countryName"
    ).innerText =
        country.name.common;

    document.getElementById(
        "population"
    ).innerText =
        country.population.toLocaleString();

    document.getElementById(
        "region"
    ).innerText =
        country.region;

    document.getElementById(
        "capital"
    ).innerText =
        country.capital
            ? country.capital[0]
            : "N/A";

}

/* SEARCH */

document
    .getElementById("searchInput")
    .addEventListener("keyup", function () {

        const value =
            this.value.toLowerCase();

        const country =
            countriesData.find(c =>
                c.name.common
                    .toLowerCase()
                    .includes(value)
            );

        if (country) {

            map.setView(
                [
                    country.latlng[0],
                    country.latlng[1]
                ],
                4
            );

            showCountryDetails(country);

        }

    });