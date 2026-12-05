import express from "express";
import authRoutes from './routes/auth.routes.js';
const app = express();

// Middleware
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("AI Document Intelligence API is running");
});

// Routes

app.use("/api/auth", authRoutes);



export default app;