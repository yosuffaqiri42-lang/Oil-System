using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PTGOilSystem.Web.Data;
using PTGOilSystem.Web.Models;
using PTGOilSystem.Web.Models.Entities;

namespace PTGOilSystem.Web.Controllers;

public class HomeController : Controller
{
    private readonly ApplicationDbContext _db;
    private readonly ILogger<HomeController> _logger;

    public HomeController(ApplicationDbContext db, ILogger<HomeController> logger)
    {
        _db = db;
        _logger = logger;
    }

    public async Task<IActionResult> Index()
    {
        // Phase 1 dashboard — safe aggregates only. If the database has not yet
        // been migrated (first run), all counts gracefully fall back to zero.
        var vm = new DashboardViewModel();
        try
        {
            vm.ProductCount = await _db.Products.CountAsync();
            vm.ActiveContractCount = await _db.Contracts
                .CountAsync(c => c.Status == ContractStatus.Active);
            vm.TotalContractCount = await _db.Contracts.CountAsync();
            vm.SalesCount = await _db.SalesTransactions.CountAsync();
            vm.ShipmentCount = await _db.Shipments.CountAsync();
            vm.TotalSalesUsd = await _db.SalesTransactions.SumAsync(s => (decimal?)s.TotalUsd) ?? 0m;
            vm.TotalExpensesUsd = await _db.ExpenseTransactions.SumAsync(e => (decimal?)e.AmountUsd) ?? 0m;

            var movementsIn = await _db.InventoryMovements
                .Where(m => m.Direction == MovementDirection.In)
                .SumAsync(m => (decimal?)m.QuantityMt) ?? 0m;
            var movementsOut = await _db.InventoryMovements
                .Where(m => m.Direction == MovementDirection.Out)
                .SumAsync(m => (decimal?)m.QuantityMt) ?? 0m;
            vm.TerminalStockMt = movementsIn - movementsOut;
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Dashboard aggregates unavailable; database may not be migrated yet.");
            ViewData["DbWarning"] = "اتصال به دیتابیس برقرار نیست یا migration هنوز اجرا نشده.";
        }
        return View(vm);
    }

    public IActionResult Privacy() => View();

    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
        => View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
}
