import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import unprotectedRoutes from "./routes/unprotected";
import protectedRoutes from "./routes/protectedRoutes";

const app = express();
const PORT = 8000;

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5175",
    credentials: true,
  })
);

app.use(unprotectedRoutes);
app.use(protectedRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
