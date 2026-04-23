import { Router, type IRouter } from "express";
import { db, inventoryMovementsTable, productsTable } from "@workspace/db";
import { CreateInventoryMovementBody } from "@workspace/api-zod";
import { eq, desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/inventory/movements", async (_req, res) => {
  const rows = await db
    .select({
      id: inventoryMovementsTable.id,
      movementDate: inventoryMovementsTable.movementDate,
      productId: inventoryMovementsTable.productId,
      productName: productsTable.name,
      direction: inventoryMovementsTable.direction,
      quantityMt: inventoryMovementsTable.quantityMt,
      location: inventoryMovementsTable.location,
      contractId: inventoryMovementsTable.contractId,
      reference: inventoryMovementsTable.reference,
      notes: inventoryMovementsTable.notes,
      createdAt: inventoryMovementsTable.createdAt,
    })
    .from(inventoryMovementsTable)
    .leftJoin(productsTable, eq(productsTable.id, inventoryMovementsTable.productId))
    .orderBy(desc(inventoryMovementsTable.movementDate), desc(inventoryMovementsTable.id));
  res.json(rows.map((r) => ({ ...r, productName: r.productName ?? "" })));
});

router.post("/inventory/movements", async (req, res) => {
  const body = CreateInventoryMovementBody.parse(req.body);
  const [row] = await db.insert(inventoryMovementsTable).values(body).returning();
  const [product] = await db.select().from(productsTable).where(eq(productsTable.id, row!.productId));
  res.json({ ...row, productName: product?.name ?? "" });
});

export default router;
