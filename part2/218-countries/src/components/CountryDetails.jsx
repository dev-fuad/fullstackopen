const CountryDetails = ({ country }) => {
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
    </>
  )
}

export default CountryDetails
