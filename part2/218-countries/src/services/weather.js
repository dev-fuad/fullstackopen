import axios from "axios"

const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

const get = (latlng) =>
  axios.get(BASE_URL, {
    params: {
      lat: latlng[0],
      lon: latlng[1],
      appid: API_KEY,
      units: 'metric'
    }
  }).then((response) => response.data)

export default { get }
