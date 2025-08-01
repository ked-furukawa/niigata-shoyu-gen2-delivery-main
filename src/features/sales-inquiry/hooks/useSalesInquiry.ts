import { useState, useMemo } from "react";
import { mockSalesSlips } from "../../../shared/mock-data";
import type { SearchCondition } from "../types";

export const useSalesInquiry = () => {
  const [searchCondition, setSearchCondition] = useState<SearchCondition>({
    slipNo: "",
    customerId: "",
  });

  const [appliedSearchCondition, setAppliedSearchCondition] = useState<SearchCondition>({
    slipNo: "",
    customerId: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredSlips = useMemo(() => {
    return mockSalesSlips.filter((slip) => {
      if (
        appliedSearchCondition.slipNo &&
        !slip.slipNo.includes(appliedSearchCondition.slipNo)
      )
        return false;
      if (
        appliedSearchCondition.customerId &&
        slip.customerId !== appliedSearchCondition.customerId
      )
        return false;
      return true;
    });
  }, [appliedSearchCondition]);

  const paginatedSlips = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredSlips.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredSlips, currentPage]);

  const totalPages = Math.ceil(filteredSlips.length / itemsPerPage);

  const handleSearch = () => {
    setAppliedSearchCondition({ ...searchCondition });
    setCurrentPage(1);
  };

  const handleReset = () => {
    setSearchCondition({
      slipNo: "",
      customerId: "",
    });
    setAppliedSearchCondition({
      slipNo: "",
      customerId: "",
    });
    setCurrentPage(1);
  };

  return {
    searchCondition,
    setSearchCondition,
    currentPage,
    setCurrentPage,
    filteredSlips,
    paginatedSlips,
    totalPages,
    handleSearch,
    handleReset,
  };
};
