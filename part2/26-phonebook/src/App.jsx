import { useEffect, useState } from 'react'
import FilterInput from './components/FilterInput'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'
import personsService, { logFailure } from './services/persons'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [phone, setPhone] = useState('')
  const [searchText, setSearchText] = useState('')

  useEffect(() => {
    personsService.getAll()
      .then((response) => {
        setPersons(response)
      })
      .catch(logFailure('Get All'))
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
    const person = persons.find((p) => p.name === name)
    if (person) {
      if (person.phone === phone) {
        alert(`${name} is already added to phonebook with this phone number (${phone}).`)
        return
      }
      const confirmedUpdate = window.confirm(`${name} is already added to phonebook. Do you want to update the phone number`)

      if (confirmedUpdate) {
        const updatedPerson = { ...person, phone }
        personsService.update(updatedPerson)
          .then((response) => {
            setPersons(persons.map((p) => person.id === p.id ? response : p))
            setNewName('')
            setPhone('')
          })
      }
      return
    }

    personsService.create({ name, phone })
      .then((response) => {
        setPersons(persons.concat(response))
        setNewName('')
        setPhone('')
      })
      .catch(logFailure('Create'))
  }

  const removePerson = (id) => {
    setPersons((_persons) =>
      _persons.filter((person) => person.id != id)
    )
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
      <Persons
        searchText={searchText}
        persons={persons}
        onPersonDeleted={removePerson}
      />
    </div>
  )
}

export default App
