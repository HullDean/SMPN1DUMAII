import { Router, type IRouter } from "express";
import { db, spmbTable } from "@workspace/db";
import { UpdateSpmbInfoBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/spmb", async (_req, res): Promise<void> => {
  const [item] = await db.select().from(spmbTable);
  if (!item) {
    res.status(404).json({ error: "Info SPMB belum dikonfigurasi" });
    return;
  }
  res.json(item);
});

router.put("/spmb", async (req, res): Promise<void> => {
  const parsed = UpdateSpmbInfoBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const existing = await db.select().from(spmbTable);
  let item;
  if (existing.length === 0) {
    [item] = await db.insert(spmbTable).values(parsed.data).returning();
  } else {
    [item] = await db.update(spmbTable).set(parsed.data).returning();
  }
  res.json(item);
});

export default router;
