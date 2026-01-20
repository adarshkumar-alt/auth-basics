import { products } from "../data/products";
import { addToCart, getCart } from "../data/carts";

export const processAddToCart = (
    username: string,
    productId: number,
): { message: string; productId: number } => {
    const product = products.find((p) => p.id === productId);

    if (!product) {
        throw new Error("Product not found");
    }

    addToCart(username, productId);

    return { message: "Product added to cart", productId };
};

export const fetchUserCart = (
    username: string,
): { productId: number; quantity: number }[] => {
    const cartItemIds = getCart(username);

    const cartMap = new Map<number, number>();
    for (const id of cartItemIds) {
        cartMap.set(id, (cartMap.get(id) || 0) + 1);
    }

    return Array.from(cartMap.entries()).map(([productId, quantity]) => ({
        productId,
        quantity,
    }));
};
