import { Router, Response, Request } from "express";
import { authenticate, AuthRequest } from "../middleware/auth";
import { attemptLogin } from "../utils/loginUtils";
import { processAddToCart, fetchUserCart } from "../utils/cartUtils";

const router = Router();

router.post("/login", async (req: Request, res: Response) => {
    const { username, password } = req.body;

    if (!username || !password) {
        res.status(400).json({ error: "Username and password are required" });
        return;
    }

    try {
        const { token, user } = await attemptLogin(username, password);

        // Set httpOnly cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 3600000, // 1 hour
        });

        res.json({ user });
    } catch (err) {
        res.status(401).json({ error: "Invalid credentials" });
    }
});

// Protected Routes
router.use(authenticate);

router.get("/profile", (_req: Request, res: Response) => {
    res.send("This is a protected route. (Mock)");
});

router.post("/add-to-cart", (req: AuthRequest, res: Response) => {
    const { productId } = req.body;
    const user = req.user;

    if (!productId) {
        res.status(400).json({ error: "Product ID is required" });
        return;
    }

    // user is guaranteed to exist by authenticate middleware
    if (user) {
        try {
            const result = processAddToCart(user.username, productId);
            res.json(result);
        } catch (err) {
            res.status(404).json({ error: (err as Error).message });
        }
    } else {
        // Fallback if type narrowing fails, though middleware ensures it
        res.status(401).json({ error: "Unauthorized" });
    }
});

router.get("/cart", (req: AuthRequest, res: Response) => {
    const user = req.user;

    if (!user) {
        res.status(401).json({ error: "Unauthorized" });
        return;
    }

    const cart = fetchUserCart(user.username);
    res.json({ cart });
});

export default router;
