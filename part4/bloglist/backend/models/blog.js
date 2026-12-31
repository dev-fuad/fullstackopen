import { model, Schema } from 'mongoose'

const blogSchema = Schema({
  title: { type: String, required: true },
  author: {
    type: String,
    minLength: 3,
  },
  url: { type: String, required: true },
  likes: {
    type: Number,
    default: 0
  },
})

blogSchema.set('toJSON', {
  transform: (_, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  },
})

const Blog = model('Blog', blogSchema)
export default Blog
