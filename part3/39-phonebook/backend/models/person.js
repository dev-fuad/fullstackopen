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
  name: {
    type: String,
    minLength: [3, 'The name should be at-least 3 characters long'],
    required: true
  },
  phone: {
    type: String,
    minLength: [8, 'The phone should be at-least 8 digits long'],
    validate: {
      validator: function(v) {
        return /^\d{2,3}-\d+$/.test(v);
      },
      message: props => `${props.value} is not a valid phone number!`
    },
    required: true
  }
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
