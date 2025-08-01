import { useState, useMemo } from "react";
import type { ChecklistSearchCondition } from "../types";
import {
  mockChecklistData,
  mockCustomers,
  type SalesSlipChecklist,
} from "../../../shared/mock-data";

export const useSalesChecklist = () => {
  const [searchCondition, setSearchCondition] =
    useState<ChecklistSearchCondition>({
      customerId: "",
      dateFrom: "",
      dateTo: "",
    });

  const [currentPage, setCurrentPage] = useState(0);
  const [hasSearched, setHasSearched] = useState(false);

  // 伝票の展開状態を管理
  const [expandedSlips, setExpandedSlips] = useState<Set<string>>(new Set());

  // 伝票のチェック状態とメモをローカル状態で管理
  const [slipStates, setSlipStates] = useState<
    Record<string, { checked: boolean; memo: string }>
  >({});

  const filteredData = useMemo((): SalesSlipChecklist[] => {
    if (!hasSearched) return [];

    return mockChecklistData
      .filter((item) => {
        const customerMatch =
          !searchCondition.customerId ||
          mockCustomers.find((c) => c.id === searchCondition.customerId)
            ?.code === item.customerCode;

        const dateFromMatch =
          !searchCondition.dateFrom ||
          item.slipDate >= searchCondition.dateFrom;

        const dateToMatch =
          !searchCondition.dateTo || item.slipDate <= searchCondition.dateTo;

        return customerMatch && dateFromMatch && dateToMatch;
      })
      .map((item) => ({
        ...item,
        checked: slipStates[item.id]?.checked ?? item.checked,
        memo: slipStates[item.id]?.memo ?? item.memo,
      }));
  }, [searchCondition, hasSearched, slipStates]);

  const paginatedData = useMemo((): SalesSlipChecklist[] => {
    const startIndex = currentPage * 10;
    return filteredData.slice(startIndex, startIndex + 10);
  }, [filteredData, currentPage]);

  const totalPages = Math.ceil(filteredData.length / 10);

  const handleSearch = () => {
    setHasSearched(true);
    setCurrentPage(0);
  };

  const handleReset = () => {
    setSearchCondition({
      customerId: "",
      dateFrom: "",
      dateTo: "",
    });
    setHasSearched(false);
    setCurrentPage(0);
    setExpandedSlips(new Set());
    setSlipStates({});
  };

  // 伝票の展開/折りたたみ
  const toggleSlipExpansion = (slipId: string) => {
    const newExpanded = new Set(expandedSlips);
    if (newExpanded.has(slipId)) {
      newExpanded.delete(slipId);
    } else {
      newExpanded.add(slipId);
    }
    setExpandedSlips(newExpanded);
  };

  // 伝票のチェック状態を更新
  const updateSlipCheck = (slipId: string, checked: boolean) => {
    setSlipStates((prev) => ({
      ...prev,
      [slipId]: {
        ...prev[slipId],
        checked,
        memo: prev[slipId]?.memo ?? "",
      },
    }));
  };

  // 伝票のメモを更新
  const updateSlipMemo = (slipId: string, memo: string) => {
    setSlipStates((prev) => ({
      ...prev,
      [slipId]: {
        ...prev[slipId],
        memo,
        checked: prev[slipId]?.checked ?? false,
      },
    }));
  };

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
    expandedSlips,
    toggleSlipExpansion,
    updateSlipCheck,
    updateSlipMemo,
  };
};
