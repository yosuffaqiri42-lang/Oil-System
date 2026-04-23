import { Router, type IRouter } from "express";
import {
  db,
  contractsTable,
  salesTable,
  expensesTable,
  inventoryMovementsTable,
  dispatchesTable,
  productsTable,
} from "@workspace/db";
import { sql, eq, desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/dashboard/summary", async (_req, res) => {
  const [contractStats] = await db
    .select({
      total: sql<number>`count(*)::int`,
      active: sql<number>`sum(case when ${contractsTable.status} = 'active' then 1 else 0 end)::int`,
    })
    .from(contractsTable);

  const [salesAgg] = await db
    .select({ total: sql<string>`coalesce(sum(${salesTable.totalUsd}), 0)::text` })
    .from(salesTable);

  const [expensesAgg] = await db
    .select({ total: sql<string>`coalesce(sum(${expensesTable.amountUsd}), 0)::text` })
    .from(expensesTable);

  const [invAgg] = await db
    .select({
      total: sql<string>`coalesce(sum(case when ${inventoryMovementsTable.direction} = 'in' then ${inventoryMovementsTable.quantityMt} else -${inventoryMovementsTable.quantityMt} end), 0)::text`,
    })
    .from(inventoryMovementsTable);

  const sales = Number(salesAgg?.total ?? "0");
  const exp = Number(expensesAgg?.total ?? "0");

  res.json({
    totalContracts: contractStats?.total ?? 0,
    activeContracts: contractStats?.active ?? 0,
    totalSalesUsd: salesAgg?.total ?? "0",
    totalExpensesUsd: expensesAgg?.total ?? "0",
    inventoryMt: invAgg?.total ?? "0",
    profitUsd: (sales - exp).toFixed(4),
  });
});

router.get("/dashboard/recent-activity", async (_req, res) => {
  const recentContracts = await db.select().from(contractsTable).orderBy(desc(contractsTable.createdAt)).limit(5);
  const recentSales = await db.select().from(salesTable).orderBy(desc(salesTable.createdAt)).limit(5);
  const recentDispatches = await db.select().from(dispatchesTable).orderBy(desc(dispatchesTable.createdAt)).limit(5);
  const recentExpenses = await db.select().from(expensesTable).orderBy(desc(expensesTable.createdAt)).limit(5);

  const items = [
    ...recentContracts.map((c) => ({
      id: `contract-${c.id}`,
      kind: "contract" as const,
      title: `قرارداد ${c.contractNo}`,
      subtitle: `${c.quantityMt} MT • ${c.currency}`,
      at: c.createdAt.toISOString(),
    })),
    ...recentSales.map((s) => ({
      id: `sale-${s.id}`,
      kind: "sale" as const,
      title: `فروش ${s.saleNo}`,
      subtitle: `${s.totalUsd} ${s.currency}`,
      at: s.createdAt.toISOString(),
    })),
    ...recentDispatches.map((d) => ({
      id: `dispatch-${d.id}`,
      kind: "dispatch" as const,
      title: `حمل ${d.dispatchNo}`,
      subtitle: `${d.origin} → ${d.destination}`,
      at: d.createdAt.toISOString(),
    })),
    ...recentExpenses.map((e) => ({
      id: `expense-${e.id}`,
      kind: "expense" as const,
      title: e.category,
      subtitle: `${e.amountUsd} USD`,
      at: e.createdAt.toISOString(),
    })),
  ];

  items.sort((a, b) => (a.at < b.at ? 1 : -1));
  res.json(items.slice(0, 12));
});

router.get("/dashboard/sales-trend", async (_req, res) => {
  const rows = await db.execute<{ date: string; amount: string }>(sql`
    select to_char(sale_date, 'YYYY-MM-DD') as date, coalesce(sum(total_usd), 0)::text as amount
    from sales
    where sale_date >= current_date - interval '30 days'
    group by sale_date
    order by sale_date asc
  `);
  res.json(rows.rows.map((r) => ({ date: r.date, amountUsd: r.amount })));
});

router.get("/dashboard/inventory-by-product", async (_req, res) => {
  const rows = await db
    .select({
      productId: productsTable.id,
      productName: productsTable.name,
      quantityMt: sql<string>`coalesce(sum(case when ${inventoryMovementsTable.direction} = 'in' then ${inventoryMovementsTable.quantityMt} else -${inventoryMovementsTable.quantityMt} end), 0)::text`,
    })
    .from(productsTable)
    .leftJoin(inventoryMovementsTable, eq(inventoryMovementsTable.productId, productsTable.id))
    .groupBy(productsTable.id, productsTable.name);
  res.json(rows);
});

export default router;
