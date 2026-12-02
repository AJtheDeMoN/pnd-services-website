import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../lib/asyncHandler";
import { param } from "../lib/params";
import { prisma } from "../lib/prisma";
import { requireAuth } from "../middleware/requireAuth";

const router = Router();

const galleryImageSchema = z.object({
  imageUrl: z.string().min(1),
  caption: z.string().optional().nullable(),
  order: z.number().int().optional(),
});

router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const images = await prisma.galleryImage.findMany({ orderBy: { order: "asc" } });
    res.json(images);
  })
);

router.post(
  "/",
  requireAuth,
  asyncHandler(async (req, res) => {
    const data = galleryImageSchema.parse(req.body);
    const image = await prisma.galleryImage.create({ data });
    res.status(201).json(image);
  })
);

router.put(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    const data = galleryImageSchema.partial().parse(req.body);
    const image = await prisma.galleryImage.update({ where: { id: param(req, "id") }, data });
    res.json(image);
  })
);

router.delete(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    await prisma.galleryImage.delete({ where: { id: param(req, "id") } });
    res.status(204).send();
  })
);

export default router;
