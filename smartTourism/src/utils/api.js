import axios from 'axios';

const API_COUNTRIES_BASE = 'https://www.apicountries.com/countries';

async function fetchFromCountries(query) {
  const url = `${API_COUNTRIES_BASE}?q=${encodeURIComponent(query)}`;
  const { data } = await axios.get(url);
  return data;
}

export async function searchCountries(query) {
  const data = await fetchFromCountries(query);
  return Array.isArray(data) ? data : [data];
}

export async function getCountryByCode(code) {
  const data = await fetchFromCountries(code);
  const list = Array.isArray(data) ? data : [data];
  return list.find(c => c.cca3 === code) || list[0];
}

export async function getAllCountries() {
  const data = await fetchFromCountries('all');
  return Array.isArray(data) ? data : [data];
}

export async function getWeatherForecast(lat, lon) {
  return {
    list: [
      { main: { temp: 20, humidity: 65, feels_like: 19 }, weather: [{ description: 'partly cloudy' }], wind: { speed: 3 }, dt_txt: '2026-06-13 12:00:00' },
      { main: { temp: 22, humidity: 60, feels_like: 21 }, weather: [{ description: 'sunny' }], wind: { speed: 2 }, dt_txt: '2026-06-14 12:00:00' },
      { main: { temp: 18, humidity: 70, feels_like: 18 }, weather: [{ description: 'showers' }], wind: { speed: 4 }, dt_txt: '2026-06-15 12:00:00' }
    ]
  };
}

export async function getAttractions(lat, lon) {
  return [
    { name: 'City Center Spot', kinds: 'sightseeing', lat, lon },
    { name: 'Cultural Heritage Site', kinds: 'monument', lat: lat + 0.01, lon: lon - 0.01 },
    { name: 'Popular Landmark', kinds: 'landmark', lat: lat - 0.01, lon: lon + 0.01 }
  ];
}
