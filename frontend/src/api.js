import axios from 'axios';

const baseURL = `http://${window.location.hostname}:8000/api/`;

const api = axios.create({
    baseURL: baseURL,
});

export default api;