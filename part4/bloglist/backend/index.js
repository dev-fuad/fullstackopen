import dotenv from 'dotenv'
import express, { json } from 'express'
import { Schema, model, connect } from 'mongoose'

dotenv.config()
const app = express()

const blogSchema = Schema({
  title: String,
  author: String,
  url: String,
  likes: Number,
})

const Blog = model('Blog', blogSchema)

const mongoUrl = process.env.MONGODB_URI
connect(mongoUrl, { family: 4 })

app.use(json())

app.get('/api/blogs', (_, response) => {
  Blog.find({}).then((blogs) => {
    response.json(blogs)
  })
})

app.post('/api/blogs', (request, response) => {
  const blog = new Blog(request.body)

  blog.save().then((result) => {
    response.status(201).json(result)
  })
})

const PORT = 3003
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
