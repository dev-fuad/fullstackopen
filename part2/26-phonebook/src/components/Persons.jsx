import personsService from "../services/persons"

const Person = ({ person, onPersonDeleted }) => {
  const onDelete = () => {
    const confirmed = window.confirm(`Are you sure you want to delete ${person.name}`)

    if (confirmed) {
      personsService.remove(person.id)
        .then(() => onPersonDeleted(person))
        .catch((error) => onPersonDeleted(person, error))
    }
  }

  return (
    <p>
      <span>{person.name} <small>{person.phone}</small> </span>
      <button onClick={onDelete}><small>delete</small></button>
    </p>
  )
}

const Persons = ({ searchText, persons, onPersonDeleted }) => {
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
        <Person
          key={person.id}
          person={person}
          onPersonDeleted={onPersonDeleted}
        />
      ))}
    </div>
  )
}

export default Persons
