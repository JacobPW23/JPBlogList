import { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Table } from 'react-bootstrap'
import usersService from '../services/users'
const Users = (props) => {
    const [users, setUsers] = useState([])
    useEffect(() => {
        usersService.getAll().then((users) => setUsers(users))
    }, [])
    console.log(users)
    return (
        <div>
            <h2>Users</h2>
            <Table>
                <tbody>
                    <tr>
                        <th></th>
                        <th>
                            <b>blogs created</b>
                        </th>
                    </tr>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>
                                <Link to={`/users/${user.id}`}>
                                    {user.name}
                                </Link>
                            </td>
                            <td>{user.blogs.length}</td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    )
}
export default Users
