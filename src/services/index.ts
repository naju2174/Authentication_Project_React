import axios from "axios";
import  { User } from "../context/AuthContext";

export interface Product {
    id: string;
    name: string;
    price: number;
    description?: string;
}

// Define the base URL for the API
const API_BASE_URL = "http://localhost:3001";


//login User
export const login = async (username: string, password: string): Promise < User | null> => {
try {
    const response = await axios.get<User[]>(`${API_BASE_URL}/users`, {
        params: {
            username,
            password
        }
    });
    return response.data[0]  || null;
} catch (error) {
    console.error("Login failed:", error);
    return null;
}
};

//Fetch Products
export const getProducts = async (id: string): Promise < Product[] | null> => {
try {
    const response = await axios.get<Product[]>(`${API_BASE_URL}/products`, {
        params: {
            id
        }
    });
    return response.data || null;
} catch (error) {
    console.error("Failed to fetch products:", error);
    return null;
}
};

//Delete Product
export const deleteProduct = async (id: string): Promise <boolean> => {
    try {
        await axios.delete(`${API_BASE_URL}/products/${id}`);
        return true;
    } catch (error) {
        console.error("Failed to delete product:", error);
        return false;
    }
};
      