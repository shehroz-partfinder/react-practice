import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
})

export const validateUser = (name, password) => {
  return api.get('/users')
  .then(response => {
    const users = response.data
    let user = users.find(user => user.name == name && user.password == password);
    if(user) {
      localStorage.setItem('name', name);
      return {
        user: user,
        message: "Login Successfull"
      }
    }
    return {
        user: null,
        message: "Invalid name or password"
    }
  })
}

export const register = (formData) => {
  return api.post('/signups', formData)
}

export const logout = () => {
  localStorage.removeItem('name');
  return true;
}