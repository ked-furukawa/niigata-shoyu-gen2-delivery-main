import { useState } from "react";
import { Box } from "@mui/material";
import { SearchForm } from "./components/SearchForm";
import { BillingTable } from "./components/BillingTable";
import { DetailDialog } from "./components/DetailDialog";
import { useBillingInquiry } from "./hooks/useBillingInquiry";
import type { BillingInquiryType } from "./types";

export const BillingInquiry = () => {
  const {
    searchCondition,
    setSearchCondition,
    currentPage,
    setCurrentPage,
    filteredBillings,
    paginatedBillings,
    totalPages,
    handleSearch,
    handleReset,
  } = useBillingInquiry();

  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [selectedBilling, setSelectedBilling] =
    useState<BillingInquiryType | null>(null);

  const handleDetailView = (billing: BillingInquiryType) => {
    setSelectedBilling(billing);
    setDetailDialogOpen(true);
  };

  return (
    <Box>
      <SearchForm
        searchCondition={searchCondition}
        setSearchCondition={setSearchCondition}
        onSearch={handleSearch}
        onReset={handleReset}
      />

      <BillingTable
        filteredBillings={filteredBillings}
        paginatedBillings={paginatedBillings}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        onDetailView={handleDetailView}
      />

      <DetailDialog
        open={detailDialogOpen}
        onClose={() => setDetailDialogOpen(false)}
        selectedBilling={selectedBilling}
      />
    </Box>
  );
};
