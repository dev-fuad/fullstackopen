export const dummy = (blogs) => {
  return 1
}

export const totalLikes = (blogs) => {
  return blogs.reduce((acc, curr) => acc + (curr.likes ?? 0), 0)
}
