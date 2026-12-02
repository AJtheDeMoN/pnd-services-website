import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../lib/asyncHandler";
import { param } from "../lib/params";
import { prisma } from "../lib/prisma";
import { requireAuth } from "../middleware/requireAuth";

const router = Router();

const projectSchema = z.object({
  title: z.string().min(1),
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Slug must be lowercase, alphanumeric, hyphen-separated"),
  summary: z.string().optional().nullable(),
  body: z.string().optional().nullable(),
  coverImage: z.string().optional().nullable(),
  location: z.string().optional().nullable(),
  published: z.boolean().optional(),
  order: z.number().int().optional(),
});

// Public: published projects only
router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const projects = await prisma.project.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
    });
    res.json(projects);
  })
);

router.get(
  "/slug/:slug",
  asyncHandler(async (req, res) => {
    const project = await prisma.project.findFirst({
      where: { slug: param(req, "slug"), published: true },
    });
    if (!project) return res.status(404).json({ error: "Project not found" });
    res.json(project);
  })
);

// Admin: all projects (including unpublished), for the dashboard table
router.get(
  "/admin",
  requireAuth,
  asyncHandler(async (_req, res) => {
    const projects = await prisma.project.findMany({ orderBy: { order: "asc" } });
    res.json(projects);
  })
);

router.get(
  "/admin/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    const project = await prisma.project.findUnique({ where: { id: param(req, "id") } });
    if (!project) return res.status(404).json({ error: "Project not found" });
    res.json(project);
  })
);

router.post(
  "/",
  requireAuth,
  asyncHandler(async (req, res) => {
    const data = projectSchema.parse(req.body);
    const project = await prisma.project.create({ data });
    res.status(201).json(project);
  })
);

router.put(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    const data = projectSchema.partial().parse(req.body);
    const project = await prisma.project.update({ where: { id: param(req, "id") }, data });
    res.json(project);
  })
);

router.delete(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    await prisma.project.delete({ where: { id: param(req, "id") } });
    res.status(204).send();
  })
);

export default router;
