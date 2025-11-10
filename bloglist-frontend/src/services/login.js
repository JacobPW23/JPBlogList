import axios from 'axios'

const login = async (credentails) => {
    const loginUrl = '/api/login'

    const userResponse = await axios.post(loginUrl, credentails)
    return userResponse.data
}

export default { login }
