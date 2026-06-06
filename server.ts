import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Handlers
import articlesHandler from "./api/articles.js";
import produitsHandler from "./api/produits.js";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware to support JSON and URL-encoded parsing
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Expose CMS endpoints
  app.all("/api/articles", async (req, res) => {
    try {
      await articlesHandler(req, res);
    } catch (err) {
      console.error("Articles API error:", err);
      res.status(500).json({ error: "Internal Server Error", message: err.message });
    }
  });

  app.all("/api/produits", async (req, res) => {
    try {
      await produitsHandler(req, res);
    } catch (err) {
      console.error("Products API error:", err);
      res.status(500).json({ error: "Internal Server Error", message: err.message });
    }
  });

  // Serve static assets out of public or main assets
  app.use("/assets", express.static(path.join(process.cwd(), "src/assets")));

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting development mode with Vite live compiler...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting production mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Noir Atelier Engine] Running at http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start Noir Atelier backend server:", error);
});
