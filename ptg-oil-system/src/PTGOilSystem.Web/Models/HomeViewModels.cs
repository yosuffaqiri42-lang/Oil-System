namespace PTGOilSystem.Web.Models;

public class DashboardViewModel
{
    public int ProductCount { get; set; }
    public int ActiveContractCount { get; set; }
    public int TotalContractCount { get; set; }
    public int SalesCount { get; set; }
    public int ShipmentCount { get; set; }
    public decimal TotalSalesUsd { get; set; }
    public decimal TotalExpensesUsd { get; set; }
    public decimal NetUsd => TotalSalesUsd - TotalExpensesUsd;
    public decimal TerminalStockMt { get; set; }
}

public class ErrorViewModel
{
    public string? RequestId { get; set; }
    public bool ShowRequestId => !string.IsNullOrEmpty(RequestId);
}
