import { useState, useMemo, useCallback } from "react";
import { mockClosingUpdates } from "../../../shared/mock-data";
import type { BillingUpdateSearchCondition, BillingUpdateType } from "../types";

const ITEMS_PER_PAGE = 20;

export const useBillingUpdate = () => {
  const [searchCondition, setSearchCondition] =
    useState<BillingUpdateSearchCondition>({
      customerId: "",
      customerCode: "",
      customerName: "",
      slipDateFrom: "",
      slipDateTo: "",
      department: "",
      isClosed: "全て",
    });

  const [appliedSearchCondition, setAppliedSearchCondition] =
    useState<BillingUpdateSearchCondition>({
      customerId: "",
      customerCode: "",
      customerName: "",
      slipDateFrom: "",
      slipDateTo: "",
      department: "",
      isClosed: "全て",
    });

  const [currentPage, setCurrentPage] = useState(1);
  const [updateData, setUpdateData] = useState<BillingUpdateType[]>([]);

  const filteredData = useMemo(() => {
    let filtered =
      updateData.length > 0
        ? updateData
        : (mockClosingUpdates as BillingUpdateType[]);

    if (appliedSearchCondition.customerId) {
      filtered = filtered.filter(
        (item) => item.customerId === appliedSearchCondition.customerId
      );
    }

    if (appliedSearchCondition.customerCode) {
      filtered = filtered.filter((item) =>
        item.customerCode.includes(appliedSearchCondition.customerCode)
      );
    }

    if (appliedSearchCondition.customerName) {
      filtered = filtered.filter((item) =>
        item.customerName.includes(appliedSearchCondition.customerName)
      );
    }

    if (appliedSearchCondition.slipDateFrom) {
      filtered = filtered.filter(
        (item) => item.slipDate >= appliedSearchCondition.slipDateFrom
      );
    }

    if (appliedSearchCondition.slipDateTo) {
      filtered = filtered.filter(
        (item) => item.slipDate <= appliedSearchCondition.slipDateTo
      );
    }

    if (appliedSearchCondition.department) {
      filtered = filtered.filter((item) =>
        item.department.includes(appliedSearchCondition.department)
      );
    }

    if (appliedSearchCondition.isClosed !== "全て") {
      const shouldBeClosed = appliedSearchCondition.isClosed === "締済";
      filtered = filtered.filter((item) => item.isClosed === shouldBeClosed);
    }

    return filtered;
  }, [appliedSearchCondition, updateData]);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredData.slice(startIndex, endIndex);
  }, [filteredData, currentPage]);

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);

  const handleSearch = useCallback(() => {
    setAppliedSearchCondition({ ...searchCondition });
    setCurrentPage(1);
  }, [searchCondition]);

  const handleReset = useCallback(() => {
    const resetCondition = {
      customerId: "",
      customerCode: "",
      customerName: "",
      slipDateFrom: "",
      slipDateTo: "",
      department: "",
      isClosed: "全て" as const,
    };
    setSearchCondition(resetCondition);
    setAppliedSearchCondition(resetCondition);
    setCurrentPage(1);
  }, []);

  const updateItemSelection = useCallback((id: string, isSelected: boolean) => {
    setUpdateData((prev) => {
      const currentData =
        prev.length > 0 ? prev : (mockClosingUpdates as BillingUpdateType[]);
      return currentData.map((item) =>
        item.id === id ? { ...item, isSelected } : item
      );
    });
  }, []);

  const updateItemMemo = useCallback((id: string, memo: string) => {
    setUpdateData((prev) => {
      const currentData =
        prev.length > 0 ? prev : (mockClosingUpdates as BillingUpdateType[]);
      return currentData.map((item) =>
        item.id === id ? { ...item, memo } : item
      );
    });
  }, []);

  const executeBulkClosing = useCallback(async () => {
    const selectedItems = filteredData.filter(
      (item) => item.isSelected && !item.isClosed
    );

    if (selectedItems.length === 0) {
      throw new Error("締処理対象の伝票を選択してください。");
    }

    const currentDate = new Date().toISOString().split("T")[0];

    setUpdateData((prev) => {
      const currentData =
        prev.length > 0 ? prev : (mockClosingUpdates as BillingUpdateType[]);
      return currentData.map((item) => {
        if (selectedItems.some((selected) => selected.id === item.id)) {
          return {
            ...item,
            isClosed: true,
            closingDate: currentDate,
            isSelected: false,
          };
        }
        return item;
      });
    });

    await new Promise((resolve) => setTimeout(resolve, 1000));

    return {
      success: true,
      updatedCount: selectedItems.length,
      message: `${selectedItems.length}件の売上伝票を締処理しました。`,
    };
  }, [filteredData]);

  return {
    searchCondition,
    setSearchCondition,
    currentPage,
    setCurrentPage,
    filteredData,
    paginatedData,
    totalPages,
    handleSearch,
    handleReset,
    updateItemSelection,
    updateItemMemo,
    executeBulkClosing,
  };
};
