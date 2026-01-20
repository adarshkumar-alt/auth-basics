// In-memory cart store: userId -> productId[]
const carts: Record<string, number[]> = {};

export const addToCart = (userId: string, productId: number): void => {
    if (!carts[userId]) {
        carts[userId] = [];
    }
    carts[userId].push(productId);
};

export const getCart = (userId: string): number[] => {
    return carts[userId] || [];
};
