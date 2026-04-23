import { Router, type IRouter } from "express";
import { db, ledgerEntriesTable } from "@workspace/db";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/ledger", async (_req, res) => {
  const rows = await db.select().from(ledgerEntriesTable).orderBy(desc(ledgerEntriesTable.entryDate), desc(ledgerEntriesTable.id));
  res.json(rows);
});

export default router;
