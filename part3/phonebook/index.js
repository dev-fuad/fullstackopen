import express from "express"

const app = express()
const port = 3001

const data = [
    {
      "id": "1",
      "name": "Arto Hellas",
      "number": "040-123456"
    },
    {
      "id": "2",
      "name": "Ada Lovelace",
      "number": "39-44-5323523"
    },
    {
      "id": "3",
      "name": "Dan Abramov",
      "number": "12-43-234345"
    },
    {
      "id": "4",
      "name": "Mary Poppendieck",
      "number": "39-23-6423123"
    }
]

app.get("/", (req, res) => {
  res.send("Phonebook!")
})

app.get("/info", (req, res) => {
  res.send(`
<p>Phonebook have info for ${data.length} people</p>
<p>${new Date().toString()}</p>
  `)
})

app.get("/api/persons", (req, res) => {
  res.json(data)
})

app.get("/api/persons/:id", (req, res) => {
  const id = req.params.id
  const person = data.find(p => p.id === id)

  if (person) {
    res.json(person)
  } else {
    res.status(404).end()
  }
})

app.delete("/api/persons/:id", (req, res) => {
  const id = req.params.id
  const personIndex = data.findIndex(person => person.id === id)

  if (personIndex) {
    data.splice(personIndex, 1)[0]
    res.status(204).end()
  } else {
    res.status(404).end()
  }
})

app.listen(port, () => {
  console.log(`Phonebook listening on port ${port}`)
})
