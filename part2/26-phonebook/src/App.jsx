import axios from 'axios'
import { useEffect, useState } from 'react'
import FilterInput from './components/FilterInput'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [phone, setPhone] = useState('')
  const [searchText, setSearchText] = useState('')

  useEffect(() => {
    axios
      .get('http://localhost:3001/persons')
      .then((response) => {
        setPersons(response.data)
      })
  }, [])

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

    axios
      .post("http://localhost:3001/persons", { name, phone })
      .then((response) => {
        setPersons(persons.concat(response.data))
        setNewName('')
        setPhone('')
      })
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
