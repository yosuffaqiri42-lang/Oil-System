import { pgTable, serial, text, numeric, date, timestamp } from "drizzle-orm/pg-core";

export const ledgerEntriesTable = pgTable("ledger_entries", {
  id: serial("id").primaryKey(),
  entryDate: date("entry_date").notNull(),
  kind: text("kind").notNull(),
  description: text("description").notNull(),
  debitUsd: numeric("debit_usd", { precision: 18, scale: 4 }).notNull().default("0"),
  creditUsd: numeric("credit_usd", { precision: 18, scale: 4 }).notNull().default("0"),
  reference: text("reference"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type LedgerEntry = typeof ledgerEntriesTable.$inferSelect;
