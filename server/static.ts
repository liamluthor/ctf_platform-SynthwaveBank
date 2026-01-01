import express, { type Express } from "express";
import fs from "fs";
import path from "path";

const BASE_PATH = process.env.BASE_PATH || '';

export function serveStatic(app: Express) {
  const distPath = path.resolve(__dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  // Serve static assets (CSS, JS, images, etc.)
  app.use(express.static(distPath, {
    index: false, // Don't automatically serve index.html
    setHeaders: (res, filepath) => {
      // Ensure proper MIME types for static assets
      if (filepath.endsWith('.js')) {
        res.setHeader('Content-Type', 'application/javascript');
      } else if (filepath.endsWith('.css')) {
        res.setHeader('Content-Type', 'text/css');
      }
    }
  }));

  // Serve index.html for all routes
  app.get("*", (_req, res) => {
    const indexPath = path.resolve(distPath, "index.html");
    const html = fs.readFileSync(indexPath, "utf-8");

    res.setHeader("Content-Type", "text/html");
    res.send(html);
  });
}
