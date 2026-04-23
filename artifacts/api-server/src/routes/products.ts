import { Router, type IRouter } from "express";
import { db, productsTable } from "@workspace/db";
import { CreateProductBody, DeleteProductParams } from "@workspace/api-zod";
import { eq, desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/products", async (_req, res) => {
  const rows = await db.select().from(productsTable).orderBy(desc(productsTable.id));
  res.json(rows);
});

router.post("/products", async (req, res) => {
  const body = CreateProductBody.parse(req.body);
  const [row] = await db.insert(productsTable).values(body).returning();
  res.json(row);
});

router.delete("/products/:id", async (req, res) => {
  const { id } = DeleteProductParams.parse({ id: Number(req.params["id"]) });
  await db.delete(productsTable).where(eq(productsTable.id, id));
  res.json({ ok: true });
});

export default router;
