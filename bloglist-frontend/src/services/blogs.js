import axios from 'axios'
const baseUrl = '/api/blogs'

const getAll = () => {
    const request = axios.get(baseUrl)
    return request.then((response) => response.data)
}

const createBlog = async (blog) => {
    const token = JSON.parse(window.localStorage.getItem('blogAppUser')).token
    const response = await axios.post(baseUrl, blog, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })
    return response.data
}

const updateBlog = async (blog) => {
    const token = JSON.parse(window.localStorage.getItem('blogAppUser')).token
    const response = await axios.put(`${baseUrl}/${blog.id}`, blog, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })
    return response.data
}

const deleteBlog = async (blog) => {
    const token = JSON.parse(window.localStorage.getItem('blogAppUser')).token
    const response = await axios.delete(`${baseUrl}/${blog.id}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })
    return response.data
}
export default { getAll, createBlog, updateBlog, deleteBlog }
