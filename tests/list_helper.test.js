const { test, describe } = require('node:test')
const assert = require('node:assert')

const helper = require('../utils/list_helper')
const testHelper = require('./test_helper')
const singleElemBlogList = [
    {
        _id: '5a422aa71b54a676234d17f8',
        title: 'Go To Statement Considered Harmful',
        author: 'Edsger W. Dijkstra',
        url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
        likes: 5,
        __v: 0,
    },
]
const blogs = testHelper.initialBlogs
test('returns 1 when single elem array given', () => {
    const result = helper.dummy(singleElemBlogList)
    assert.strictEqual(result, 1)
})

test('returns 1 when empty array given', () => {
    const result = helper.dummy([])
    assert.strictEqual(result, 1)
})
test('returns 1 when multi-elem array given', () => {
    const result = helper.dummy(blogs)
    assert.strictEqual(result, 1)
})

describe('totalLikes test', () => {
    test('when list has only one blog, equals the likes of that', () => {
        const result = helper.totalLikes(singleElemBlogList)
        assert.strictEqual(result, 5)
    })

    test('when list has more than one blog, equals the likes of sum of them', () => {
        const result = helper.totalLikes(blogs)
        assert.strictEqual(result, 36)
    })

    test('when list is empty, equals 0', () => {
        const result = helper.totalLikes([])
        assert.strictEqual(result, 0)
    })
})

describe('favoriteBlog test', () => {
    test('when list has only one blog, equals that', () => {
        const result = helper.favoriteBlog(singleElemBlogList)
        assert.deepStrictEqual(result, singleElemBlogList[0])
    })

    test('when list has more than one blog, equals the one with the most likes', () => {
        const result = helper.favoriteBlog(blogs)
        assert.deepStrictEqual(result, blogs[2])
    })

    test('when list is empty, equals 0', () => {
        const result = helper.favoriteBlog([])
        assert.deepStrictEqual(result, [])
    })
})
describe('mostBlogs test', () => {
    test("when list has only one blog, equals it's author", () => {
        const result = helper.mostBlogs(singleElemBlogList)
        assert.deepStrictEqual(result, {
            author: 'Edsger W. Dijkstra',
            blogs: 1,
        })
    })

    test('when list has more than one blog, equals the author of the most of them', () => {
        const result = helper.mostBlogs(blogs)
        assert.deepStrictEqual(result, { author: 'Robert C. Martin', blogs: 3 })
    })

    test('when list is empty, equals null', () => {
        const result = helper.mostBlogs([])
        assert.deepStrictEqual(result, null)
    })
})

describe('mostLikes test', () => {
    test("when list has only one blog, equals it's author's likes", () => {
        const result = helper.mostLikes(singleElemBlogList)
        assert.deepStrictEqual(result, {
            author: 'Edsger W. Dijkstra',
            likes: 5,
        })
    })

    test('when list has more than one blog, equals the author with the most likes', () => {
        const result = helper.mostLikes(blogs)
        assert.deepStrictEqual(result, {
            author: 'Edsger W. Dijkstra',
            likes: 17,
        })
    })

    test('when list is empty, equals null', () => {
        const result = helper.mostLikes([])
        assert.deepStrictEqual(result, null)
    })
})
