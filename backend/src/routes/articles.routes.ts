import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../lib/asyncHandler";
import { param } from "../lib/params";
import { prisma } from "../lib/prisma";
import { requireAuth } from "../middleware/requireAuth";

const router = Router();

const articleSchema = z.object({
  title: z.string().min(1),
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Slug must be lowercase, alphanumeric, hyphen-separated"),
  excerpt: z.string().optional().nullable(),
  body: z.string().optional().nullable(),
  coverImage: z.string().optional().nullable(),
  published: z.boolean().optional(),
});

// Public: published articles only, newest first
router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const articles = await prisma.article.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
    });
    res.json(articles);
  })
);

router.get(
  "/slug/:slug",
  asyncHandler(async (req, res) => {
    const article = await prisma.article.findFirst({
      where: { slug: param(req, "slug"), published: true },
    });
    if (!article) return res.status(404).json({ error: "Article not found" });
    res.json(article);
  })
);

router.get(
  "/admin",
  requireAuth,
  asyncHandler(async (_req, res) => {
    const articles = await prisma.article.findMany({ orderBy: { createdAt: "desc" } });
    res.json(articles);
  })
);

router.get(
  "/admin/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    const article = await prisma.article.findUnique({ where: { id: param(req, "id") } });
    if (!article) return res.status(404).json({ error: "Article not found" });
    res.json(article);
  })
);

router.post(
  "/",
  requireAuth,
  asyncHandler(async (req, res) => {
    const data = articleSchema.parse(req.body);
    const article = await prisma.article.create({
      data: { ...data, publishedAt: data.published === false ? null : new Date() },
    });
    res.status(201).json(article);
  })
);

router.put(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    const data = articleSchema.partial().parse(req.body);
    const existing = await prisma.article.findUnique({ where: { id: param(req, "id") } });
    if (!existing) return res.status(404).json({ error: "Article not found" });

    const publishedAt =
      data.published === true && !existing.publishedAt
        ? new Date()
        : data.published === false
        ? null
        : existing.publishedAt;

    const article = await prisma.article.update({
      where: { id: param(req, "id") },
      data: { ...data, publishedAt },
    });
    res.json(article);
  })
);

router.delete(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    await prisma.article.delete({ where: { id: param(req, "id") } });
    res.status(204).send();
  })
);

export default router;
