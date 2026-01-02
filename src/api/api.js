import axios from "axios";

export const restuarantAPI = axios.create({
    baseURL: "http://localhost:9091"
});

export const itemsAPI = axios.create({
    baseURL:"http://localhost:9095"
})

export const orderAPI = axios.create({
    baseURL:"http://localhost:9097"
})

export const userAPI = axios.create({
    baseURL:"http://localhost:9093"
})