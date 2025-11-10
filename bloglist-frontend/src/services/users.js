import axios from 'axios'
const baseUrl = '/api/users'
const getAll = () => {
    const result = axios.get(baseUrl)
    return result.then((response) => response.data)
}

export default {
    getAll,
}
