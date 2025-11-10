import { useState, useEffect } from 'react'
import usersService from '../services/users'
import { useParams } from 'react-router-dom'

const User = (props) => {
    const [users, setUsers] = useState([])
    useEffect(() => {
        usersService.getAll().then((users) => setUsers(users))
    }, [])
    const userId = useParams().id
    const user = users.filter((user) => user.id.toString() == userId)[0]
    if (!user) return null
    return (
        <div>
            <h2>{users[0].name}</h2>
            <ul>
                {user.blogs.map((blog) => (
                    <li key={blog.id}>{blog.title}</li>
                ))}
            </ul>
        </div>
    )
}

export default User
