import { Router, type IRouter } from "express";
import { db, contractsTable, companiesTable, productsTable } from "@workspace/db";
import { CreateContractBody, GetContractParams, DeleteContractParams } from "@workspace/api-zod";
import { eq, desc } from "drizzle-orm";

const router: IRouter = Router();

async function listContractsJoined(id?: number) {
  const q = db
    .select({
      id: contractsTable.id,
      contractNo: contractsTable.contractNo,
      supplierId: contractsTable.supplierId,
      supplierName: companiesTable.name,
      productId: contractsTable.productId,
      productName: productsTable.name,
      quantityMt: contractsTable.quantityMt,
      currency: contractsTable.currency,
      priceBasis: contractsTable.priceBasis,
      premiumUsd: contractsTable.premiumUsd,
      status: contractsTable.status,
      signedDate: contractsTable.signedDate,
      loadingPort: contractsTable.loadingPort,
      dischargePort: contractsTable.dischargePort,
      notes: contractsTable.notes,
      createdAt: contractsTable.createdAt,
    })
    .from(contractsTable)
    .leftJoin(companiesTable, eq(companiesTable.id, contractsTable.supplierId))
    .leftJoin(productsTable, eq(productsTable.id, contractsTable.productId));
  return id ? q.where(eq(contractsTable.id, id)) : q.orderBy(desc(contractsTable.id));
}

router.get("/contracts", async (_req, res) => {
  const rows = await listContractsJoined();
  res.json(rows.map((r) => ({ ...r, supplierName: r.supplierName ?? "", productName: r.productName ?? "" })));
});

router.get("/contracts/:id", async (req, res) => {
  const { id } = GetContractParams.parse({ id: Number(req.params["id"]) });
  const [row] = await listContractsJoined(id);
  if (!row) {
    res.status(404).json({ error: "not found" });
    return;
  }
  res.json({ ...row, supplierName: row.supplierName ?? "", productName: row.productName ?? "" });
});

router.post("/contracts", async (req, res) => {
  const body = CreateContractBody.parse(req.body);
  const [row] = await db.insert(contractsTable).values({
    ...body,
    premiumUsd: body.premiumUsd ?? "0",
  }).returning();
  const [joined] = await listContractsJoined(row!.id);
  res.json({ ...joined, supplierName: joined!.supplierName ?? "", productName: joined!.productName ?? "" });
});

router.delete("/contracts/:id", async (req, res) => {
  const { id } = DeleteContractParams.parse({ id: Number(req.params["id"]) });
  await db.delete(contractsTable).where(eq(contractsTable.id, id));
  res.json({ ok: true });
});

export default router;
