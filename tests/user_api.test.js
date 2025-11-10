const { test, beforeEach, after, describe } = require('node:test')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const assert = require('node:assert')
const User = require('../models/user')
const helper = require('./test_helper.js')
const api = supertest(app)

describe('user api tests', () => {
    beforeEach(async () => {
        await User.deleteMany({})
    })
    describe('when user is created', () => {
        test('when correct data sent', async () => {
            await api.post('/api/users').send(helper.newUser).expect(201)

            const usersInDb = (await helper.usersInDb()).map(
                (user) => user.name
            )
            assert(usersInDb.includes('Edsgar Dijkstra'))
        })

        test('when username is missing', async () => {
            const newUser = helper.newUser
            delete newUser.username
            await api.post('/api/users').send(newUser).expect(400)
        })
        test('when password is missing or is shorter than 3', async () => {
            const newUser = {
                username: 'test1',
                name: 'Test',
                password: 'wx',
            }
            await api.post('/api/users').send(newUser).expect(400)
            delete newUser.password
            await api.post('/api/users').send(newUser).expect(400)
        })
        test('when username is not unique', async () => {
            const newUser = {
                username: 'somenotuniquename',
                name: 'testuser',
                password: 'secret',
            }
            await api.post('/api/users').send(newUser)

            await api.post('/api/users').send(newUser).expect(400)
        })
    })
})
after(async () => {
    await mongoose.connection.close()
})
