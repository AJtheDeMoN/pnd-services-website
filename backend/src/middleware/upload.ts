import { put } from "@vercel/blob";
import fs from "fs/promises";
import multer from "multer";
import path from "path";

// Local-dev fallback only. On Vercel the filesystem is read-only and
// express.static is ignored, so production uploads go to Vercel Blob.
export const UPLOADS_DIR = path.join(__dirname, "..", "..", "uploads");

// Vercel Functions reject request bodies over 4.5 MB, so stay under that.
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif", "image/svg+xml"]);

export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_UPLOAD_BYTES },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      cb(new Error("Unsupported file type. Please upload an image."));
      return;
    }
    cb(null, true);
  },
});

/** Blob is configured when Vercel provides a token (or OIDC store binding). */
export function blobStorageEnabled(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
}

function safeFilename(originalName: string): string {
  const ext = path.extname(originalName).toLowerCase();
  const base =
    path
      .basename(originalName, ext)
      .replace(/[^a-z0-9-_]/gi, "-")
      .toLowerCase()
      .slice(0, 60) || "image";
  return `${base}${ext}`;
}

/**
 * Stores an uploaded image and returns the URL to save in the database:
 * an absolute Vercel Blob URL in production, or `/uploads/<file>` locally.
 */
export async function storeUpload(file: Express.Multer.File): Promise<string> {
  const filename = safeFilename(file.originalname);

  if (blobStorageEnabled()) {
    const blob = await put(`uploads/${filename}`, file.buffer, {
      access: "public",
      addRandomSuffix: true,
      contentType: file.mimetype,
    });
    return blob.url;
  }

  if (process.env.VERCEL) {
    throw new Error("Image storage is not configured. Connect a Vercel Blob store to this project.");
  }

  await fs.mkdir(UPLOADS_DIR, { recursive: true });
  const ext = path.extname(filename);
  const unique = `${path.basename(filename, ext)}-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
  await fs.writeFile(path.join(UPLOADS_DIR, unique), file.buffer);
  return `/uploads/${unique}`;
}
