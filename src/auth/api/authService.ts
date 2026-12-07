import axios from "axios";
import type { LoginRequest , AuthResponse } from "../types/index";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

export const loginUser = async (credentials: LoginRequest): Promise<AuthResponse> => {
    const response = await axios.post<AuthResponse>(`${API_URL}/user/login`, credentials);
    return response.data;
}

export const registerUser = async (credentials: LoginRequest): Promise<AuthResponse> => {
    const response = await axios.post<AuthResponse>(`${API_URL}/user/register`, credentials);
    return response.data;
}