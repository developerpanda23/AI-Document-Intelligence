import express from "express";
import authRoutes from './routes/auth.routes.js';
import { protect } from "./middlewares/auth.middleware.js";
import documentRoutes from "./routes/document.routes.js";

const app = express();

// Middleware
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("AI Document Intelligence API is running");
});

app.get("/api/auth/profile", protect, (req, res) => {
    res.status(200).json({ message: "This is a protected route", user: req.user });
}
)

// Routes

app.use("/api/auth", authRoutes);
app.use("/api/documents", documentRoutes);



export default app;