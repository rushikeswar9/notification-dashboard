import axios from "axios";

const API = axios.create({
  baseURL: "https://notification-ai-engine.onrender.com/api",
});

export default API;