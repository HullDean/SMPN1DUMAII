import { pgTable, text, serial, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const spmbTable = pgTable("spmb", {
  id: serial("id").primaryKey(),
  judul: text("judul").notNull().default("Penerimaan Peserta Didik Baru"),
  konten: text("konten").notNull().default("Informasi SPMB akan segera diumumkan."),
  tanggal_buka: text("tanggal_buka"),
  tanggal_tutup: text("tanggal_tutup"),
  kuota: integer("kuota"),
  persyaratan: text("persyaratan"),
  link_pendaftaran: text("link_pendaftaran"),
  is_active: boolean("is_active").notNull().default(false),
});

export const insertSpmbSchema = createInsertSchema(spmbTable).omit({ id: true });
export type InsertSpmb = z.infer<typeof insertSpmbSchema>;
export type Spmb = typeof spmbTable.$inferSelect;
