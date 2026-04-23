import { pgTable, serial, integer, text, numeric, date, timestamp } from "drizzle-orm/pg-core";

export const dispatchesTable = pgTable("dispatches", {
  id: serial("id").primaryKey(),
  dispatchNo: text("dispatch_no").notNull().unique(),
  dispatchDate: date("dispatch_date").notNull(),
  mode: text("mode").notNull(),
  productId: integer("product_id").notNull(),
  quantityMt: numeric("quantity_mt", { precision: 18, scale: 4 }).notNull(),
  origin: text("origin").notNull(),
  destination: text("destination").notNull(),
  carrierName: text("carrier_name"),
  vehicleRef: text("vehicle_ref"),
  status: text("status").notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Dispatch = typeof dispatchesTable.$inferSelect;
