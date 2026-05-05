import { pgTable, text, serial, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const guruTable = pgTable("guru", {
  id: serial("id").primaryKey(),
  nama: text("nama").notNull(),
  nip: text("nip"),
  mata_pelajaran: text("mata_pelajaran").notNull(),
  jabatan: text("jabatan").notNull().default("Guru"),
  foto: text("foto"),
  bio: text("bio"),
  is_active: boolean("is_active").notNull().default(true),
  created_at: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertGuruSchema = createInsertSchema(guruTable).omit({ id: true, created_at: true });
export type InsertGuru = z.infer<typeof insertGuruSchema>;
export type Guru = typeof guruTable.$inferSelect;
