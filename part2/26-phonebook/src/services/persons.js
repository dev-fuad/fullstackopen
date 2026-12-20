import axios from "axios"

const BASE_URL = "http://localhost:3001/persons"

const getAll = () =>
  axios.get(BASE_URL)
    .then((response) => response.data)
    .catch((error) => console.log("Fetch failed with error:", error))

const create = (person) =>
  axios.post(BASE_URL, person)
    .then((response) => response.data)
    .catch((error) => console.log("Save failed with error:", error))

export default { getAll, create }
