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
      url: 'https://tv.apple.com/gb/movie/batman-the-killing-joke/umc.cmc.4efmsfqnqellnld6nrlmc6ggt',
      likes: 2348,
    },
    {
      title: 'A death in the family',
      author: 'Jim Starlin',
      url: 'https://tv.apple.com/gb/movie/batman-death-in-the-family/umc.cmc.34sqfufvw28sepeazjwfdbxgd',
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

  test('blogs are returned as JSON', async () => {
    await api.get('/api/blogs').expect(200)
    // .expect('Content-Type', /application\/json/)
  })

  test('all blogs are returned', async () => {
    const response = await api.get('/api/blogs')

    assert.strictEqual(response.body.length, initialBlogs.length)
  })

  test('blog should return "id" instead of "_id"', async () => {
    const response = await api.get('/api/blogs')

    const blogs = response.body

    assert(blogs.every((blog) => 
      Object.keys(blog).includes('id')
      && !Object.keys(blog).includes('_id')
    ))
  })

  test('can add a new blog', async () => {
    const newBlog = {
      title: 'Knightfall',
      author: 'Chuck Dixon',
      url: 'https://tv.apple.com/gb/movie/batman-knightfall-part-1-knightfall/umc.cmc.g1hjthf6tc6jermx33enkps',
      likes: 2784
    }

    let response = await api.post('/api/blogs')
      .send(newBlog)
      .expect(201)
      .expect('Content-Type', /application\/json/)

    assert(Object.keys(response.body).includes('id'))

    response = await api.get('/api/blogs')

    assert.strictEqual(response.body.length, initialBlogs.length + 1)

    const blogs = response.body.map((blog) => blog.title)

    assert(blogs.includes(newBlog.title))
  })

  test('if likes is missing in request body it defaults to 0', async () => {
    const newBlog = {
      title: 'Under the Red Hood',
      author: 'Judd Winick',
      url: 'https://tv.apple.com/gb/movie/batman-under-the-red-hood/umc.cmc.6nkea3ww3nipfuzfwr0mf8cva'
    }

    let response = await api.post('/api/blogs')
      .send(newBlog)
      .expect(201)
      .expect('Content-Type', /application\/json/)

    assert(Object.keys(response.body).includes('likes'))
    assert.strictEqual(response.body.likes, 0)
  })

  test.only('if title is missing the request should respond', async () => {
    const newBlog = {
      author: 'Judd Winick',
      url: 'https://tv.apple.com/gb/movie/batman-under-the-red-hood/umc.cmc.6nkea3ww3nipfuzfwr0mf8cva',
      likes: 3622
    }

    const response = await api.post('/api/blogs')
      .send(newBlog)
      .expect(400)

    assert(Object.keys(response.body).includes('error'))
  })

  test.only('if url is missing the request should respond', async () => {
    const newBlog = {
      title: 'Under the Red Hood',
      author: 'Judd Winick',
      likes: 3622
    }

    const response = await api.post('/api/blogs')
      .send(newBlog)
      .expect(400)

    assert(Object.keys(response.body).includes('error'))
  })

  after(async () => {
    await mongoose.connection.close()
  })
})
