export interface ReportSearchCondition {
  dateFrom?: string;
  dateTo?: string;
  directDeliveryId?: string;
}

export interface ReportSummary {
  totalCurrentSales: number;
  totalCurrentProfit: number;
  totalCurrentProfitRate: number;
  totalPreviousSales: number;
  totalPreviousProfit: number;
  totalPreviousProfitRate: number;
  totalSalesGrowthRate: number;
  totalProfitGrowthRate: number;
}
