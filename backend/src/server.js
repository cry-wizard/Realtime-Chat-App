import express from "express";
import "dotenv/config";
import path from "path";
import authRoutes from './routes/auth.route.js';
import messageRoutes from './routes/message.route.js';
import { connectDB } from "./lib/db.js";


const app = express();
app.use(express.json());
const PORT = process.env.PORT || 5000;
const __dirname = path.resolve();

app.use("/api/auth",authRoutes);
app.use("/api/message",messageRoutes);

// Make ready for deployment
if (process.env.NODE_ENV === "production") {
  const distPath = path.join(__dirname, "../frontend/dist");
  app.use(express.static(distPath));

  // ✅ Catch-all route for SPA (React, Vite, etc.)
  app.use((_, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}



app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
    connectDB();
})