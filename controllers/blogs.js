const blogsRouter = require('express').Router()
const Blog = require('../models/blog')

blogsRouter.get('/', async (request, response) => {
    const data = await Blog.find({}).populate('user').populate('comments')

    response.json(data)
})

blogsRouter.post('/', async (request, response) => {
    if (!request.user) {
        return response.status(401).json({ error: 'token invalid' })
    }

    const currentUser = request.user
    const blog = new Blog({ ...request.body, user: currentUser._id })
    result = await (await blog.save()).populate('user')
    currentUser.blogs = currentUser.blogs.concat(blog._id)
    await currentUser.save()
    response.status(201).json(result)
})

blogsRouter.delete('/:id', async (request, response, next) => {
    const blogId = request.params.id

    if (!request.user) {
        return response.status(401).json({ error: 'token invalid' })
    }

    const currentUser = request.user
    const blog = await Blog.findById(blogId)

    if (!blog) next()
    if (blog.user.toString() === currentUser._id.toString()) {
        await Blog.findByIdAndDelete(blogId)
        return response.status(204).end()
    } else {
        return response.status(401).json({ error: 'no credentials to delete' })
    }
})

blogsRouter.put('/:id', async (request, response) => {
    const id = request.params.id

    const blogObject = {
        title: request.body.title,
        author: request.body.author,
        url: request.body.url,
        likes: request.body.likes,
    }
    const responseObject = await Blog.findByIdAndUpdate(id, blogObject, {
        new: true,
    }).populate('user').populate('comments')
    response.json(responseObject)
})
module.exports = blogsRouter
