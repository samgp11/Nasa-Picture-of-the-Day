import axios from "axios";

const NASA_API_KEY = "WQ1t8D7xkGSsrVfCdvhn52Kz8rjjSTgPLcKQUqk1"; 


const nasaApi = axios.create({
  baseURL: "https://api.nasa.gov/planetary/",
  params: {
    api_key: NASA_API_KEY,
  },
});

export default nasaApi;