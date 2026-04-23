import { pgTable, serial, integer, text, numeric, date, timestamp } from "drizzle-orm/pg-core";

export const salesTable = pgTable("sales", {
  id: serial("id").primaryKey(),
  saleNo: text("sale_no").notNull().unique(),
  saleDate: date("sale_date").notNull(),
  customerId: integer("customer_id").notNull(),
  productId: integer("product_id").notNull(),
  quantityMt: numeric("quantity_mt", { precision: 18, scale: 4 }).notNull(),
  unitPriceUsd: numeric("unit_price_usd", { precision: 18, scale: 4 }).notNull(),
  totalUsd: numeric("total_usd", { precision: 18, scale: 4 }).notNull(),
  currency: text("currency").notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Sale = typeof salesTable.$inferSelect;
