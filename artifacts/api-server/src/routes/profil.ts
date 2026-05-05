import { Router, type IRouter } from "express";
import { db, profilTable } from "@workspace/db";
import { UpdateProfilBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/profil", async (_req, res): Promise<void> => {
  const [item] = await db.select().from(profilTable);
  if (!item) {
    res.status(404).json({ error: "Profil belum dikonfigurasi" });
    return;
  }
  res.json(item);
});

router.put("/profil", async (req, res): Promise<void> => {
  const parsed = UpdateProfilBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const existing = await db.select().from(profilTable);
  let item;
  if (existing.length === 0) {
    [item] = await db.insert(profilTable).values(parsed.data).returning();
  } else {
    [item] = await db.update(profilTable).set(parsed.data).returning();
  }
  res.json(item);
});

export default router;
