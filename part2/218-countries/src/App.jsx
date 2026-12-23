import { useEffect, useState } from "react"

import CountriesList from './components/CountriesList'
import CountryDetails from './components/CountryDetails'
import SearchInput from './components/SearchInput'
import countriesService from './services/countries'

const App = () => {
  const [filter, setFilter] = useState('')
  const [countries, setCountries] = useState([])
  const [filteredCountries, setFilteredCountries] = useState([])
  const [selectedCountry, setSelectedCountry] = useState()

  useEffect(() => {
    countriesService.getAll()
      .then(setCountries)
      .catch((error) => console.log('Fetch countries failed with ', error))
  }, [])

  const updateFilter = (text) => {
    setFilter(text)
    const filtered = countriesService.filter(countries, text)
    setFilteredCountries(filtered)

    if (filtered.length === 1) {
      setSelectedCountry(filtered[0])
    }
  }

  return (
    <div>
      <SearchInput value={filter} onChange={updateFilter} />

      <CountriesList countries={filteredCountries} select={setSelectedCountry} />

      <CountryDetails country={selectedCountry} />
    </div>
  )
}

export default App
