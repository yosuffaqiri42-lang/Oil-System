import { Router, type IRouter } from "express";
import { db, salesTable, productsTable, companiesTable, ledgerEntriesTable } from "@workspace/db";
import { CreateSaleBody } from "@workspace/api-zod";
import { eq, desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/sales", async (_req, res) => {
  const rows = await db
    .select({
      id: salesTable.id,
      saleNo: salesTable.saleNo,
      saleDate: salesTable.saleDate,
      customerId: salesTable.customerId,
      customerName: companiesTable.name,
      productId: salesTable.productId,
      productName: productsTable.name,
      quantityMt: salesTable.quantityMt,
      unitPriceUsd: salesTable.unitPriceUsd,
      totalUsd: salesTable.totalUsd,
      currency: salesTable.currency,
      notes: salesTable.notes,
      createdAt: salesTable.createdAt,
    })
    .from(salesTable)
    .leftJoin(companiesTable, eq(companiesTable.id, salesTable.customerId))
    .leftJoin(productsTable, eq(productsTable.id, salesTable.productId))
    .orderBy(desc(salesTable.saleDate), desc(salesTable.id));
  res.json(rows.map((r) => ({ ...r, customerName: r.customerName ?? "", productName: r.productName ?? "" })));
});

router.post("/sales", async (req, res) => {
  const body = CreateSaleBody.parse(req.body);
  const total = (Number(body.quantityMt) * Number(body.unitPriceUsd)).toFixed(4);
  const [row] = await db.insert(salesTable).values({ ...body, totalUsd: total }).returning();
  await db.insert(ledgerEntriesTable).values({
    entryDate: body.saleDate,
    kind: "sale",
    description: `فروش ${body.saleNo}`,
    debitUsd: "0",
    creditUsd: total,
    reference: body.saleNo,
  });
  const [customer] = await db.select().from(companiesTable).where(eq(companiesTable.id, row!.customerId));
  const [product] = await db.select().from(productsTable).where(eq(productsTable.id, row!.productId));
  res.json({ ...row, customerName: customer?.name ?? "", productName: product?.name ?? "" });
});

export default router;
