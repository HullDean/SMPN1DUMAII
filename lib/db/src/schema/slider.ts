import { pgTable, text, serial, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const sliderTable = pgTable("slider", {
  id: serial("id").primaryKey(),
  judul: text("judul").notNull(),
  subjudul: text("subjudul"),
  gambar: text("gambar").notNull(),
  urutan: integer("urutan").notNull().default(0),
  is_active: boolean("is_active").notNull().default(true),
});

export const insertSliderSchema = createInsertSchema(sliderTable).omit({ id: true });
export type InsertSlider = z.infer<typeof insertSliderSchema>;
export type Slider = typeof sliderTable.$inferSelect;
