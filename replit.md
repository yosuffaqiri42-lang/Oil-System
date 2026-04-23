# PTG Oil System

## Overview

A web-based financial-operational management system for an oil & gas trading company. The app supports the full business flow:

Contract → Platt's / FX → Loading / Discharge → Ilinka Stock → Truck / Vessel Dispatch → Sales → Expenses → Ledger / P&L

UI is in Persian (Farsi) with RTL layout. All money/quantity/rate values use decimal precision.

## Stack

- **Frontend**: React + Vite (`artifacts/ptg-oil`) — wouter router, TanStack Query, Tailwind, Vazirmatn font
- **API**: Express 5 (`artifacts/api-server`) — Zod validation, Drizzle ORM
- **Database**: PostgreSQL via Drizzle ORM (`lib/db`)
- **Contract**: OpenAPI-first (`lib/api-spec/openapi.yaml`) → Orval codegen for React Query hooks (`lib/api-client-react`) and Zod schemas (`lib/api-zod`)

## Modules

Products, Companies (own/supplier/customer), Contracts, Platt's prices, FX rates, Inventory movements, Dispatches (truck/vessel), Sales, Expenses, Ledger, Dashboard.

## Key Commands

- `pnpm run typecheck` — full typecheck
- `pnpm --filter @workspace/api-spec run codegen` — regenerate hooks/schemas after editing OpenAPI
- `pnpm --filter @workspace/db run push` — push DB schema changes
