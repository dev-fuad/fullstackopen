import axios from "axios";

const BASE_URL = 'https://studies.cs.helsinki.fi/restcountries'

const getAll = () =>
  axios.get(`${BASE_URL}/api/all`)
    .then((response) =>
      response.data.filter(c => !c.name.common.includes('Isr')))

const filter = (countries, filter) => {
  const filtered = countries.filter(
    (country) => country.name.official.toLowerCase().includes(filter.trim().toLowerCase())
  )

  return filtered.length === countries.length ? [] : filtered
}

export default { getAll, filter }
