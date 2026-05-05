import { Router, type IRouter } from "express";
import { eq, desc } from "drizzle-orm";
import { db, pengumumanTable } from "@workspace/db";
import {
  CreatePengumumanBody,
  UpdatePengumumanBody,
  UpdatePengumumanParams,
  DeletePengumumanParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/pengumuman", async (_req, res): Promise<void> => {
  const data = await db.select().from(pengumumanTable).orderBy(desc(pengumumanTable.prioritas), desc(pengumumanTable.created_at));
  res.json(data);
});

router.post("/pengumuman", async (req, res): Promise<void> => {
  const parsed = CreatePengumumanBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [item] = await db.insert(pengumumanTable).values(parsed.data).returning();
  res.status(201).json(item);
});

router.put("/pengumuman/:id", async (req, res): Promise<void> => {
  const params = UpdatePengumumanParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdatePengumumanBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [item] = await db.update(pengumumanTable).set(parsed.data).where(eq(pengumumanTable.id, params.data.id)).returning();
  if (!item) {
    res.status(404).json({ error: "Pengumuman tidak ditemukan" });
    return;
  }
  res.json(item);
});

router.delete("/pengumuman/:id", async (req, res): Promise<void> => {
  const params = DeletePengumumanParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [item] = await db.delete(pengumumanTable).where(eq(pengumumanTable.id, params.data.id)).returning();
  if (!item) {
    res.status(404).json({ error: "Pengumuman tidak ditemukan" });
    return;
  }
  res.json({ success: true, message: "Pengumuman dihapus" });
});

export default router;
