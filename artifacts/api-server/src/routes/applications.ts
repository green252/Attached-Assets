import { Router } from "express";
import { db, applicationsTable } from "@workspace/db";
import { eq, desc, sql } from "drizzle-orm";
import { insertApplicationSchema } from "@workspace/db";

const router = Router();

router.get("/applications", async (req, res) => {
  try {
    const all = await db
      .select()
      .from(applicationsTable)
      .orderBy(desc(applicationsTable.appliedAt));
    res.json(all);
  } catch (err) {
    req.log.error({ err }, "Failed to list applications");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/applications/stats/summary", async (req, res) => {
  try {
    const totalResult = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(applicationsTable);
    const total = totalResult[0]?.count ?? 0;

    const byGrade = await db
      .select({
        grade: applicationsTable.grade,
        count: sql<number>`count(*)::int`,
      })
      .from(applicationsTable)
      .groupBy(applicationsTable.grade);

    const byGender = await db
      .select({
        gender: applicationsTable.gender,
        count: sql<number>`count(*)::int`,
      })
      .from(applicationsTable)
      .groupBy(applicationsTable.gender);

    const recentResult = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(applicationsTable)
      .where(sql`applied_at >= now() - interval '7 days'`);
    const recentCount = recentResult[0]?.count ?? 0;

    res.json({ total, byGrade, byGender, recentCount });
  } catch (err) {
    req.log.error({ err }, "Failed to get stats");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/applications/:uid", async (req, res) => {
  try {
    const { uid } = req.params;
    const rows = await db
      .select()
      .from(applicationsTable)
      .where(eq(applicationsTable.uid, uid));
    if (!rows.length) {
      res.status(404).json({ error: "Application not found" });
      return;
    }
    res.json(rows[0]);
  } catch (err) {
    req.log.error({ err }, "Failed to get application");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/applications", async (req, res) => {
  try {
    const parsed = insertApplicationSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid input" });
      return;
    }

    const data = parsed.data;
    const existing = await db
      .select()
      .from(applicationsTable)
      .where(eq(applicationsTable.uid, data.uid));

    let result;
    if (existing.length) {
      const rows = await db
        .update(applicationsTable)
        .set({
          nickname: data.nickname,
          currentAlliance: data.currentAlliance,
          nationality: data.nationality,
          gender: data.gender,
          grade: data.grade,
          towerLevel: data.towerLevel,
          power: data.power,
          desiredAlliance: data.desiredAlliance,
          appliedAt: new Date(),
        })
        .where(eq(applicationsTable.uid, data.uid))
        .returning();
      result = rows[0];
    } else {
      const rows = await db
        .insert(applicationsTable)
        .values(data)
        .returning();
      result = rows[0];
    }

    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to submit application");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
