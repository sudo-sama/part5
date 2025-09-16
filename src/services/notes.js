import axios from 'axios'

const BASE_URL = 'http://localhost:3001/api/notes'

let token = null

const setToken = newToken => {
    token = `Bearer ${newToken}`
}

const getAll = () => {

    const nonExistingNote = {
        id: "6969",
        content: "Does not exist!",
        important: false
    }

    return axios
        .get(BASE_URL)
        .then(res => res.data.concat(nonExistingNote))
}

const create = async note => {
    const config = {
        headers: { Authorization: token }
    }

    const res = await axios.post(BASE_URL, note, config)

    return res.data
}

const update = note => {
    return axios
        .put(`${BASE_URL}/${note.id}`, note)
        .then(res => res.data)
}

export default { getAll, create, update, setToken }