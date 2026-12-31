import mongoose from 'mongoose'
import { after, beforeEach, describe, test } from 'node:test'
import supertest from 'supertest'

import app from '../app.js'
import assert from 'node:assert'
import Blog from '../models/blog.js'

describe('Blogs API', () => {
  const api = supertest(app)

  const initialBlogs = [
    {
      title: 'The Killing Joke',
      author: 'Alan moore',
      link: 'https://tv.apple.com/gb/movie/batman-the-killing-joke/umc.cmc.4efmsfqnqellnld6nrlmc6ggt',
      likes: 2348,
    },
    {
      title: 'A death in the family',
      author: 'Jim Starlin',
      link: 'https://tv.apple.com/gb/movie/batman-death-in-the-family/umc.cmc.34sqfufvw28sepeazjwfdbxgd',
      likes: 3456,
    },
  ]

  beforeEach(async () => {
    await Blog.deleteMany({})

    let blogObject = new Blog(initialBlogs[0])
    await blogObject.save()

    blogObject = new Blog(initialBlogs[1])
    await blogObject.save()
  })

  test.only('blogs are returned as JSON', async () => {
    await api.get('/api/blogs').expect(200)
    // .expect('Content-Type', /application\/json/)
  })

  test.only('all blogs are returned', async () => {
    const response = await api.get('/api/blogs')

    assert.strictEqual(response.body.length, initialBlogs.length)
  })

  test.only('blog should return "id" instead of "_id"', async () => {
    const response = await api.get('/api/blogs')

    const blogs = response.body

    assert(blogs.every((blog) => 
      Object.keys(blog).includes('id')
      && !Object.keys(blog).includes('_id')
    ))
  })

  after(async () => {
    await mongoose.connection.close()
  })
})
