import axios from "axios";

const API_URL = "http://localhost:5000/api";

export const fetchFoods = () => axios.get(`${API_URL}/foods`);
export const createFood = (data) => axios.post(`${API_URL}/foods`, data);
export const createOrder = (data) => axios.post(`${API_URL}/orders`, data);
