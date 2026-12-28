import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
})
/* 
  Note: 
    remember axios response always return a promise, so we can use async await or .then() to handle the response

  => A Promise represents an operation whose result will become available in the future.
*/

export const validateUser = async (name, password) => {
  const response = await api.get('/users')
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
}

export const register = (formData) => {
  return api.post('/signups', formData)
}

export const logout = () => {
  localStorage.removeItem('name');
  return true;
}