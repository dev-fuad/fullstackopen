import axios from "axios"

const BASE_URL = "http://localhost:3001/persons"

export const logFailure =
  (action) =>
    (error) => console.log(`${action} failed with error:`, error)

const getAll = () =>
  axios.get(BASE_URL)
    .then((response) => response.data)

const create = (person) =>
  axios.post(BASE_URL, person)
    .then((response) => response.data)

const update = (person) =>
  axios.put(`${BASE_URL}\\${person.id}`, person)
    .then((response) => response.data)

const remove = (personId) =>
  axios.delete(`${BASE_URL}\\${personId}`)

export default { getAll, create, update, remove }
