import { Router, type IRouter } from "express";
import { db, dispatchesTable, productsTable } from "@workspace/db";
import { CreateDispatchBody } from "@workspace/api-zod";
import { eq, desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/dispatches", async (_req, res) => {
  const rows = await db
    .select({
      id: dispatchesTable.id,
      dispatchNo: dispatchesTable.dispatchNo,
      dispatchDate: dispatchesTable.dispatchDate,
      mode: dispatchesTable.mode,
      productId: dispatchesTable.productId,
      productName: productsTable.name,
      quantityMt: dispatchesTable.quantityMt,
      origin: dispatchesTable.origin,
      destination: dispatchesTable.destination,
      carrierName: dispatchesTable.carrierName,
      vehicleRef: dispatchesTable.vehicleRef,
      status: dispatchesTable.status,
      notes: dispatchesTable.notes,
      createdAt: dispatchesTable.createdAt,
    })
    .from(dispatchesTable)
    .leftJoin(productsTable, eq(productsTable.id, dispatchesTable.productId))
    .orderBy(desc(dispatchesTable.dispatchDate), desc(dispatchesTable.id));
  res.json(rows.map((r) => ({ ...r, productName: r.productName ?? "" })));
});

router.post("/dispatches", async (req, res) => {
  const body = CreateDispatchBody.parse(req.body);
  const [row] = await db.insert(dispatchesTable).values(body).returning();
  const [product] = await db.select().from(productsTable).where(eq(productsTable.id, row!.productId));
  res.json({ ...row, productName: product?.name ?? "" });
});

export default router;
