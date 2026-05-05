import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const statistikTable = pgTable("statistik", {
  id: serial("id").primaryKey(),
  total_siswa: integer("total_siswa").notNull().default(0),
  total_guru: integer("total_guru").notNull().default(0),
  total_staff: integer("total_staff").notNull().default(0),
  total_kelas: integer("total_kelas").notNull().default(0),
  total_pengunjung: integer("total_pengunjung").notNull().default(0),
  last_reset: text("last_reset").notNull().default(""),
});

export const pengunjungHarianTable = pgTable("pengunjung_harian", {
  id: serial("id").primaryKey(),
  tanggal: text("tanggal").notNull().unique(),
  jumlah: integer("jumlah").notNull().default(0),
  updated_at: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const adminTable = pgTable("admin", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password_hash: text("password_hash").notNull(),
  nama: text("nama").notNull(),
  role: text("role").notNull().default("admin"),
  created_at: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertStatistikSchema = createInsertSchema(statistikTable).omit({ id: true });
export type InsertStatistik = z.infer<typeof insertStatistikSchema>;
export type Statistik = typeof statistikTable.$inferSelect;
