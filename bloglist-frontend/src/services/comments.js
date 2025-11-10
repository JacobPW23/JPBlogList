import axios from 'axios'
const baseUrl = '/api/comments'

const addComment = async (blogId, content) => {
    /*const token = JSON.parse(window.localStorage.getItem('blogAppUser')).token
    const response = await axios.post(baseUrl, blog, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })*/
    const response = await axios.post(baseUrl, { content, blogId })
    return response.data
}

export default { addComment }
