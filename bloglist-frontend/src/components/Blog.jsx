import { useState } from 'react'
import '.././/index.css'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import CommentForm from './CommentForm'
import commentsSerivce from '../services/comments'
import { useDispatch } from 'react-redux'
import { modifyBlog } from '../reducers/blogsReducer'
import { displayErrorMessage } from '../reducers/errorMessageReducer'
import { ListGroup, Button } from 'react-bootstrap'
const Blog = ({ handleLike, handleRemoveBlog }) => {
    const navigate = useNavigate()
    const id = useParams().id
    const blog = useSelector((state) => state.blogs).filter(
        (blog) => blog.id.toString() === id.toString()
    )[0]
    const currentUser = JSON.parse(window.localStorage.getItem('blogAppUser'))
    const dispatch = useDispatch()
    const handleAddComent = async (content) => {
        try {
            const result = await commentsSerivce.addComment(id, content)
            console.log(result)
            const updatedBlog = {
                ...blog,
                comments: blog.comments.concat(result),
            }
            dispatch(modifyBlog(updatedBlog))
        } catch (error) {
            dispatch(displayErrorMessage(error.response.data.error))
        }
    }
    if (!blog) return null
    return (
        <div>
            <h2>
                {blog.title} {blog.author}
            </h2>
            <div>{blog.url}</div>
            <div>
                {blog.likes} likes{'  '}
                <Button
                    variant="primary"
                    onClick={() =>
                        handleLike({ ...blog, likes: blog.likes + 1 })
                    }
                >
                    like
                </Button>
            </div>
            <div>added by {blog.user != null && blog.user.name}</div>
            <div>
                {blog.user != null &&
                    currentUser.username === blog.user.username && (
                        <Button
                            variant="danger"
                            onClick={() => {
                                handleRemoveBlog(blog)
                                navigate('/')
                            }}
                        >
                            remove
                        </Button>
                    )}
            </div>
            <div>
                <h3>comments</h3>
                <CommentForm addCommentHandler={handleAddComent} />
                <ListGroup>
                    {blog.comments.map((comment) => (
                        <ListGroup.Item key={comment.id}>
                            {comment.content}
                        </ListGroup.Item>
                    ))}
                </ListGroup>
            </div>
        </div>
    )
}

export default Blog
