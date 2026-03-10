import axios from 'axios'

const token = localStorage.getItem("token")

export const api = axios.create({
  baseURL: "https://theocentric-giovanna-triennially.ngrok-free.dev/api",
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${token}`
  }  
})

export const currentUser = await api.get('/user').then(res => res.data)