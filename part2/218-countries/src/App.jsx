import { useEffect, useState } from "react"

import CountriesList from './components/CountriesList'
import CountryDetails from './components/CountryDetails'
import SearchInput from './components/SearchInput'
import countriesService from './services/countries'

const App = () => {
  const [filter, setFilter] = useState('')
  const [countries, setCountries] = useState([])

  useEffect(() => {
    countriesService.getAll()
      .then(setCountries)
      .catch((error) => console.log('Fetch countries failed with ', error))
  }, [])

  const filteredCountries = countriesService.filter(countries, filter)

  const selectedCountry = filteredCountries.length === 1 ? filteredCountries[0] : null

  return (
    <div>
      <SearchInput value={filter} onChange={setFilter} />

      <CountriesList countries={filteredCountries} />

      <CountryDetails country={selectedCountry} />
    </div>
  )
}

export default App
