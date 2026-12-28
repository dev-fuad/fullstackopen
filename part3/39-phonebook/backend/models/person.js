import dotenv from "dotenv"
import mongoose from 'mongoose'

dotenv.config()
const url = process.env.MONGODB_URI
console.log({url})

mongoose.set('strictQuery', false)
mongoose.connect(url, { family: 4 }) // family: 4 means use IPv4 only
  .then(() => console.log('Connected to MongoDB'))
  .catch((error) => console.log('Connection failed with error: ', error.message))


const personSchema = new mongoose.Schema({
  name: String,
  phone: String
})

personSchema.set('toJSON', {
  transform: (_, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  }
})

const Person = mongoose.model('Person', personSchema)
export default Person
