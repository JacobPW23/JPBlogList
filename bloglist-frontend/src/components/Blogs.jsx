import { useSelector } from 'react-redux'
import Blog from './Blog'
import { Link } from 'react-router-dom'
import { ListGroup } from 'react-bootstrap'
const Blogs = ({ likeHandler, removeBlogHandler }) => {
    const blogs = useSelector((state) => state.blogs)
    console.log('Blogs: ', blogs)
    if (!blogs) return null
    return (
        <ListGroup>
            {blogs.map((blog) => (
                <ListGroup.Item key={blog.id}>
                    <Link to={`/blogs/${blog.id}`}>
                        {blog.title} {blog.author}
                    </Link>
                </ListGroup.Item>
            ))}
        </ListGroup>
    )
}

export default Blogs
