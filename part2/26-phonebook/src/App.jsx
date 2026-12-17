import { useState } from 'react'
import FilterInput from './components/FilterInput'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'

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
      <FilterInput searchText={searchText} search={search} />
      <h2>Add new</h2>
      <PersonForm
        name={newName}
        phone={phone}
        updateName={updateName}
        updatePhone={updatePhone}
        addPerson={addPerson}
      />
      <h2>Numbers</h2>
      <Persons searchText={searchText} persons={persons} />
    </div>
  )
}

export default App
