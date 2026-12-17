const Persons = ({ searchText, persons }) => {
  const filteredList = (() => {
    const searchQuery = searchText.trimStart()
    if (!searchQuery) {
      return persons
    }

    return persons.filter(
      (person) => person.name.toLowerCase().includes(searchQuery)
    )
  })()

  return (
    <div>
      {filteredList.map((person) => (
        <p key={person.name}>{person.name} <small>{person.phone}</small></p>
      ))}
    </div>
  )
}

export default Persons
