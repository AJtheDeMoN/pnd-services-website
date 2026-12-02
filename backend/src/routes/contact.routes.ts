import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../lib/asyncHandler";
import { param } from "../lib/params";
import { prisma } from "../lib/prisma";
import { requireAuth } from "../middleware/requireAuth";

const router = Router();

const contactSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional().nullable(),
  message: z.string().min(1),
});

// Public: "Get in Touch" form submission
router.post(
  "/",
  asyncHandler(async (req, res) => {
    const data = contactSchema.parse(req.body);
    const submission = await prisma.contactMessage.create({ data });
    res.status(201).json({ id: submission.id });
  })
);

router.get(
  "/",
  requireAuth,
  asyncHandler(async (_req, res) => {
    const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
    res.json(messages);
  })
);

router.patch(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    const { read } = z.object({ read: z.boolean() }).parse(req.body);
    const message = await prisma.contactMessage.update({ where: { id: param(req, "id") }, data: { read } });
    res.json(message);
  })
);

router.delete(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    await prisma.contactMessage.delete({ where: { id: param(req, "id") } });
    res.status(204).send();
  })
);

export default router;
