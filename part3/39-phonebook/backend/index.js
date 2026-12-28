import express from "express"
import morgan from "morgan"

import Person from "./models/person.js"

const app = express()
const port = process.env.PORT || 3001

app.use(express.json())
app.use(express.static('dist'))

morgan.token('data', function (req) { return JSON.stringify(req.body) })
app.use(morgan(":method :url :status :res[content-length] - :response-time ms :data"))

app.get("/", (_, res) => {
  res.send("Phonebook!")
})

app.get("/info", (_, res) => {
  Person.estimatedDocumentCount({})
    .then((count) => {
      res.send(`
        <p>Phonebook have info for ${count} people</p>
        <p>${new Date().toString()}</p>
      `)
    })
})

app.get("/api/persons", (req, res, next) => {
  Person.find({}).then((persons) => {
    res.json(persons)
  }).catch((error) => next(error))
})

app.post("/api/persons", (req, res, next) => {
  const name = req.body.name?.trim?.()
  const phone = req.body.phone?.trim?.()
  if (!name?.length || !phone?.length) {
    return res.status(400).json({
      error: 'missing name or phone number in body'
    })
  }

  Person.findOne({ name })
    .then((_person) => {
      if (_person) {
        return res.status(400).json({
          error: `${name} already exists in Phonebook`
        })
      }

      const person = new Person({ name, phone })

      return person.save()
        .then((savedPerson) => res.status(201).json(savedPerson))
    })
    .catch((error) => next(error))
})

app.get("/api/persons/:id", (req, res, next) => {
  const id = req.params.id
  Person.findById(id)
    .then((person) => {
      if (person)
        res.json(person)
      else
        res.status(404).end()
    })
    .catch((error) => next(error))
})

app.put("/api/persons/:id", (req, res, next) => {
  const name = req.body.name?.trim?.()
  const phone = req.body.phone?.trim?.()
  if (!name?.length || !phone?.length) {
    return res.status(400).json({
      error: 'missing name or phone number in body'
    })
  }

  Person.findByIdAndUpdate(req.params.id, { name, phone }, { returnDocument: 'after', runValidators: true })
    .then((person) => res.json(person))
    .catch((error) => next(error))
})

app.delete("/api/persons/:id", (req, res, next) => {
  Person.findByIdAndDelete(req.params.id)
    .then(() => res.status(204).end())
    .catch((error) => next(error))
})

// Error Handling

const unknownEndpoint = (_, res) => {
  res.status(404).send({ error: 'unknown endpoint' })
}

app.use(unknownEndpoint)

const errorHandler = (error, _, res, next) => {
  console.error(error.message)

  if (error.name === 'CastError') {
    return res.status(400).send({ error: 'malformatted id' })
  } else if (error.name === 'ValidationError') {
    return res.status(400).json({ error: error.message })
  }

  next(error)
}

app.use(errorHandler)

app.listen(port, () => {
  console.log(`Phonebook listening on port ${port}`)
})
