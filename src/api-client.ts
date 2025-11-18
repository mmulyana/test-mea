import axios from 'axios'
export const api = axios.create({
  baseURL: "https://staging.skilskul.co.id/api",
  withCredentials: true
})