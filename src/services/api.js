import axios from "axios";

const API = axios.create({
  baseURL: "https://ecommerce-backend-production-47e7.up.railway.app/api"
});

export default API;