import { useState, useMemo } from "react";
import type { ReportSearchCondition, ReportSummary } from "../types";
import {
  mockSalesReportData,
  mockDirectDeliveries,
} from "../../../shared/mock-data";

export const useSalesReport = () => {
  const [searchCondition, setSearchCondition] = useState<ReportSearchCondition>(
    {
      dateFrom: "",
      dateTo: "",
      directDeliveryId: "",
    }
  );

  const [currentPage, setCurrentPage] = useState(0);
  const [hasSearched, setHasSearched] = useState(false);

  const reportData = useMemo(() => {
    if (!hasSearched) return [];

    return mockSalesReportData.filter((item) => {
      const directDeliveryMatch =
        !searchCondition.directDeliveryId ||
        mockDirectDeliveries.find(
          (d) => d.id === searchCondition.directDeliveryId
        )?.code === item.directDeliveryCode;

      return directDeliveryMatch;
    });
  }, [searchCondition, hasSearched]);

  const paginatedData = useMemo(() => {
    const startIndex = currentPage * 10;
    return reportData.slice(startIndex, startIndex + 10);
  }, [reportData, currentPage]);

  const summaryData = useMemo((): ReportSummary | null => {
    const dataToUse = hasSearched ? reportData : mockSalesReportData;
    if (dataToUse.length === 0) return null;

    const totalCurrentSales = dataToUse.reduce(
      (sum, item) => sum + item.currentSalesAmount,
      0
    );
    const totalCurrentProfit = dataToUse.reduce(
      (sum, item) => sum + item.currentProfitAmount,
      0
    );
    const totalPreviousSales = dataToUse.reduce(
      (sum, item) => sum + item.previousSalesAmount,
      0
    );
    const totalPreviousProfit = dataToUse.reduce(
      (sum, item) => sum + item.previousProfitAmount,
      0
    );

    const totalCurrentProfitRate =
      totalCurrentSales > 0
        ? (totalCurrentProfit / totalCurrentSales) * 100
        : 0;
    const totalPreviousProfitRate =
      totalPreviousSales > 0
        ? (totalPreviousProfit / totalPreviousSales) * 100
        : 0;

    const totalSalesGrowthRate =
      totalPreviousSales > 0
        ? ((totalCurrentSales - totalPreviousSales) / totalPreviousSales) * 100
        : 0;

    const totalProfitGrowthRate =
      totalPreviousProfit > 0
        ? ((totalCurrentProfit - totalPreviousProfit) / totalPreviousProfit) *
          100
        : 0;

    return {
      totalCurrentSales,
      totalCurrentProfit,
      totalCurrentProfitRate,
      totalPreviousSales,
      totalPreviousProfit,
      totalPreviousProfitRate,
      totalSalesGrowthRate,
      totalProfitGrowthRate,
    };
  }, [reportData, hasSearched, mockSalesReportData]);

  const totalPages = Math.ceil(reportData.length / 10);

  const handleSearch = () => {
    setHasSearched(true);
    setCurrentPage(0);
  };

  const handleReset = () => {
    setSearchCondition({
      dateFrom: "",
      dateTo: "",
      directDeliveryId: "",
    });
    setHasSearched(false);
    setCurrentPage(0);
  };

  return {
    searchCondition,
    setSearchCondition,
    currentPage,
    setCurrentPage,
    reportData,
    paginatedData,
    totalPages,
    summaryData,
    handleSearch,
    handleReset,
  };
};
