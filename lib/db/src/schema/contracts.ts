import { pgTable, serial, text, integer, numeric, date, timestamp } from "drizzle-orm/pg-core";

export const contractsTable = pgTable("contracts", {
  id: serial("id").primaryKey(),
  contractNo: text("contract_no").notNull().unique(),
  supplierId: integer("supplier_id").notNull(),
  productId: integer("product_id").notNull(),
  quantityMt: numeric("quantity_mt", { precision: 18, scale: 4 }).notNull(),
  currency: text("currency").notNull(),
  priceBasis: text("price_basis").notNull(),
  premiumUsd: numeric("premium_usd", { precision: 18, scale: 4 }).notNull().default("0"),
  status: text("status").notNull(),
  signedDate: date("signed_date").notNull(),
  loadingPort: text("loading_port"),
  dischargePort: text("discharge_port"),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Contract = typeof contractsTable.$inferSelect;
export type InsertContract = typeof contractsTable.$inferInsert;
