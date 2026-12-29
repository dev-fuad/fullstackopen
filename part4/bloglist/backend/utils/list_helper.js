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
