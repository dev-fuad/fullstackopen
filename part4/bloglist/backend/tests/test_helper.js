import Blog from '../models/blog.js'

export const initialBlogs = [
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

export const nonExistingId = async () => {
  const blog = new Blog({
    title: 'will-remove-this-soon',
    url: 'http://some.temp/url',
  })

  await blog.save()
  await blog.deleteOne()

  return blog._id.toString()
}

export const blogsInDB = async () => {
  const blogs = await Blog.find({})
  return blogs.map((blog) => blog.toJSON())
}
