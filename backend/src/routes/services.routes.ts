import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../lib/asyncHandler";
import { param } from "../lib/params";
import { prisma } from "../lib/prisma";
import { requireAuth } from "../middleware/requireAuth";

const router = Router();

const serviceItemSchema = z.object({
  category: z.enum(["PLAN", "DEVELOPMENT"]),
  title: z.string().min(1),
  description: z.string().optional().nullable(),
  order: z.number().int().optional(),
});

// Public: flat list, ordered by category then order. The frontend groups by category.
router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const items = await prisma.serviceItem.findMany({
      orderBy: [{ category: "asc" }, { order: "asc" }],
    });
    res.json(items);
  })
);

router.post(
  "/",
  requireAuth,
  asyncHandler(async (req, res) => {
    const data = serviceItemSchema.parse(req.body);
    const item = await prisma.serviceItem.create({ data });
    res.status(201).json(item);
  })
);

router.put(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    const data = serviceItemSchema.partial().parse(req.body);
    const item = await prisma.serviceItem.update({ where: { id: param(req, "id") }, data });
    res.json(item);
  })
);

router.delete(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    await prisma.serviceItem.delete({ where: { id: param(req, "id") } });
    res.status(204).send();
  })
);

export default router;
