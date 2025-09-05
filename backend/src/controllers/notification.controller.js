import { prisma } from "../prismaClient.js";

export async function myNotifications(req, res) {
  const notes = await prisma.notification.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: "desc" }
  });
  res.json(notes);
}

export async function markRead(req, res) {
  const id = Number(req.params.id);
  const note = await prisma.notification.findFirst({ where: { id, userId: req.user.id } });
  if (!note) return res.status(404).json({ error: "Not found" });
  const updated = await prisma.notification.update({ where: { id }, data: { read: true } });
  res.json(updated);
}
