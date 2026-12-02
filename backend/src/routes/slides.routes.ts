import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../lib/asyncHandler";
import { param } from "../lib/params";
import { prisma } from "../lib/prisma";
import { requireAuth } from "../middleware/requireAuth";

const router = Router();

const slideSchema = z.object({
  imageUrl: z.string().min(1),
  headline: z.string().optional().nullable(),
  subtext: z.string().optional().nullable(),
  linkUrl: z.string().optional().nullable(),
  order: z.number().int().optional(),
  active: z.boolean().optional(),
});

// Public: active slides only, for the homepage hero slider
router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const slides = await prisma.heroSlide.findMany({
      where: { active: true },
      orderBy: { order: "asc" },
    });
    res.json(slides);
  })
);

// Admin: all slides (including inactive), for the dashboard table
router.get(
  "/admin",
  requireAuth,
  asyncHandler(async (_req, res) => {
    const slides = await prisma.heroSlide.findMany({ orderBy: { order: "asc" } });
    res.json(slides);
  })
);

router.post(
  "/",
  requireAuth,
  asyncHandler(async (req, res) => {
    const data = slideSchema.parse(req.body);
    const slide = await prisma.heroSlide.create({ data });
    res.status(201).json(slide);
  })
);

router.put(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    const data = slideSchema.partial().parse(req.body);
    const slide = await prisma.heroSlide.update({ where: { id: param(req, "id") }, data });
    res.json(slide);
  })
);

router.delete(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    await prisma.heroSlide.delete({ where: { id: param(req, "id") } });
    res.status(204).send();
  })
);

export default router;
