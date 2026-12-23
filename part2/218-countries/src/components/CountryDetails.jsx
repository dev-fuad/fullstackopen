import { useEffect, useState } from "react"
import weatherService from '../services/weather'

const CountryDetails = ({ country }) => {
  const [weather, setWeather] = useState()

  useEffect(() => {
    if (country?.capitalInfo?.latlng) {
      weatherService.get(country.capitalInfo.latlng)
        .then(setWeather)
    }
  }, [country])

  if (!country) {
    return null
  }

  return (
    <>
      <h2>{country.name.official}</h2>
      <p>Capital: {country.capital.join(', ')}</p>
      <p>Area: {country.area}</p>

      <h3>Languages:</h3>
      <ul>
        {Object.values(country.languages).map((l) => <li key={l}>{l}</li>)}
      </ul>
      <img src={country.flags.svg} alt={country.name.official} width={300} />

      {weather && (
        <>
          <h2>Waether in {country.capital[0]}</h2>
          <p>Temperature - {weather.main.temp}° Celsius</p>
          <img src={`https://openweathermap.org/payload/api/media/file/${weather.weather[0].icon}.png`} alt={weather.weather[0].description} />
          <p>Wind {weather.wind.speed} m/s</p>
        </>
      )}
    </>
  )
}

export default CountryDetails
