import { Router, type IRouter } from "express";
import { eq, asc } from "drizzle-orm";
import { db, ekskulTable } from "@workspace/db";
import {
  CreateEkskulBody,
  UpdateEkskulBody,
  UpdateEkskulParams,
  DeleteEkskulParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/ekskul", async (_req, res): Promise<void> => {
  const data = await db.select().from(ekskulTable).orderBy(asc(ekskulTable.nama));
  res.json(data);
});

router.post("/ekskul", async (req, res): Promise<void> => {
  const parsed = CreateEkskulBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [item] = await db.insert(ekskulTable).values(parsed.data).returning();
  res.status(201).json(item);
});

router.put("/ekskul/:id", async (req, res): Promise<void> => {
  const params = UpdateEkskulParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateEkskulBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [item] = await db.update(ekskulTable).set(parsed.data).where(eq(ekskulTable.id, params.data.id)).returning();
  if (!item) {
    res.status(404).json({ error: "Ekskul tidak ditemukan" });
    return;
  }
  res.json(item);
});

router.delete("/ekskul/:id", async (req, res): Promise<void> => {
  const params = DeleteEkskulParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [item] = await db.delete(ekskulTable).where(eq(ekskulTable.id, params.data.id)).returning();
  if (!item) {
    res.status(404).json({ error: "Ekskul tidak ditemukan" });
    return;
  }
  res.json({ success: true, message: "Ekskul dihapus" });
});

export default router;
