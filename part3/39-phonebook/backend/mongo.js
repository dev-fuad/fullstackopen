import mongoose from 'mongoose'

if (process.argv.length < 3) {
  console.log('give password as argument')
  process.exit(1)
}

const password = process.argv[2]
const url = `--redacted--uses-${password}`

mongoose.set('strictQuery', false)

// family: 4 means always use IPv4 as MongoDB Atlas only supports IPv4
mongoose.connect(url, { family: 4 })

const personSchema = new mongoose.Schema({
  name: String,
  phone: String
})

const Person = mongoose.model('Person', personSchema)

if (process.argv.length === 5) {
  const person = new Person({
    name: process.argv[3],
    phone: process.argv[4]
  })

  person.save().then((result) => {
    console.log(`added ${result.name} number ${result.phone} to phonebook`)
    mongoose.connection.close()
  })
} else {
  Person.find({}).then((result) => {
    console.log('phonebook:')
    result.forEach(person => {
      console.log(`${person.name} ${person.phone}`)
    })
    mongoose.connection.close()
  })
}
