import { Router, type IRouter } from "express";
import { db, plattsPricesTable, fxRatesTable, productsTable } from "@workspace/db";
import { CreatePlattsPriceBody, CreateFxRateBody } from "@workspace/api-zod";
import { eq, desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/platts-prices", async (_req, res) => {
  const rows = await db
    .select({
      id: plattsPricesTable.id,
      productId: plattsPricesTable.productId,
      productName: productsTable.name,
      priceDate: plattsPricesTable.priceDate,
      priceUsd: plattsPricesTable.priceUsd,
      notes: plattsPricesTable.notes,
      createdAt: plattsPricesTable.createdAt,
    })
    .from(plattsPricesTable)
    .leftJoin(productsTable, eq(productsTable.id, plattsPricesTable.productId))
    .orderBy(desc(plattsPricesTable.priceDate));
  res.json(rows.map((r) => ({ ...r, productName: r.productName ?? "" })));
});

router.post("/platts-prices", async (req, res) => {
  const body = CreatePlattsPriceBody.parse(req.body);
  const [row] = await db.insert(plattsPricesTable).values(body).returning();
  const [product] = await db.select().from(productsTable).where(eq(productsTable.id, row!.productId));
  res.json({ ...row, productName: product?.name ?? "" });
});

router.get("/fx-rates", async (_req, res) => {
  const rows = await db.select().from(fxRatesTable).orderBy(desc(fxRatesTable.rateDate));
  res.json(rows);
});

router.post("/fx-rates", async (req, res) => {
  const body = CreateFxRateBody.parse(req.body);
  const [row] = await db.insert(fxRatesTable).values(body).returning();
  res.json(row);
});

export default router;
