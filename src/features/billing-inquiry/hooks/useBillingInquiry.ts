import { useState, useMemo, useCallback } from "react";
import { mockBillings } from "../../../shared/mock-data";
import type {
  BillingInquirySearchCondition,
  BillingInquiryType,
} from "../types";

const ITEMS_PER_PAGE = 10;

export const useBillingInquiry = () => {
  const [searchCondition, setSearchCondition] =
    useState<BillingInquirySearchCondition>({
      customerId: "",
      customerCode: "",
      customerName: "",
      billingDateFrom: "",
      billingDateTo: "",
      dueDateFrom: "",
      dueDateTo: "",
      status: "全て",
      department: "",
    });

  const [appliedSearchCondition, setAppliedSearchCondition] =
    useState<BillingInquirySearchCondition>({
      customerId: "",
      customerCode: "",
      customerName: "",
      billingDateFrom: "",
      billingDateTo: "",
      dueDateFrom: "",
      dueDateTo: "",
      status: "全て",
      department: "",
    });

  const [currentPage, setCurrentPage] = useState(1);

  const filteredBillings = useMemo(() => {
    let filtered = mockBillings as BillingInquiryType[];

    if (appliedSearchCondition.customerId) {
      filtered = filtered.filter(
        (billing) => billing.customerId === appliedSearchCondition.customerId
      );
    }

    if (appliedSearchCondition.customerCode) {
      filtered = filtered.filter((billing) =>
        billing.customerCode.includes(appliedSearchCondition.customerCode)
      );
    }

    if (appliedSearchCondition.customerName) {
      filtered = filtered.filter((billing) =>
        billing.customerName.includes(appliedSearchCondition.customerName)
      );
    }

    if (appliedSearchCondition.billingDateFrom) {
      filtered = filtered.filter(
        (billing) =>
          billing.billingDate >= appliedSearchCondition.billingDateFrom
      );
    }

    if (appliedSearchCondition.billingDateTo) {
      filtered = filtered.filter(
        (billing) => billing.billingDate <= appliedSearchCondition.billingDateTo
      );
    }

    if (appliedSearchCondition.dueDateFrom) {
      filtered = filtered.filter(
        (billing) => billing.dueDate >= appliedSearchCondition.dueDateFrom
      );
    }

    if (appliedSearchCondition.dueDateTo) {
      filtered = filtered.filter(
        (billing) => billing.dueDate <= appliedSearchCondition.dueDateTo
      );
    }

    if (appliedSearchCondition.status !== "全て") {
      filtered = filtered.filter(
        (billing) => billing.status === appliedSearchCondition.status
      );
    }

    if (appliedSearchCondition.department) {
      filtered = filtered.filter((billing) =>
        billing.department.includes(appliedSearchCondition.department)
      );
    }

    return filtered;
  }, [appliedSearchCondition]);

  const paginatedBillings = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredBillings.slice(startIndex, endIndex);
  }, [filteredBillings, currentPage]);

  const totalPages = Math.ceil(filteredBillings.length / ITEMS_PER_PAGE);

  const handleSearch = useCallback(() => {
    setAppliedSearchCondition({ ...searchCondition });
    setCurrentPage(1);
  }, [searchCondition]);

  const handleReset = useCallback(() => {
    const resetCondition = {
      customerId: "",
      customerCode: "",
      customerName: "",
      billingDateFrom: "",
      billingDateTo: "",
      dueDateFrom: "",
      dueDateTo: "",
      status: "全て" as const,
      department: "",
    };
    setSearchCondition(resetCondition);
    setAppliedSearchCondition(resetCondition);
    setCurrentPage(1);
  }, []);

  return {
    searchCondition,
    setSearchCondition,
    currentPage,
    setCurrentPage,
    filteredBillings,
    paginatedBillings,
    totalPages,
    handleSearch,
    handleReset,
  };
};
