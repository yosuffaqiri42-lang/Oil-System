import { Router, type IRouter } from "express";
import healthRouter from "./health";
import dashboardRouter from "./dashboard";
import productsRouter from "./products";
import companiesRouter from "./companies";
import contractsRouter from "./contracts";
import pricesRouter from "./prices";
import inventoryRouter from "./inventory";
import dispatchesRouter from "./dispatches";
import salesRouter from "./sales";
import expensesRouter from "./expenses";
import ledgerRouter from "./ledger";

const router: IRouter = Router();

router.use(healthRouter);
router.use(dashboardRouter);
router.use(productsRouter);
router.use(companiesRouter);
router.use(contractsRouter);
router.use(pricesRouter);
router.use(inventoryRouter);
router.use(dispatchesRouter);
router.use(salesRouter);
router.use(expensesRouter);
router.use(ledgerRouter);

export default router;
