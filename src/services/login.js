import axios from 'axios'

const BASE_URL = 'http://localhost:3001/api/login'

const login = async credentails => {
    const res = await axios.post(BASE_URL, credentails)
    return res.data
}

export default { login }