import axios from "axios";

const httpClient = axios.create({
  baseURL: "http://localhost:5000/", //server
});

// Request interceptor
httpClient.interceptors.request.use(
  (request) => {
    let token = window.localStorage.getItem("FleetLinkToken");
    // if (token) {
    //   token = JSON.parse(token);
    // }

    request.headers["Authorization"] = `Bearer ${token}`;

    return request;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
httpClient.interceptors.response.use(
  (response) => {
    // Do something with the response data
    return response;
  },
  (error) => {
    // Do something with the response error (e.g., error handling, logging)
    return Promise.reject(error);
  }
);

export default httpClient;
