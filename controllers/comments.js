const commentsRouter = require('express').Router()
const Comment = require('../models/comment')
const Blog = require('../models/blog')
commentsRouter.post('/',async (request,response) =>  {
    if(!request.body.content || !request.body.blogId) 
        return response.status(400).json({error:'malformated body'})
    const blogId=request.body.blogId
    const commentContent = request.body.content
    const blog=await Blog.findById(blogId)
    if(!blog){
        return response.status(400).json({error:'blog does not exists'})
    }
    const comment = new Comment({content:commentContent})
    const result = await comment.save()
    blog.comments=blog.comments.concat(result._id)
    await blog.save()
    return response.status(201).json(result)
})

module.exports = commentsRouter