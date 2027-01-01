import mongoose from 'mongoose'
import assert from 'node:assert'
import { after, beforeEach, describe, test } from 'node:test'
import supertest from 'supertest'

import app from '../app.js'
import Blog from '../models/blog.js'
import { blogsInDB, initialBlogs, nonExistingId } from './test_helper.js'

describe('Blogs API', () => {
  const api = supertest(app)

  beforeEach(async () => {
    await Blog.deleteMany({})

    await Blog.insertMany(initialBlogs)
  })

  describe('responds with blogs', () => {
    test('blogs are returned as JSON', async () => {
      await api
        .get('/api/blogs')
        .expect(200)
        .expect('Content-Type', /application\/json/)
    })

    test('all blogs are returned', async () => {
      const response = await api.get('/api/blogs')

      assert.strictEqual(response.body.length, initialBlogs.length)
    })

    test('blog should return "id" instead of "_id"', async () => {
      const response = await api.get('/api/blogs')

      const blogs = response.body

      assert(
        blogs.every(
          (blog) =>
            Object.keys(blog).includes('id') &&
            !Object.keys(blog).includes('_id'),
        ),
      )
    })
  })

  describe('view a single blog', () => {
    test('succeeds with valid id', async () => {
      const blogs = await blogsInDB()
      const response = await api
        .get('/api/blogs/' + blogs[0].id)
        .expect(200)
        .expect('Content-Type', /application\/json/)

      assert.deepStrictEqual(response.body, blogs[0])
    })

    test("fails with 404 if the blog doesn't exist", async () => {
      const validNonExistingId = await nonExistingId()

      await api.get('/api/blogs/' + validNonExistingId).expect(404)
    })

    test('fails with 400 if invalid id is passed', async () => {
      await api.get('/api/blogs/invalid_id').expect(400)
    })
  })

  describe('when adding a new blog', () => {
    test('if valid data is passed it creates a new blog', async () => {
      const newBlog = {
        title: 'Knightfall',
        author: 'Chuck Dixon',
        url: 'https://tv.apple.com/gb/movie/batman-knightfall-part-1-knightfall/umc.cmc.g1hjthf6tc6jermx33enkps',
        likes: 2784,
      }

      let response = await api
        .post('/api/blogs')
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
        url: 'https://tv.apple.com/gb/movie/batman-under-the-red-hood/umc.cmc.6nkea3ww3nipfuzfwr0mf8cva',
      }

      let response = await api
        .post('/api/blogs')
        .send(newBlog)
        .expect(201)
        .expect('Content-Type', /application\/json/)

      assert(Object.keys(response.body).includes('likes'))
      assert.strictEqual(response.body.likes, 0)
    })

    test('if title is missing the request should respond', async () => {
      const newBlog = {
        author: 'Judd Winick',
        url: 'https://tv.apple.com/gb/movie/batman-under-the-red-hood/umc.cmc.6nkea3ww3nipfuzfwr0mf8cva',
        likes: 3622,
      }

      const response = await api.post('/api/blogs').send(newBlog).expect(400)

      assert(Object.keys(response.body).includes('error'))
    })

    test('if url is missing the request should respond', async () => {
      const newBlog = {
        title: 'Under the Red Hood',
        author: 'Judd Winick',
        likes: 3622,
      }

      const response = await api.post('/api/blogs').send(newBlog).expect(400)

      assert(Object.keys(response.body).includes('error'))
    })
  })

  describe('deleting a blog', () => {
    test('succeeds with 204 if id exists', async () => {
      const existingBlog = (await blogsInDB())[0]
      await api.delete('/api/blogs/' + existingBlog.id)
        .expect(204)

      const refreshedBlogs = await blogsInDB()
      assert(refreshedBlogs.every((blog) => blog.id !== existingBlog.id))
    })

    test('fails with 404 if the id does not exist', async () => {
      const validNonExistingId = await nonExistingId()
      await api.delete('/api/blogs/' + validNonExistingId)
        .expect(404)
    })

    test('fails with 400 for invalid id', async () => {
      await api.delete('/api/blogs/invalid_id')
        .expect(400)
    })
  })

  describe('updating a blog', () => {
    test.only('succeeds with valid data for an existing id', async () => {
      const existingBlog = (await blogsInDB())[0]
      existingBlog.likes = 4000

      const response = await api.put('/api/blogs/' + existingBlog.id)
        .send(existingBlog)
        .expect(200)

      assert.strictEqual(response.body.likes, 4000)
    })
  })

  after(async () => {
    await mongoose.connection.close()
  })
})
