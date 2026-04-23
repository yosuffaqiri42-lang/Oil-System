using Microsoft.EntityFrameworkCore;
using PTGOilSystem.Web.Models.Entities;

namespace PTGOilSystem.Web.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options) { }

    // --- Master Data ---
    public DbSet<Product> Products => Set<Product>();
    public DbSet<Company> Companies => Set<Company>();
    public DbSet<Supplier> Suppliers => Set<Supplier>();
    public DbSet<Customer> Customers => Set<Customer>();
    public DbSet<Terminal> Terminals => Set<Terminal>();
    public DbSet<StorageTank> StorageTanks => Set<StorageTank>();
    public DbSet<Vessel> Vessels => Set<Vessel>();
    public DbSet<Truck> Trucks => Set<Truck>();
    public DbSet<Driver> Drivers => Set<Driver>();
    public DbSet<Location> Locations => Set<Location>();
    public DbSet<ExpenseType> ExpenseTypes => Set<ExpenseType>();
    public DbSet<Role> Roles => Set<Role>();
    public DbSet<User> Users => Set<User>();

    // --- Contracts & Pricing ---
    public DbSet<Contract> Contracts => Set<Contract>();
    public DbSet<ContractAmendment> ContractAmendments => Set<ContractAmendment>();
    public DbSet<ContractPricingRule> ContractPricingRules => Set<ContractPricingRule>();
    public DbSet<DailyPlattsPrice> DailyPlattsPrices => Set<DailyPlattsPrice>();
    public DbSet<DailyFxRate> DailyFxRates => Set<DailyFxRate>();

    // --- Inventory & Logistics ---
    public DbSet<InventoryBatch> InventoryBatches => Set<InventoryBatch>();
    public DbSet<InventoryMovement> InventoryMovements => Set<InventoryMovement>();
    public DbSet<LoadingRegister> LoadingRegisters => Set<LoadingRegister>();
    public DbSet<TruckDispatch> TruckDispatches => Set<TruckDispatch>();
    public DbSet<Shipment> Shipments => Set<Shipment>();
    public DbSet<DeliveryReceipt> DeliveryReceipts => Set<DeliveryReceipt>();

    // --- Sales & Expenses ---
    public DbSet<SalesTransaction> SalesTransactions => Set<SalesTransaction>();
    public DbSet<ExpenseRule> ExpenseRules => Set<ExpenseRule>();
    public DbSet<ExpenseTransaction> ExpenseTransactions => Set<ExpenseTransaction>();

    // --- Finance & Audit ---
    public DbSet<LedgerEntry> LedgerEntries => Set<LedgerEntry>();
    public DbSet<AuditLog> AuditLogs => Set<AuditLog>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // ---- numeric precision (system rule #1: decimal/numeric for all money/qty/rate) ----
        // Money & weights: numeric(18,4)
        ConfigureMoney<Contract>(modelBuilder, c => c.UnitPriceUsd!);
        ConfigureMoney<Contract>(modelBuilder, c => c.PremiumUsd!);
        ConfigureWeight<Contract>(modelBuilder, c => c.QuantityMt);

        ConfigureWeight<ContractAmendment>(modelBuilder, c => c.NewQuantityMt!);
        ConfigureMoney<ContractAmendment>(modelBuilder, c => c.NewUnitPriceUsd!);
        ConfigureMoney<ContractAmendment>(modelBuilder, c => c.NewPremiumUsd!);

        ConfigureMoney<ContractPricingRule>(modelBuilder, c => c.PremiumUsd!);

        ConfigureMoney<DailyPlattsPrice>(modelBuilder, p => p.PriceUsdPerMt);
        modelBuilder.Entity<DailyFxRate>().Property(r => r.Rate).HasColumnType("numeric(18,6)");

        ConfigureWeight<StorageTank>(modelBuilder, t => t.CapacityMt);
        ConfigureWeight<Truck>(modelBuilder, t => t.MaxLoadMt!);

        ConfigureWeight<InventoryBatch>(modelBuilder, b => b.InitialQuantityMt);
        ConfigureWeight<InventoryMovement>(modelBuilder, m => m.QuantityMt);

        ConfigureWeight<LoadingRegister>(modelBuilder, l => l.LoadedQuantityMt);

        ConfigureWeight<TruckDispatch>(modelBuilder, d => d.LoadedQuantityMt);
        ConfigureWeight<TruckDispatch>(modelBuilder, d => d.DischargedQuantityMt!);
        ConfigureWeight<TruckDispatch>(modelBuilder, d => d.AllowanceMt!);
        ConfigureWeight<TruckDispatch>(modelBuilder, d => d.ShortageMt!);
        ConfigureMoney<TruckDispatch>(modelBuilder, d => d.FreightCostUsd!);
        ConfigureMoney<TruckDispatch>(modelBuilder, d => d.PayableUsd!);

        ConfigureWeight<Shipment>(modelBuilder, s => s.QuantityMt);
        ConfigureWeight<DeliveryReceipt>(modelBuilder, r => r.ReceivedQuantityMt);

        ConfigureWeight<SalesTransaction>(modelBuilder, s => s.QuantityMt);
        ConfigureMoney<SalesTransaction>(modelBuilder, s => s.UnitPriceUsd);
        ConfigureMoney<SalesTransaction>(modelBuilder, s => s.TotalUsd);

        ConfigureMoney<ExpenseRule>(modelBuilder, r => r.Amount);
        ConfigureMoney<ExpenseTransaction>(modelBuilder, e => e.AmountUsd);

        ConfigureMoney<LedgerEntry>(modelBuilder, l => l.AmountUsd);

        // ---- unique indexes ----
        modelBuilder.Entity<Product>().HasIndex(p => p.Code).IsUnique();
        modelBuilder.Entity<Company>().HasIndex(c => c.Code).IsUnique();
        modelBuilder.Entity<Terminal>().HasIndex(t => t.Code).IsUnique();
        modelBuilder.Entity<ExpenseType>().HasIndex(e => e.Code).IsUnique();
        modelBuilder.Entity<Role>().HasIndex(r => r.Name).IsUnique();
        modelBuilder.Entity<User>().HasIndex(u => u.Username).IsUnique();
        modelBuilder.Entity<Truck>().HasIndex(t => t.PlateNumber).IsUnique();
        modelBuilder.Entity<Vessel>().HasIndex(v => v.Name).IsUnique();
        modelBuilder.Entity<Contract>().HasIndex(c => c.ContractNumber).IsUnique();
        modelBuilder.Entity<SalesTransaction>().HasIndex(s => s.InvoiceNumber).IsUnique();
        modelBuilder.Entity<InventoryBatch>().HasIndex(b => b.BatchCode).IsUnique();
        modelBuilder.Entity<Shipment>().HasIndex(s => s.ShipmentCode).IsUnique();

        // Daily rates: unique per benchmark/product/date and per currency pair/date
        modelBuilder.Entity<DailyPlattsPrice>()
            .HasIndex(p => new { p.ProductId, p.BenchmarkCode, p.PriceDate })
            .IsUnique();
        modelBuilder.Entity<DailyFxRate>()
            .HasIndex(r => new { r.BaseCurrency, r.QuoteCurrency, r.RateDate })
            .IsUnique();

        // Audit log lookup index
        modelBuilder.Entity<AuditLog>()
            .HasIndex(a => new { a.EntityName, a.EntityId });

        // Ledger lookup index
        modelBuilder.Entity<LedgerEntry>()
            .HasIndex(l => new { l.SourceType, l.SourceId });
    }

    private static void ConfigureMoney<T>(ModelBuilder mb,
        System.Linq.Expressions.Expression<System.Func<T, decimal>> property) where T : class
        => mb.Entity<T>().Property(property).HasColumnType("numeric(18,4)");

    private static void ConfigureMoney<T>(ModelBuilder mb,
        System.Linq.Expressions.Expression<System.Func<T, decimal?>> property) where T : class
        => mb.Entity<T>().Property(property).HasColumnType("numeric(18,4)");

    private static void ConfigureWeight<T>(ModelBuilder mb,
        System.Linq.Expressions.Expression<System.Func<T, decimal>> property) where T : class
        => mb.Entity<T>().Property(property).HasColumnType("numeric(18,4)");

    private static void ConfigureWeight<T>(ModelBuilder mb,
        System.Linq.Expressions.Expression<System.Func<T, decimal?>> property) where T : class
        => mb.Entity<T>().Property(property).HasColumnType("numeric(18,4)");
}
