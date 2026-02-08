import axios from "axios";
import type { User } from "../models/User";

const API_URL = "https://6988ae74780e8375a688eb81.mockapi.io/users";

export const getUsers = () => axios.get<User[]>(API_URL);

export const createUser = (user: User) =>
  axios.post<User>(API_URL, user);

export const updateUser = (id: string, user: User) =>
  axios.put<User>(`${API_URL}/${id}`, user);

export const deleteUser = (id: string) =>
  axios.delete(`${API_URL}/${id}`);
