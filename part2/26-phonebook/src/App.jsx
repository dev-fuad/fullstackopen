import { useState } from 'react'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', phone: '12-34-567890' }
  ])
  const [newName, setNewName] = useState('')
  const [phone, setPhone] = useState('')

  const updateName = (event) => {
    setNewName(event.target.value)
  }

  const updatePhone = (event) => {
    setPhone(event.target.value)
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
    setPersons(persons.concat({ name, phone }))
    setNewName('')
    setPhone('')
  }

  return (
    <div>
      <h2>Phonebook</h2>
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
        {persons.map((person) => (
          <p key={person.name}>{person.name} <small>{person.phone}</small></p>
        ))}
      </div>
    </div>
  )
}

export default App
