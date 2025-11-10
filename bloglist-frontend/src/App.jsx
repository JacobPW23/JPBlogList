import { useState, useEffect, useRef } from 'react'
import Blogs from './components/Blogs'
import blogService from './services/blogs'
import loginService from './services/login'
import BlogForm from './components/BlogForm'
import './index.css'
import Notification from './components/Notification'
import ErrorMessage from './components/ErrorMessage'
import Togglable from './components/Togglable'
import LoginForm from './components/LoginForm'
import { useDispatch, useSelector } from 'react-redux'
import { displayNotification } from './reducers/notificationReducer'
import { displayErrorMessage } from './reducers/errorMessageReducer'
import {
    deleteBlog,
    newBlog,
    initializeBlogs,
    modifyBlog,
} from './reducers/blogsReducer'
import { setNewUser, deleteUser } from './reducers/userReducer'
import Users from './components/Users'
import User from './components/User'
import Blog from './components/Blog'
import { Navbar, Nav, Button } from 'react-bootstrap'
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Link,
    useNavigate,
    Navigate,
} from 'react-router-dom'
const App = () => {
    const dispatch = useDispatch()
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    //const [user, setUser] = useState(null)
    const blogFormRef = useRef(null)

    const handleLogin = async (event) => {
        event.preventDefault()

        try {
            const user = await loginService.login({ username, password })
            dispatch(setNewUser(user))
            setUsername('')
            setPassword('')
            window.localStorage.setItem('blogAppUser', JSON.stringify(user))
        } catch (error) {
            dispatch(displayErrorMessage(error.response.data.error, 5))
            console.log(error)
        }
    }
    const handleLogout = (event) => {
        window.localStorage.removeItem('blogAppUser')
        dispatch(deleteUser())
    }

    const likeHandler = async (givenBlog) => {
        try {
            const response = await blogService.updateBlog(givenBlog)
            /*setBlogs(
                blogs.map((b) =>
                    b.id.toString() === response.id.toString() ? response : b
                )
            
            )*/
            dispatch(modifyBlog(response))
        } catch (error) {
            console.log(error)
            dispatch(displayErrorMessage(error.response.data.error, 5))
        }
    }

    const removeBlogHandler = async (blog) => {
        try {
            if (window.confirm(`Remove blog ${blog.title} by ${blog.author}`)) {
                await blogService.deleteBlog(blog)
                /*setBlogs(
                    blogs.filter((b) => b.id.toString() !== blog.id.toString())
                )*/
                dispatch(deleteBlog(blog))
            }
        } catch (error) {
            console.log(error)
            dispatch(displayErrorMessage(error.response.data.error, 5))
        }
    }
    const createBlogHandler = async (blog) => {
        try {
            blogFormRef.current.toggleVisibility()
            const response = await blogService.createBlog(blog)
            //setBlogs(blogs.concat(response))
            dispatch(newBlog(response))
            dispatch(
                displayNotification(
                    `a new blog ${blog.title} by ${blog.author} added`,
                    5
                )
            )
        } catch (error) {
            console.log(error)
            dispatch(displayErrorMessage(error.response.data.error, 5))
        }
    }
    const loginForm = () => {
        return (
            <LoginForm
                handleSubmit={handleLogin}
                password={password}
                username={username}
                handlePasswordChange={({ target }) => setPassword(target.value)}
                handleUsernameChange={({ target }) => setUsername(target.value)}
            />
        )
    }
    const NavigationBar = () => {
        const padding = {
            paddingRight: 5,
        }
        return (
            <Navbar collapseOnSelect expand="lg" bg="dark" variant="dark">
                <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                <Navbar.Collapse id="responsive-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="#" as="span">
                            <Link style={padding} to="/blogs">
                                blogs
                            </Link>
                        </Nav.Link>
                        <Nav.Link href="#" as="span">
                            <Link style={padding} to="/users">
                                users
                            </Link>
                        </Nav.Link>
                        <Nav.Link href="#" as="span">
                            {user ? (
                                <div>
                                    <em style={padding}>
                                        {user.username} logged in
                                    </em>
                                    <Button
                                        style={{ marginTop: 0 + 'px' }}
                                        variant="secondary"
                                        onClick={handleLogout}
                                        element={<Navigate replace to="/" />}
                                    >
                                        logout
                                    </Button>
                                </div>
                            ) : (
                                <Link to="/">login </Link>
                            )}
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Navbar>
        )
    }
    const blogForm = () => {
        return (
            <div>
                <h2>blog app</h2>
                <Blogs
                    likeHandler={likeHandler}
                    removeBlogHandler={removeBlogHandler}
                />
                <Togglable buttonLabel="new blog" ref={blogFormRef}>
                    <BlogForm createHandler={createBlogHandler} />
                </Togglable>
            </div>
        )
    }

    useEffect(() => {
        blogService.getAll().then((blogs) => dispatch(initializeBlogs(blogs)))
    }, [])

    useEffect(() => {
        const user = JSON.parse(window.localStorage.getItem('blogAppUser'))
        dispatch(setNewUser(user))
    }, [])
    const user = useSelector((state) => state.user)
    console.log(user)
    return (
        <div className="container">
            <Notification />
            <ErrorMessage />

            <Router>
                <NavigationBar />
                <Routes>
                    <Route path="/users" element={<Users />} />
                    <Route path="/users/:id" element={<User />} />
                    <Route
                        path="/"
                        element={user === null ? loginForm() : blogForm()}
                    />
                    <Route
                        path="/blogs/:id"
                        element={
                            user === null ? (
                                <Navigate replace to="/" />
                            ) : (
                                <Blog
                                    handleLike={likeHandler}
                                    handleRemoveBlog={removeBlogHandler}
                                />
                            )
                        }
                    />
                    <Route
                        path="/blogs"
                        element={<Navigate replace to="/" />}
                    ></Route>
                </Routes>
            </Router>
        </div>
    )
}

export default App
