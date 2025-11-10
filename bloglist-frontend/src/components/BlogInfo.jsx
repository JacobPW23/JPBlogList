import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'

const BlogInfo = (props) => {
    const id = useParams().id
    const blogs = useSelector((state) => state.blogs)
    const blog = blogs.filter((blog) => blog.id.toString() == id.toString())[0]
    console.log('BlogInfo:', blog)
    if (!blog) {
        return null
    }
    return (
        <div>
            <h2>{blog.title}</h2>
            <li>{blog.url}</li>
            <li>{blog.likes} likes</li>
            <li>added by {blog.author}</li>
        </div>
    )
}

export default BlogInfo
