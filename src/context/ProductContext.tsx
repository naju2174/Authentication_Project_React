import { createContext, useContext, useEffect, useMemo, useState } from "react";
import db from "../services/db.json";

export interface Product {
    id: string;
    name: string;
    price: number;
}

interface ProductContextType {
    products: Product[];
    editProduct: (id: string, updates: Partial<Pick<Product, "name" | "price">>) => { success: boolean; message: string };
    deleteProduct: (id: string) => { success: boolean; message: string };
    reloadProducts: () => void;
}

const ProductContext = createContext<ProductContextType | null>(null);
const LOCALSTORAGE_PRODUCTS_KEY = "productList";

export const ProductProvider = ({ children }: { children: React.ReactNode }) => {
    const [products, setProducts] = useState<Product[]>([]);

    const loadProducts = () => {
        const savedProducts = localStorage.getItem(LOCALSTORAGE_PRODUCTS_KEY);
        if (savedProducts) {
            try {
                const parsedProducts = JSON.parse(savedProducts) as Product[];
                if (Array.isArray(parsedProducts) && parsedProducts.length > 0) {
                    setProducts(parsedProducts);
                    return;
                }
            } catch {
                // invalid localStorage; fall back
            }
        }
        setProducts(db.products);
    };

    useEffect(() => {
        loadProducts();
    }, []);

    useEffect(() => {
        localStorage.setItem(LOCALSTORAGE_PRODUCTS_KEY, JSON.stringify(products));
    }, [products]);

    const editProduct = (id: string, updates: Partial<Pick<Product, "name" | "price">>) => {
        let found = false;
        setProducts((prev) =>
            prev.map((product) => {
                if (product.id === id) {
                    found = true;
                    return { ...product, ...updates };
                }
                return product;
            })
        );

        if (!found) {
            return { success: false, message: "Product not found." };
        }

        return { success: true, message: "Product updated successfully." };
    };

    const deleteProduct = (id: string) => {
        const exists = products.some((p) => p.id === id);
        if (!exists) {
            return { success: false, message: "Product not found." };
        }

        setProducts((prev) => prev.filter((p) => p.id !== id));
        return { success: true, message: "Product deleted successfully." };
    };

    const value = useMemo(
        () => ({ products, editProduct, deleteProduct, reloadProducts: loadProducts }),
        [products]
    );

    return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
};

export const useProducts = () => {
    const context = useContext(ProductContext);
    if (!context) {
        throw new Error("useProducts must be used within a ProductProvider");
    }
    return context;
};