import express from "express"
import morgan from "morgan"

const app = express()
const port = process.env.PORT || 3001

app.use(express.json())

morgan.token('data', function (req) { return JSON.stringify(req.body) })
app.use(morgan(":method :url :status :res[content-length] - :response-time ms :data"))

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

app.post("/api/persons", (req, res) => {
  const name = req.body.name?.trim?.()
  const number = req.body.number?.trim?.()
  if (!name?.length || !number?.length) {
    return res.status(400).json({
      error: 'missing name or number in body'
    })
  }
  if (data.some(p => p.name === name)) {
    return res.status(400).json({
      error: `${name} already exists in Phonebook`
    })
  }

  const person = {
    id: Math.floor(Math.random() * 10000),
    name: req.body.name.trim(),
    number: req.body.number.trim()
  }

  data.push(person)

  res.status(201).json(person)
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
