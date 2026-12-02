import "dotenv/config";

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

const DEV_JWT_SECRET = "dev-only-change-me-in-production";

if (process.env.NODE_ENV === "production" && (process.env.JWT_SECRET ?? "").length < 32) {
  throw new Error("JWT_SECRET must be a random string of at least 32 characters in production.");
}
if (process.env.NODE_ENV === "production" && process.env.JWT_SECRET === DEV_JWT_SECRET) {
  throw new Error("JWT_SECRET is still the development default. Set a new one in production.");
}

export const env = {
  port: Number(process.env.PORT ?? 4000),
  jwtSecret: required("JWT_SECRET"),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? "7d",
  // Comma-separated list, e.g. "https://pnd.vercel.app,https://www.pndservices.com.au"
  frontendOrigins: (process.env.FRONTEND_ORIGIN ?? "http://localhost:3000")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
  adminEmail: process.env.ADMIN_EMAIL ?? "admin@pndservices.com.au",
  adminPassword: process.env.ADMIN_PASSWORD ?? "ChangeMe123!",
  nodeEnv: process.env.NODE_ENV ?? "development",
};
