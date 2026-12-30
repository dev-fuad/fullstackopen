import countBy from 'lodash.countby'

export const dummy = (blogs) => {
  return 1
}

export const totalLikes = (blogs) => {
  return blogs.reduce((acc, curr) => acc + (curr.likes ?? 0), 0)
}

export const favoriteBlog = (blogs) => {
  return blogs.reduce(
    (acc, curr) => ((curr.likes ?? 0) > (acc?.likes ?? 0) ? curr : acc),
    undefined,
  )
}

export const mostBlogs = (blogs) => {
  const counts = countBy(blogs, 'author')
  return Object.entries(counts).reduce(
    (acc, curr) =>
      curr[1] > (acc?.blogs ?? 0)
        ? {
            author: curr[0],
            blogs: curr[1],
          }
        : acc,
    undefined,
  )
}

export const mostLikes = (blogs) => {
  const likes = blogs.reduce((acc, curr) => {
    if (!acc[curr.author]) {
      acc[curr.author] = curr.likes
    } else {
      acc[curr.author] += curr.likes
    }
    return acc
  }, {})


  return Object.entries(likes).reduce(
    (acc, curr) =>
      curr[1] > (acc?.likes ?? 0)
        ? {
            author: curr[0],
            likes: curr[1],
          }
        : acc,
    undefined,
  )
}
