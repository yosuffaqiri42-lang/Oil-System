import { pgTable, serial, integer, text, numeric, date, timestamp } from "drizzle-orm/pg-core";

export const inventoryMovementsTable = pgTable("inventory_movements", {
  id: serial("id").primaryKey(),
  movementDate: date("movement_date").notNull(),
  productId: integer("product_id").notNull(),
  direction: text("direction").notNull(),
  quantityMt: numeric("quantity_mt", { precision: 18, scale: 4 }).notNull(),
  location: text("location").notNull(),
  contractId: integer("contract_id"),
  reference: text("reference"),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type InventoryMovement = typeof inventoryMovementsTable.$inferSelect;
