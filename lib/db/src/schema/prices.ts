import { pgTable, serial, integer, text, numeric, date, timestamp } from "drizzle-orm/pg-core";

export const plattsPricesTable = pgTable("platts_prices", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").notNull(),
  priceDate: date("price_date").notNull(),
  priceUsd: numeric("price_usd", { precision: 18, scale: 4 }).notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const fxRatesTable = pgTable("fx_rates", {
  id: serial("id").primaryKey(),
  currency: text("currency").notNull(),
  rateDate: date("rate_date").notNull(),
  rateToUsd: numeric("rate_to_usd", { precision: 18, scale: 6 }).notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type PlattsPrice = typeof plattsPricesTable.$inferSelect;
export type FxRate = typeof fxRatesTable.$inferSelect;
