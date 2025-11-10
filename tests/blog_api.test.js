const { test, beforeEach, after, describe, before } = require('node:test')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const assert = require('node:assert')
const Blog = require('../models/blog')
const User = require('../models/user')
const helper = require('./test_helper.js')
const api = supertest(app)
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

describe('blog api tests', () => {
    before(async () => {
        await User.deleteMany({})

        const newUser1 = {
            username: 'James 007',
            name: 'James Bond',
            passwordHash: await bcrypt.hash('MoneyPenny', 10),
        }

        await User(newUser1).save()
        const newUser2 = {
            username: 'Billy',
            name: 'Billy Kid',
            passwordHash: await bcrypt.hash('TheWest', 10),
        }
        await User(newUser2).save()
    })
    beforeEach(async () => {
        const users = await helper.usersInDb()
        await Blog.deleteMany({})
        const savePromises = helper.initialBlogs.map((blog) => {
            const currentEntry = new Blog(blog)
            currentEntry.user = users[0]._id
            return currentEntry.save()
        })
        await Promise.all(savePromises)
    })

    describe('Objects fetching tests', () => {
        test('returns blogs in json format', async () => {
            await api
                .get('/api/blogs')
                .expect(200)
                .expect('Content-Type', /application\/json/)
        })
        test('returns correct content length', async () => {
            const response = await api.get('/api/blogs')
            assert.strictEqual(response.body.length, helper.initialBlogs.length)
        })

        test('contains id', async () => {
            const response = await api.get('/api/blogs')

            assert(Object.keys(response.body[0]).includes('id'))
        })
    })
    describe('Object adding tests', async () => {
        test('successfully created new blog', async () => {
            const users = await helper.usersInDb()

            const newBlog = {
                title: 'Functional Programming',
                author: 'Ada Lovelace',
                url: 'https://www.ovelace.functional-programming',
                likes: 10,
            }
            await api
                .post('/api/blogs')
                .set({
                    Authorization:
                        'Bearer ' +
                        jwt.sign(
                            {
                                username: users[0].username,
                                id: users[0]._id,
                            },
                            process.env.SECRET,
                            { expiresIn: 60 * 60 }
                        ),
                })
                .send(newBlog)
                .expect(201)
                .expect('Content-Type', /application\/json/)

            const response = await api.get('/api/blogs')

            const contents = response.body.map((r) => r.title)

            assert.strictEqual(
                response.body.length,
                helper.initialBlogs.length + 1
            )

            assert(contents.includes('Functional Programming'))
        })

        test('missing "likes" field is set to 0 by default', async () => {
            const users = await helper.usersInDb()
            const newBlog = {
                title: 'Functional Programming',
                author: 'Ada Lovelace',
                url: 'https://www.ovelace.functional-programming',
            }

            const response = await api
                .post('/api/blogs')
                .set({
                    Authorization:
                        'Bearer ' +
                        jwt.sign(
                            {
                                username: users[0].username,
                                id: users[0]._id,
                            },
                            process.env.SECRET,
                            { expiresIn: 60 * 60 }
                        ),
                })
                .send(newBlog)
                .expect(201)
                .expect('Content-Type', /application\/json/)

            const likes = response.body.likes

            assert(likes === 0)
        })

        test('when title or url is missing, then 400 status code is returned', async () => {
            const users = await helper.usersInDb()
            const newBlog = {
                author: 'Ada Lovelace',
                likes: 7,
            }

            await api
                .post('/api/blogs')
                .set({
                    Authorization:
                        'Bearer ' +
                        jwt.sign(
                            {
                                username: users[0].username,
                                id: users[0]._id,
                            },
                            process.env.SECRET,
                            { expiresIn: 60 * 60 }
                        ),
                })
                .send(newBlog)
                .expect(400)
                .expect('Content-Type', /application\/json/)
        })
        test('returns 401 status code when token invalid or missing', async () => {
            const users = await helper.usersInDb()

            const newBlog = {
                title: 'Functional Programming',
                author: 'Ada Lovelace',
                url: 'https://www.ovelace.functional-programming',
                likes: 10,
            }
            await api
                .post('/api/blogs')
                .set({ Authorization: 'Bearer abc' })
                .send(newBlog)
                .expect(401)
                .expect('Content-Type', /application\/json/)

            await api
                .post('/api/blogs')
                .send(newBlog)
                .expect(401)
                .expect('Content-Type', /application\/json/)
        })
    })
    describe('Object removing tests', () => {
        test('returns 204 status code when deleted successfully', async () => {
            const users = await helper.usersInDb()
            const blogs = (await api.get('/api/blogs')).body

            await api
                .delete(`/api/blogs/${blogs[0].id}`)
                .set({
                    Authorization:
                        'Bearer ' +
                        jwt.sign(
                            {
                                username: users[0].username,
                                id: users[0]._id,
                            },
                            process.env.SECRET,
                            { expiresIn: 60 * 60 }
                        ),
                })
                .expect(204)

            const response = await api.get('/api/blogs').expect(200)

            assert.strictEqual(
                response.body.length,
                helper.initialBlogs.length - 1
            )
        })

        test('returns 400 status code when malformated id', async () => {
            const users = await helper.usersInDb()
            await api
                .delete(`/api/blogs/${-2}`)
                .set({
                    Authorization:
                        'Bearer ' +
                        jwt.sign(
                            {
                                username: users[0].username,
                                id: users[0]._id,
                            },
                            process.env.SECRET,
                            { expiresIn: 60 * 60 }
                        ),
                })
                .expect(400)

            const response = await api.get('/api/blogs').expect(200)

            assert.strictEqual(response.body.length, helper.initialBlogs.length)
        })

        test('returns 401 when antoher user attempts to delete', async () => {
            //all initail blogs belong to users[0]
            const users = await helper.usersInDb()
            const blogs = (await api.get('/api/blogs')).body

            await api
                .delete(`/api/blogs/${blogs[0].id}`)
                .set({
                    Authorization:
                        'Bearer ' +
                        jwt.sign(
                            {
                                username: users[1].username,
                                id: users[1]._id,
                            },
                            process.env.SECRET,
                            { expiresIn: 60 * 60 }
                        ),
                })
                .expect(401)
        })

        test('returns 404 when blog not found', async () => {
            const users = await helper.usersInDb()
            const blogs = (await api.get('/api/blogs')).body

            await api
                .delete(`/api/blogs/${await helper.nonExistingId()}`)
                .set({
                    Authorization:
                        'Bearer ' +
                        jwt.sign(
                            {
                                username: users[1].username,
                                id: users[1]._id,
                            },
                            process.env.SECRET,
                            { expiresIn: 60 * 60 }
                        ),
                })
                .expect(404)
        })
        test('returns 401 status code when token invalid or missing', async () => {
            const users = await helper.usersInDb()

            const newBlog = {
                title: 'Functional Programming',
                author: 'Ada Lovelace',
                url: 'https://www.ovelace.functional-programming',
                likes: 10,
            }
            await api
                .post('/api/blogs')
                .set({ Authorization: 'Bearer abc' })
                .send(newBlog)
                .expect(401)
                .expect('Content-Type', /application\/json/)

            await api
                .post('/api/blogs')
                .send(newBlog)
                .expect(401)
                .expect('Content-Type', /application\/json/)
        })
    })
    describe('Object updating tests', () => {
        test('object update successfull when correct data sent', async () => {
            const update = helper.initialBlogs[0]
            update.author = 'Michael Douglas'
            const blogs = (await api.get('/api/blogs')).body

            await api.put(`/api/blogs/${blogs[0].id}`).send(update).expect(200)

            const response = await api.get('/api/blogs').expect(200)

            assert.strictEqual(response.body.length, helper.initialBlogs.length)
            assert.strictEqual(response.body[0].author, 'Michael Douglas')
        })

        test('object update failed when malformated id', async () => {
            const blogs = (await api.get('/api/blogs')).body

            const res = await api
                .put(`/api/blogs/${0}`)
                .send(blogs[0])
                .expect(400)

            const response = await api.get('/api/blogs').expect(200)

            assert.strictEqual(response.body.length, helper.initialBlogs.length)
            assert.strictEqual(response.body[0].author, blogs[0].author)
        })
    })
})
after(async () => {
    await mongoose.connection.close()
})
