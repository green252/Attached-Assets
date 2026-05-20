import { pgTable, text, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const applicationsTable = pgTable("applications", {
  uid: text("uid").primaryKey(),
  nickname: text("nickname").notNull(),
  currentAlliance: text("current_alliance").notNull(),
  nationality: text("nationality").notNull(),
  gender: text("gender").notNull(),
  grade: text("grade").notNull(),
  towerLevel: text("tower_level").notNull(),
  power: real("power").notNull(),
  desiredAlliance: text("desired_alliance").notNull(),
  appliedAt: timestamp("applied_at", { withTimezone: true }).defaultNow().notNull(),
});

export const insertApplicationSchema = createInsertSchema(applicationsTable).omit({
  appliedAt: true,
});

export type InsertApplication = z.infer<typeof insertApplicationSchema>;
export type Application = typeof applicationsTable.$inferSelect;
