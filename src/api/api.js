import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8055",
  withCredentials: true
});

export default API;
