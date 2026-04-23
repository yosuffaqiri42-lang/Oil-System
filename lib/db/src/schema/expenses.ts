import { pgTable, serial, integer, text, numeric, date, timestamp } from "drizzle-orm/pg-core";

export const expensesTable = pgTable("expenses", {
  id: serial("id").primaryKey(),
  expenseDate: date("expense_date").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  amountUsd: numeric("amount_usd", { precision: 18, scale: 4 }).notNull(),
  contractId: integer("contract_id"),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Expense = typeof expensesTable.$inferSelect;
