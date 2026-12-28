import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
})

export const getListings = () => {
  return api.get('/listings');
}

export const getMakes = () => {
  return api.get('/makes');
}

export const cities = () => {
  return api.get('/cities');
}

export const getFaqs = () => {
  return api.get('/faqs');
}
