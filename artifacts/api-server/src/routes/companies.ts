import { Router, type IRouter } from "express";
import { db, companiesTable } from "@workspace/db";
import { CreateCompanyBody, DeleteCompanyParams, ListCompaniesQueryParams } from "@workspace/api-zod";
import { eq, desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/companies", async (req, res) => {
  const params = ListCompaniesQueryParams.parse(req.query);
  const rows = params.kind
    ? await db.select().from(companiesTable).where(eq(companiesTable.kind, params.kind)).orderBy(desc(companiesTable.id))
    : await db.select().from(companiesTable).orderBy(desc(companiesTable.id));
  res.json(rows);
});

router.post("/companies", async (req, res) => {
  const body = CreateCompanyBody.parse(req.body);
  const [row] = await db.insert(companiesTable).values(body).returning();
  res.json(row);
});

router.delete("/companies/:id", async (req, res) => {
  const { id } = DeleteCompanyParams.parse({ id: Number(req.params["id"]) });
  await db.delete(companiesTable).where(eq(companiesTable.id, id));
  res.json({ ok: true });
});

export default router;
