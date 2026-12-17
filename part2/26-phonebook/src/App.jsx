import { useState } from 'react'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', phone: '040-123456', id: 1 },
    { name: 'Ada Lovelace', phone: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', phone: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', phone: '39-23-6423122', id: 4 }
  ])
  const [newName, setNewName] = useState('')
  const [phone, setPhone] = useState('')
  const [searchText, setSearchText] = useState('')

  const updateName = (event) => {
    setNewName(event.target.value)
  }

  const updatePhone = (event) => {
    setPhone(event.target.value)
  }

  const search = (event) => {
    setSearchText(event.target.value)
  }

  const filteredList = (() => {
    const searchQuery = searchText.trimStart()
    if (!searchQuery) {
      return persons
    }

    return persons.filter(
      (person) => person.name.toLowerCase().includes(searchQuery)
    )
  })()

  const addPerson = (event) => {
    event.preventDefault()
    const name = newName.trim()
    if (!name) {
      alert("Enter a name to add")
      return
    }
    if (persons.some((person) => person.name === name)) {
      alert(`${name} is already added to phonebook`)
      return
    }
    const id = (persons[persons.length - 1].id ?? 0) + 1;
    setPersons(persons.concat({ id, name, phone }))
    setNewName('')
    setPhone('')
  }

  return (
    <div>
      <h2>Phonebook</h2>
      Search: 
      <input name="search" value={searchText} onChange={search} />
      <h2>Add new</h2>
      <form onSubmit={addPerson}>
        <div>
          name: <input name="new-name" value={newName} onChange={updateName} />
          <br />
          phone: <input name="new-phone" value={phone} onChange={updatePhone} />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      <div>
        {filteredList.map((person) => (
          <p key={person.name}>{person.name} <small>{person.phone}</small></p>
        ))}
      </div>
    </div>
  )
}

export default App
