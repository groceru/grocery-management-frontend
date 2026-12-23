import axios from 'axios'

// Spring Boot base URL placeholder. We will use this when the backend is ready.
export const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
})

// Example for later:
// export const getProducts = () => api.get('/products')
// export const createOrder = (order) => api.post('/orders', order)
