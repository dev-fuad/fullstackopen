const CountriesList = ({ countries, select }) => {
  if (countries.length > 10) {
    return <p>Too many matches, specify another filter</p>
  }

  return (
    <ul>
      {countries.map((country) => (
        <li key={country.cca2}>
          <span>{country.name.official} </span>
          <button onClick={() => select(country)}>Show</button>
        </li>
      ))}
    </ul>
  )
}

export default CountriesList
