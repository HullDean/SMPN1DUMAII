import { pgTable, text, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const profilTable = pgTable("profil", {
  id: serial("id").primaryKey(),
  nama_sekolah: text("nama_sekolah").notNull().default("SMP Negeri 1 Dumai"),
  npsn: text("npsn").notNull().default("10401601"),
  alamat: text("alamat").notNull().default("Jl. Pattimura No. 1, Dumai"),
  telepon: text("telepon"),
  email: text("email"),
  website: text("website"),
  kepala_sekolah: text("kepala_sekolah").notNull().default("Drs. H. Ahmad Fauzi, M.Pd"),
  foto_kepsek: text("foto_kepsek"),
  sambutan_kepsek: text("sambutan_kepsek"),
  visi: text("visi").notNull().default("Terwujudnya peserta didik yang beriman, bertaqwa, berprestasi, berkarakter, dan berwawasan lingkungan"),
  misi: text("misi").notNull().default("1. Meningkatkan keimanan dan ketaqwaan\n2. Melaksanakan pembelajaran berkualitas\n3. Mengembangkan potensi siswa"),
  sejarah: text("sejarah"),
  akreditasi: text("akreditasi").default("A"),
  tahun_berdiri: text("tahun_berdiri").default("1964"),
  logo: text("logo"),
});

export const insertProfilSchema = createInsertSchema(profilTable).omit({ id: true });
export type InsertProfil = z.infer<typeof insertProfilSchema>;
export type Profil = typeof profilTable.$inferSelect;
