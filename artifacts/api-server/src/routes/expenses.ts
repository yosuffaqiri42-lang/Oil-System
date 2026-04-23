import { Router, type IRouter } from "express";
import { db, expensesTable, ledgerEntriesTable } from "@workspace/db";
import { CreateExpenseBody } from "@workspace/api-zod";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/expenses", async (_req, res) => {
  const rows = await db.select().from(expensesTable).orderBy(desc(expensesTable.expenseDate), desc(expensesTable.id));
  res.json(rows);
});

router.post("/expenses", async (req, res) => {
  const body = CreateExpenseBody.parse(req.body);
  const [row] = await db.insert(expensesTable).values(body).returning();
  await db.insert(ledgerEntriesTable).values({
    entryDate: body.expenseDate,
    kind: "expense",
    description: `${body.category} — ${body.description}`,
    debitUsd: body.amountUsd,
    creditUsd: "0",
    reference: null,
  });
  res.json(row);
});

export default router;
