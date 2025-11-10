const dummy = (blogs) => {
    return 1
}
const totalLikes = (blogs) => {
    const reducer = (sum, item) => {
        return sum + item.likes
    }
    return blogs.length === 0 ? 0 : blogs.reduce(reducer, 0)
}

const favoriteBlog = (blogs) => {
    const reducer = (max, item) => {
        return item.likes > max.likes ? item : max
    }

    return blogs.length === 0 ? [] : blogs.reduce(reducer, blogs[0])
}

const mostBlogs = (blogs) => {
    const groupedByAuthor = Object.groupBy(blogs, ({ author }) => author)
    const reducer = (max, item) => {
        return item[1].length > max[1].length ? item : max
    }
    const splitedByAuthors = Object.entries(groupedByAuthor)
    return blogs.length === 0
        ? null
        : {
              author: splitedByAuthors.reduce(reducer, splitedByAuthors[0])[0],
              blogs: splitedByAuthors.reduce(reducer, splitedByAuthors[0])[1]
                  .length,
          }
}

const mostLikes = (blogs) => {
    const groupedByAuthor = Object.groupBy(blogs, ({ author }) => author)
    const sumLikesReducer = (sum, item) => {
        return sum + item.likes
    }
    const reducer = (max, item) => {
        return item[1].reduce(sumLikesReducer, 0) >
            max[1].reduce(sumLikesReducer, 0)
            ? item
            : max
    }
    const splitedToArray = Object.entries(groupedByAuthor)
    return blogs.length === 0
        ? null
        : {
              author: splitedToArray.reduce(reducer, splitedToArray[0])[0],
              likes: splitedToArray
                  .reduce(reducer, splitedToArray[0])[1]
                  .reduce(sumLikesReducer, 0),
          }
}
module.exports = {
    dummy,
    totalLikes,
    favoriteBlog,
    mostBlogs,
    mostLikes,
}
