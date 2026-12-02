import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { env } from "./lib/env";
import { UPLOADS_DIR } from "./middleware/upload";
import { errorHandler } from "./middleware/errorHandler";

import articlesRoutes from "./routes/articles.routes";
import authRoutes from "./routes/auth.routes";
import contactRoutes from "./routes/contact.routes";
import galleryRoutes from "./routes/gallery.routes";
import projectsRoutes from "./routes/projects.routes";
import servicesRoutes from "./routes/services.routes";
import settingsRoutes from "./routes/settings.routes";
import slidesRoutes from "./routes/slides.routes";
import uploadRoutes from "./routes/upload.routes";

export const app = express();

// In production the frontend proxies /api/* through its own domain (see the
// frontend's next.config.ts), so browsers never call this API cross-origin.
// CORS stays enabled for local dev and for any origin listed in FRONTEND_ORIGIN.
app.use(cors({ origin: env.frontendOrigins, credentials: true }));
app.use(express.json());
app.use(cookieParser());
// Local-dev uploads only; Vercel ignores express.static (production images live in Vercel Blob).
app.use("/uploads", express.static(UPLOADS_DIR));

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.use("/api/auth", authRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/services", servicesRoutes);
app.use("/api/projects", projectsRoutes);
app.use("/api/articles", articlesRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/slides", slidesRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/upload", uploadRoutes);

app.use(errorHandler);

// Vercel's Express support uses the default export as the request handler.
export default app;
